import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { ConciergeError, processConciergeRequest } from "./concierge";
import { authorizeFixture } from "./test-fixture";
import { peekVisitorSnapshot, VisitorError } from "./visitor";
import { issueSpeechTicket, processSpeechRequest, speechErrorResponse, SpeechError } from "./speech";

const NOW = new Date("2026-10-01T12:00:00.000Z");
const MP3 = new Uint8Array([0x49, 0x44, 0x33, 4, 0, 0, 0, 0, 0, 0, 0xff, 0xfb, 0x90, 0]);
type Auth = { cookie: string; csrf: string };
function request(env: NodeJS.ProcessEnv, auth?: Auth, body: unknown = {}, headers: Record<string, string> = {}, route = "speech") {
  return new Request(`https://portfolio.test/api/concierge/${route}`, { method: "POST", headers: { origin: "https://portfolio.test", "content-type": "application/json", "x-concierge-proxy": env.HERMES_CONCIERGE_PROXY_KEY!, "x-real-ip": "192.0.2.15", ...(auth ? { cookie: auth.cookie, "x-nora-csrf": auth.csrf } : {}), ...headers }, body: typeof body === "string" ? body : JSON.stringify(body) });
}
async function fixture(operation: (env: NodeJS.ProcessEnv, auth: Auth, dir: string) => Promise<void>) {
  const dir = await mkdtemp(path.join(os.tmpdir(), "nora-speech-"));
  try {
    const env: NodeJS.ProcessEnv = { NODE_ENV: "test", HERMES_CONCIERGE_STATE_DIR: dir, HERMES_CONCIERGE_SALT: "synthetic-voice-salt-long-enough", HERMES_CONCIERGE_PROXY_KEY: "synthetic-voice-ingress-proof", HERMES_CONCIERGE_ORIGIN: "https://portfolio.test", HERMES_CONCIERGE_URL: "http://127.0.0.1:8181/v1/chat/completions", HERMES_CONCIERGE_KEY: "synthetic-hermes-key", HERMES_CONCIERGE_REQUIRE_REGISTRATION: "0", NORA_VOICE_ENABLED: "1", DEEPGRAM_API_KEY: "synthetic-deepgram-key" };
    const authorized = await authorizeFixture(request(env), env, NOW);
    await operation(env, { cookie: authorized.headers.get("cookie")!, csrf: authorized.headers.get("x-nora-csrf")! }, dir);
  } finally { await rm(dir, { recursive: true, force: true }); }
}
function ticket(env: NodeJS.ProcessEnv, auth: Auth, text = "What would make your work easier?", now = NOW) {
  const value = issueSpeechTicket(request(env, auth), "en", text, env, now);
  assert.ok(value); return value;
}
function decode(value: string) { return JSON.parse(Buffer.from(value.split(".")[1], "base64url").toString("utf8")); }
function signed(env: NodeJS.ProcessEnv, data: unknown) {
  const encoded = Buffer.from(JSON.stringify(data)).toString("base64url");
  const key = createHmac("sha256", env.HERMES_CONCIERGE_SALT!).update("nora-speech-signing-key:v1").digest();
  return `v1.${encoded}.${createHmac("sha256", key).update(`nora-speech-ticket:v1:${encoded}`).digest("base64url")}`;
}
function mp3() { return new Response(MP3.slice(), { headers: { "content-type": "audio/mpeg" } }); }
function code(expected: string) { return (error: unknown) => (error instanceof SpeechError || error instanceof VisitorError || error instanceof ConciergeError) && error.code === expected; }

test("ticket preserves exact English reply, binds session and expires; PT, disabled and over-limit replies have none", async () => {
  await fixture(async (env, auth) => {
    const reply = 'First, clarify your services.\nThen review the "scope" with Jean.';
    const data = decode(ticket(env, auth, reply));
    assert.equal(data.text, reply); assert.equal(data.locale, "en");
    assert.match(data.session, /^[a-f0-9]{64}$/); assert.equal(data.expiresAt - data.issuedAt, 600_000);
    assert.equal(issueSpeechTicket(request(env, auth), "pt", reply, env, NOW), undefined);
    for (const e of [{ ...env, NORA_VOICE_ENABLED: "0" }, { ...env, DEEPGRAM_API_KEY: "" }, { ...env, NORA_VOICE_GLOBAL_DAILY_CHARS: "bad" }, { ...env, HERMES_CONCIERGE_STATE_DIR: "relative" }]) assert.equal(issueSpeechTicket(request(e, auth), "en", reply, e, NOW), undefined);
    for (const text of ["x".repeat(1801), "界".repeat(1400), "", "secret\u0000"]) assert.equal(issueSpeechTicket(request(env, auth), "en", text, env, NOW), undefined);
  });
});

test("authenticated EN chat mints only its exact reply; PT and failed protection do not authorize voice", async () => {
  await fixture(async (env, auth) => {
    const reply = "Tell me which part of your workflow takes the most time.";
    let calls = 0;
    const fetcher = (async () => { calls++; return Response.json({ choices: [{ message: { content: JSON.stringify({ reply }) } }] }); }) as typeof fetch;
    const chat = (locale: string) => request(env, auth, { locale, messages: [{ role: "user", content: "I need a site." }] }, {}, "");
    const en = await processConciergeRequest(chat("en"), { env, now: NOW, fetcher });
    assert.equal(en.content, reply); assert.ok(en.speechTicket); assert.equal(decode(en.speechTicket).text, en.content);
    const pt = await processConciergeRequest(chat("pt"), { env, now: NOW, fetcher });
    assert.equal(pt.speechTicket, undefined);
    const protectedEnv = { ...env, HERMES_CONCIERGE_TURNSTILE_REQUIRED: "1", HERMES_CONCIERGE_TURNSTILE_SITE_KEY: "synthetic-public-sitekey", HERMES_CONCIERGE_TURNSTILE_SECRET_KEY: "synthetic-private-key" };
    await assert.rejects(processConciergeRequest(chat("en"), { env: protectedEnv, now: NOW, fetcher }), code("verification_required"));
    assert.equal(calls, 2);
  });
});

test("fixed provider receives only exact reply after auth; private MP3, no chat-quota use or text retention", async () => {
  await fixture(async (env, auth, dir) => {
    const reply = 'Exact synthetic response.\nDo not change "quotes".';
    const value = ticket(env, auth, reply);
    const before = await peekVisitorSnapshot(request(env, auth), env, NOW);
    let calls = 0;
    const fetcher = (async (input, init) => {
      calls++;
      assert.equal(String(input), "https://api.deepgram.com/v2/speak?model=flux-hannah-en&encoding=mp3&bit_rate=48000&mip_opt_out=true");
      assert.equal(init?.method, "POST"); assert.equal(init?.redirect, "error");
      assert.equal((init?.headers as Record<string, string>).authorization, "Token synthetic-deepgram-key");
      assert.deepEqual(JSON.parse(String(init?.body)), { text: reply });
      return mp3();
    }) as typeof fetch;
    const response = await processSpeechRequest(request(env, auth, { ticket: value }), { env, now: NOW, fetcher });
    assert.equal(response.status, 200); assert.equal(response.headers.get("content-type"), "audio/mpeg");
    assert.equal(response.headers.get("cache-control"), "private, no-store"); assert.deepEqual(new Uint8Array(await response.arrayBuffer()), MP3);
    assert.equal(calls, 1);
    assert.deepEqual((await peekVisitorSnapshot(request(env, auth), env, NOW)).quota, before.quota);
    const ledger = await readFile(path.join(dir, "nora-speech-state.json"), "utf8");
    for (const privateValue of [reply, value, auth.cookie, env.DEEPGRAM_API_KEY!, auth.csrf]) assert.equal(ledger.includes(privateValue), false);
    assert.equal(Object.values(JSON.parse(ledger).attempts)[0] && (Object.values(JSON.parse(ledger).attempts)[0] as {active: boolean}).active, false);
    await assert.rejects(processSpeechRequest(request(env, auth, { ticket: value }), { env, now: NOW, fetcher }), code("speech_consumed"));
    assert.equal(calls, 1);
  });
});

test("forged, cross-session, expired and signed malformed/Portuguese tickets never reach provider", async () => {
  await fixture(async (env, auth) => {
    const value = ticket(env, auth), data = decode(value);
    const otherRequest = await authorizeFixture(request(env), env, NOW);
    const other = { cookie: otherRequest.headers.get("cookie")!, csrf: otherRequest.headers.get("x-nora-csrf")! };
    let calls = 0; const fetcher = (async () => { calls++; return mp3(); }) as typeof fetch;
    const changed = `${value.slice(0, -1)}${value.endsWith("A") ? "B" : "A"}`;
    for (const bad of [changed, signed(env, { ...data, locale: "pt" }), signed(env, { ...data, extra: "not allowed" }), signed(env, { ...data, expiresAt: data.expiresAt + 1 }), signed(env, { ...data, issuedAt: data.issuedAt + 10_000, expiresAt: data.expiresAt + 10_000 })]) await assert.rejects(processSpeechRequest(request(env, auth, { ticket: bad }), { env, now: NOW, fetcher }), code("speech_invalid"));
    await assert.rejects(processSpeechRequest(request(env, other, { ticket: value }), { env, now: NOW, fetcher }), code("speech_invalid"));
    await assert.rejects(processSpeechRequest(request(env, auth, { ticket: value }), { env, now: new Date(NOW.getTime() + 600_000), fetcher }), code("speech_expired"));
    assert.equal(calls, 0);
  });
});

test("invalid ingress, session, CSRF, feature configuration and unknown input fail before provider", async () => {
  await fixture(async (env, auth) => {
    const value = ticket(env, auth); let calls = 0;
    const fetcher = (async () => { calls++; return mp3(); }) as typeof fetch;
    for (const [headers, expected] of [[{ origin: "https://attacker.invalid" }, "forbidden"], [{ "x-concierge-proxy": "forged" }, "forbidden"], [{ "x-real-ip": "" }, "speech_unavailable"], [{ "x-nora-csrf": "forged" }, "csrf_required"], [{ cookie: "" }, "session_expired"]] as const) await assert.rejects(processSpeechRequest(request(env, auth, { ticket: value }, headers), { env, now: NOW, fetcher }), code(expected));
    await assert.rejects(processSpeechRequest(request(env, auth, { ticket: value }), { env: { ...env, NORA_VOICE_ENABLED: "0" }, now: NOW, fetcher }), code("speech_unavailable"));
    for (const body of [{ ticket: value, text: "arbitrary" }, { ticket: value, voice: "other" }, { text: "arbitrary" }, [], null, "broken", { ticket: 2 }]) await assert.rejects(processSpeechRequest(request(env, auth, body), { env, now: NOW, fetcher }), code("invalid_request"));
    await assert.rejects(processSpeechRequest(request(env, auth, " ".repeat(8193)), { env, now: NOW, fetcher }), code("request_too_large"));
    assert.equal(calls, 0);
  });
});

test("upstream failure, invalid audio and deadline consume the attempt, without leaking provider details", async () => {
  await fixture(async (env, auth) => {
    const cases: Array<[typeof fetch, string, number?]> = [
      [(async () => Response.json({ secret: "provider-private-detail" }, { status: 401 })) as typeof fetch, "speech_failed"],
      [(async () => new Response("not mp3", { headers: { "content-type": "audio/mpeg" } })) as typeof fetch, "speech_failed"],
      [(async () => new Response(new Uint8Array(1_048_577), { headers: { "content-type": "audio/mpeg" } })) as typeof fetch, "speech_failed"],
      [(async () => { throw new Error("provider-private-detail"); }) as typeof fetch, "speech_failed"],
      [(() => new Promise<Response>(() => undefined)) as typeof fetch, "speech_timeout", 15],
      [((_input, init) => new Promise<Response>((_resolve, reject) => { init?.signal?.addEventListener("abort", () => reject(new Error("synthetic abort detail")), { once: true }); })) as typeof fetch, "speech_timeout", 15],
      [(async () => new Response(new ReadableStream({ start(controller) { controller.enqueue(MP3); } }), { headers: { "content-type": "audio/mpeg" } })) as typeof fetch, "speech_timeout", 15],
    ];
    for (const [fetcher, expected, timeoutMs] of cases) {
      const value = ticket(env, auth);
      let error: unknown;
      try { await processSpeechRequest(request(env, auth, { ticket: value }), { env, now: NOW, fetcher, timeoutMs }); } catch (caught) { error = caught; }
      assert.ok(code(expected)(error));
      const response = speechErrorResponse(error);
      assert.deepEqual(await response.json(), { error: expected });
      await assert.rejects(processSpeechRequest(request(env, auth, { ticket: value }), { env, now: NOW, fetcher: (async () => { throw new Error("must not call"); }) as typeof fetch }), code("speech_consumed"));
    }
  });
});

test("concurrent duplicate requests make one provider call; concurrency two rejects a third without consuming it", async () => {
  await fixture(async (env, auth) => {
    const first = ticket(env, auth), second = ticket(env, auth), third = ticket(env, auth);
    const resolvers: Array<(response: Response) => void> = [];
    let reached: (() => void) | undefined;
    const fetcher = (() => new Promise<Response>(resolve => { resolvers.push(resolve); reached?.(); })) as typeof fetch;
    const wait = () => new Promise<void>(resolve => { reached = resolve; });
    const oneStarted = wait();
    const one = processSpeechRequest(request(env, auth, { ticket: first }), { env, now: NOW, fetcher });
    await oneStarted;
    await assert.rejects(processSpeechRequest(request(env, auth, { ticket: first }), { env, now: NOW, fetcher }), code("speech_consumed"));
    const twoStarted = wait();
    const two = processSpeechRequest(request(env, auth, { ticket: second }), { env, now: NOW, fetcher });
    await twoStarted;
    await assert.rejects(processSpeechRequest(request(env, auth, { ticket: third }), { env, now: NOW, fetcher }), code("speech_busy"));
    assert.equal(resolvers.length, 2); resolvers.forEach(resolve => resolve(mp3()));
    await Promise.all([one, two]);
    assert.equal((await processSpeechRequest(request(env, auth, { ticket: third }), { env, now: NOW, fetcher: (async () => mp3()) as typeof fetch })).status, 200);
  });
});

test("default has no global daily ceiling; session allowance permits many replies and explicit global ceiling works", async () => {
  await fixture(async (env, auth, dir) => {
    const data = decode(ticket(env, auth)), file = path.join(dir, "nora-speech-state.json");
    await writeFile(file, JSON.stringify({ date: "2026-10-01", characters: 100_000, sessions: { [data.session]: 38_200 }, attempts: {} }), { mode: 0o600 });
    const fetcher = (async () => mp3()) as typeof fetch;
    assert.equal((await processSpeechRequest(request(env, auth, { ticket: ticket(env, auth, "x".repeat(1800)) }), { env, now: NOW, fetcher })).status, 200);
    await assert.rejects(processSpeechRequest(request(env, auth, { ticket: ticket(env, auth, "x") }), { env, now: NOW, fetcher }), code("speech_limited"));
    const capped = { ...env, NORA_VOICE_GLOBAL_DAILY_CHARS: "101800" };
    const fresh = await authorizeFixture(request(env), env, NOW), other = { cookie: fresh.headers.get("cookie")!, csrf: fresh.headers.get("x-nora-csrf")! };
    await assert.rejects(processSpeechRequest(request(capped, other, { ticket: ticket(capped, other, "x") }), { env: capped, now: NOW, fetcher }), code("speech_limited"));
    assert.equal(JSON.parse(await readFile(file, "utf8")).characters, 101800);
  });
});

test("UTC renewal preserves replay protection across midnight and prunes expired attempt metadata", async () => {
  await fixture(async (env, auth, dir) => {
    const late = new Date("2026-10-01T23:58:00Z"), next = new Date("2026-10-02T00:01:00Z"), later = new Date("2026-10-02T00:09:00Z");
    const value = ticket(env, auth, "Old day", late), fetcher = (async () => mp3()) as typeof fetch;
    await processSpeechRequest(request(env, auth, { ticket: value }), { env, now: late, fetcher });
    await processSpeechRequest(request(env, auth, { ticket: ticket(env, auth, "New day", next) }), { env, now: next, fetcher });
    await assert.rejects(processSpeechRequest(request(env, auth, { ticket: value }), { env, now: next, fetcher }), code("speech_consumed"));
    await processSpeechRequest(request(env, auth, { ticket: ticket(env, auth, "Later", later) }), { env, now: later, fetcher });
    const ledger = JSON.parse(await readFile(path.join(dir, "nora-speech-state.json"), "utf8"));
    assert.equal(ledger.date, "2026-10-02"); assert.equal(ledger.characters, "New day".length + "Later".length);
    assert.equal(ledger.attempts[decode(value).id], undefined);
  });
});

test("bounded corrupt ledger fails closed before provider", async () => {
  await fixture(async (env, auth, dir) => {
    let calls = 0; const fetcher = (async () => { calls++; return mp3(); }) as typeof fetch;
    const file = path.join(dir, "nora-speech-state.json");
    for (const content of ["malformed", JSON.stringify({ date: "2026-10-02", characters: 0, sessions: {}, attempts: {} }), " ".repeat(3_000_001)]) {
      await writeFile(file, content, { mode: 0o600 });
      await assert.rejects(processSpeechRequest(request(env, auth, { ticket: ticket(env, auth) }), { env, now: NOW, fetcher }), code("speech_unavailable"));
    }
    assert.equal(calls, 0);
  });
});
