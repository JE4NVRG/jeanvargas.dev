import { createHmac, randomUUID, timingSafeEqual } from "node:crypto";
import { mkdir, open, readFile, rename, rm, stat } from "node:fs/promises";
import path from "node:path";
import { assertCsrf, peekVisitorSnapshot, VisitorError } from "./visitor";

const TICKET_TTL_MS = 10 * 60_000;
const MAX_TEXT_CHARS = 1_800;
const MAX_TEXT_BYTES = 4_096;
const MAX_BODY_BYTES = 8_192;
const MAX_AUDIO_BYTES = 1_048_576;
const MAX_LEDGER_BYTES = 3_000_000;
const MAX_ENTRIES = 10_000;
const CONCURRENCY = 2;
const UPSTREAM_TIMEOUT_MS = 20_000;
const PROVIDER_URL = "https://api.deepgram.com/v2/speak?model=flux-hannah-en&encoding=mp3&bit_rate=48000&mip_opt_out=true";
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const DIGEST = /^[0-9a-f]{64}$/;

export class SpeechError extends Error {
  constructor(readonly status: number, readonly code: string) { super(code); }
}
type Config = { dir: string; key: string; signingKey: Buffer; origin: string; proxy: string; globalLimit: number; sessionLimit: number };
type Ticket = { id: string; session: string; issuedAt: number; expiresAt: number; locale: "en"; text: string };
type Ledger = { date: string; characters: number; sessions: Record<string, number>; attempts: Record<string, { expiresAt: number; active: boolean }> };

function limit(value: string | undefined, fallback: number) {
  if (value === undefined || value === "") return fallback;
  if (!/^\d{1,9}$/.test(value)) throw new SpeechError(503, "speech_unavailable");
  return Number(value);
}
function configuration(env: NodeJS.ProcessEnv): Config | null {
  if (env.NORA_VOICE_ENABLED !== "1") return null;
  const dir = env.HERMES_CONCIERGE_STATE_DIR, salt = env.HERMES_CONCIERGE_SALT;
  const key = env.DEEPGRAM_API_KEY, proxy = env.HERMES_CONCIERGE_PROXY_KEY;
  const origin = env.HERMES_CONCIERGE_ORIGIN;
  if (!dir || !path.isAbsolute(dir) || !salt || salt.length < 16 || !key || key.length > 512 || /[\s\x00-\x1f\x7f]/.test(key) || !proxy || proxy.length < 16 || !origin) return null;
  try {
    if (new URL(origin).origin !== origin || !["http:", "https:"].includes(new URL(origin).protocol)) return null;
    const sessionLimit = limit(env.NORA_VOICE_SESSION_DAILY_CHARS, 40_000);
    if (sessionLimit < MAX_TEXT_CHARS) return null;
    return { dir: path.resolve(dir), key, origin, proxy, sessionLimit, globalLimit: limit(env.NORA_VOICE_GLOBAL_DAILY_CHARS, 0), signingKey: createHmac("sha256", salt).update("nora-speech-signing-key:v1").digest() };
  } catch { return null; }
}
function validText(text: unknown): text is string {
  return typeof text === "string" && text.trim().length > 0 && text.length <= MAX_TEXT_CHARS && Buffer.byteLength(text, "utf8") <= MAX_TEXT_BYTES && !/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(text);
}
function signature(encoded: string, config: Config) { return createHmac("sha256", config.signingKey).update(`nora-speech-ticket:v1:${encoded}`).digest(); }
function equal(left: string, right: string) { const a = Buffer.from(left), b = Buffer.from(right); return a.length === b.length && timingSafeEqual(a, b); }

/** Called only after the chat's session, registration, captcha and quota gates. */
export function issueSpeechTicket(request: Request, locale: "pt" | "en", text: string, env = process.env, now = new Date()): string | undefined {
  const config = configuration(env);
  if (locale !== "en" || !config || !validText(text)) return undefined;
  try {
    const proof = assertCsrf(request, env);
    const issuedAt = now.getTime();
    if (!Number.isSafeInteger(issuedAt)) return undefined;
    const ticket: Ticket = { id: randomUUID(), session: proof.id, issuedAt, expiresAt: issuedAt + TICKET_TTL_MS, locale: "en", text };
    const bytes = Buffer.from(JSON.stringify(ticket));
    if (bytes.length > 4_500) return undefined;
    const encoded = bytes.toString("base64url");
    return `v1.${encoded}.${signature(encoded, config).toString("base64url")}`;
  } catch { return undefined; }
}
function verifyTicket(value: unknown, config: Config, session: string, now: Date): Ticket {
  if (typeof value !== "string" || value.length > 7_500) throw new SpeechError(400, "invalid_request");
  const parts = /^v1\.([A-Za-z0-9_-]+)\.([A-Za-z0-9_-]{43})$/.exec(value);
  if (!parts) throw new SpeechError(403, "speech_invalid");
  const supplied = Buffer.from(parts[2], "base64url"), expected = signature(parts[1], config);
  if (supplied.toString("base64url") !== parts[2] || supplied.length !== expected.length || !timingSafeEqual(supplied, expected)) throw new SpeechError(403, "speech_invalid");
  let ticket: Ticket;
  try {
    const bytes = Buffer.from(parts[1], "base64url");
    if (bytes.length > 4_500 || bytes.toString("base64url") !== parts[1]) throw new Error();
    const parsed = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed) || Object.keys(parsed).sort().join(",") !== "expiresAt,id,issuedAt,locale,session,text" || !UUID.test(parsed.id) || !DIGEST.test(parsed.session) || parsed.locale !== "en" || !validText(parsed.text) || !Number.isSafeInteger(parsed.issuedAt) || !Number.isSafeInteger(parsed.expiresAt) || parsed.expiresAt !== parsed.issuedAt + TICKET_TTL_MS || parsed.issuedAt > now.getTime() + 5_000) throw new Error();
    ticket = parsed;
  } catch { throw new SpeechError(403, "speech_invalid"); }
  if (!equal(ticket.session, session)) throw new SpeechError(403, "speech_invalid");
  if (ticket.expiresAt <= now.getTime()) throw new SpeechError(401, "speech_expired");
  return ticket;
}
function ingress(request: Request, config: Config) {
  try { if (new URL(request.headers.get("origin") || "").origin !== config.origin) throw new Error(); }
  catch { throw new SpeechError(403, "forbidden"); }
  if (!equal(request.headers.get("x-concierge-proxy") || "", config.proxy)) throw new SpeechError(403, "forbidden");
  const ip = request.headers.get("x-real-ip");
  if (!ip || ip.length > 128) throw new SpeechError(503, "speech_unavailable");
}
async function bounded(body: ReadableStream<Uint8Array> | null, max: number, deadline: Promise<never>, tooLarge: SpeechError): Promise<Uint8Array> {
  if (!body) throw new SpeechError(400, "invalid_request");
  const reader = body.getReader(), chunks: Uint8Array[] = [];
  let size = 0;
  try {
    for (;;) {
      const { done, value } = await Promise.race([reader.read(), deadline]);
      if (done) break;
      size += value.byteLength;
      if (size > max) throw tooLarge;
      chunks.push(value);
    }
  } finally { void reader.cancel().catch(() => undefined); reader.releaseLock(); }
  const bytes = new Uint8Array(size); let offset = 0;
  for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.length; }
  return bytes;
}
async function requestTicket(request: Request): Promise<unknown> {
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) throw new SpeechError(415, "invalid_request");
  const length = request.headers.get("content-length");
  if (length && (!/^\d+$/.test(length) || Number(length) > MAX_BODY_BYTES)) throw new SpeechError(413, "request_too_large");
  let timer: ReturnType<typeof setTimeout> | undefined;
  const deadline = new Promise<never>((_, reject) => { timer = setTimeout(() => reject(new SpeechError(408, "request_timeout")), 5_000); });
  try {
    const bytes = await bounded(request.body, MAX_BODY_BYTES, deadline, new SpeechError(413, "request_too_large"));
    let parsed: unknown;
    try { parsed = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes)); } catch { throw new SpeechError(400, "invalid_request"); }
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed) || Object.keys(parsed).join(",") !== "ticket") throw new SpeechError(400, "invalid_request");
    return (parsed as { ticket: unknown }).ticket;
  } finally { clearTimeout(timer); }
}
function validateLedger(value: unknown, now: number): Ledger {
  if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error();
  const v = value as Ledger;
  if (Object.keys(v).sort().join(",") !== "attempts,characters,date,sessions" || typeof v.date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(v.date) || !Number.isSafeInteger(v.characters) || v.characters < 0 || !v.sessions || !v.attempts || Array.isArray(v.sessions) || Array.isArray(v.attempts) || typeof v.sessions !== "object" || typeof v.attempts !== "object") throw new Error();
  if (Object.keys(v.sessions).length > MAX_ENTRIES || Object.keys(v.attempts).length > MAX_ENTRIES) throw new Error();
  for (const [id, used] of Object.entries(v.sessions)) if (!DIGEST.test(id) || !Number.isSafeInteger(used) || used < 0) throw new Error();
  for (const [id, attempt] of Object.entries(v.attempts)) if (!UUID.test(id) || !attempt || typeof attempt !== "object" || Object.keys(attempt).sort().join(",") !== "active,expiresAt" || !Number.isSafeInteger(attempt.expiresAt) || attempt.expiresAt > now + TICKET_TTL_MS + 5_000 || typeof attempt.active !== "boolean") throw new Error();
  return v;
}
async function locked<T>(config: Config, now: Date, operation: (ledger: Ledger) => T): Promise<T> {
  await mkdir(config.dir, { recursive: true, mode: 0o700 });
  const lockFile = path.join(config.dir, "nora-speech-state.lock");
  const file = path.join(config.dir, "nora-speech-state.json");
  let handle: Awaited<ReturnType<typeof open>> | undefined;
  const until = Date.now() + 2_500;
  while (!handle) {
    try { handle = await open(lockFile, "wx", 0o600); }
    catch (error) {
      if ((error as NodeJS.ErrnoException).code !== "EEXIST" || Date.now() >= until) throw new SpeechError(503, "speech_unavailable");
      await new Promise(resolve => setTimeout(resolve, 20));
    }
  }
  let temp: string | undefined;
  try {
    const date = now.toISOString().slice(0, 10);
    let ledger: Ledger = { date, characters: 0, sessions: {}, attempts: {} };
    try {
      if ((await stat(file)).size > MAX_LEDGER_BYTES) throw new Error();
      const bytes = await readFile(file);
      if (bytes.length > MAX_LEDGER_BYTES) throw new Error();
      ledger = validateLedger(JSON.parse(bytes.toString("utf8")), now.getTime());
      if (ledger.date > date) throw new Error();
    } catch (error) { if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw new SpeechError(503, "speech_unavailable"); }
    for (const [id, attempt] of Object.entries(ledger.attempts)) if (attempt.expiresAt <= now.getTime()) delete ledger.attempts[id];
    if (ledger.date !== date) { ledger.date = date; ledger.characters = 0; ledger.sessions = {}; }
    const result = operation(ledger);
    const data = JSON.stringify(ledger);
    if (Buffer.byteLength(data) > MAX_LEDGER_BYTES) throw new SpeechError(503, "speech_unavailable");
    temp = `${file}.${randomUUID()}.tmp`;
    const output = await open(temp, "wx", 0o600);
    try { await output.writeFile(data); await output.sync(); } finally { await output.close(); }
    await rename(temp, file);
    return result;
  } catch (error) { if (error instanceof SpeechError) throw error; throw new SpeechError(503, "speech_unavailable"); }
  finally { if (temp) await rm(temp, { force: true }).catch(() => undefined); await handle.close(); await rm(lockFile, { force: true }); }
}
async function claim(ticket: Ticket, config: Config, now: Date) {
  await locked(config, now, ledger => {
    if (ledger.attempts[ticket.id]) throw new SpeechError(409, "speech_consumed");
    if (Object.values(ledger.attempts).filter(attempt => attempt.active).length >= CONCURRENCY) throw new SpeechError(429, "speech_busy");
    const used = ledger.sessions[ticket.session] || 0, amount = ticket.text.length;
    if ((config.globalLimit > 0 && ledger.characters + amount > config.globalLimit) || used + amount > config.sessionLimit) throw new SpeechError(429, "speech_limited");
    if (Object.keys(ledger.attempts).length >= MAX_ENTRIES || (!ledger.sessions[ticket.session] && Object.keys(ledger.sessions).length >= MAX_ENTRIES)) throw new SpeechError(503, "speech_unavailable");
    if (!Number.isSafeInteger(ledger.characters + amount)) throw new SpeechError(503, "speech_unavailable");
    ledger.characters += amount; ledger.sessions[ticket.session] = used + amount;
    // Reserve before the provider call: unknown outcomes are never retried.
    ledger.attempts[ticket.id] = { expiresAt: ticket.expiresAt, active: true };
  });
}
async function audio(text: string, config: Config, fetcher: typeof fetch, timeoutMs: number) {
  const controller = new AbortController();
  let timer: ReturnType<typeof setTimeout> | undefined;
  let response: Response | undefined;
  const deadline = new Promise<never>((_, reject) => { timer = setTimeout(() => { reject(new SpeechError(504, "speech_timeout")); controller.abort(); }, timeoutMs); });
  try {
    response = await Promise.race([fetcher(PROVIDER_URL, { method: "POST", redirect: "error", signal: controller.signal, headers: { authorization: `Token ${config.key}`, "content-type": "application/json", accept: "audio/mpeg" }, body: JSON.stringify({ text }) }), deadline]);
    if (!response.ok || !response.body || response.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "audio/mpeg") throw new SpeechError(502, "speech_failed");
    const size = response.headers.get("content-length");
    if (size && (!/^\d+$/.test(size) || Number(size) > MAX_AUDIO_BYTES)) throw new SpeechError(502, "speech_failed");
    const bytes = await bounded(response.body, MAX_AUDIO_BYTES, deadline, new SpeechError(502, "speech_failed"));
    const mp3 = bytes.length >= 4 && ((bytes[0] === 0x49 && bytes[1] === 0x44 && bytes[2] === 0x33) || (bytes[0] === 0xff && (bytes[1] & 0xe0) === 0xe0));
    if (!mp3) throw new SpeechError(502, "speech_failed");
    return bytes;
  } catch (error) { if (error instanceof SpeechError) throw error; throw new SpeechError(502, "speech_failed"); }
  finally { clearTimeout(timer); if (response?.body) void response.body.cancel().catch(() => undefined); }
}

export async function processSpeechRequest(request: Request, options: { env?: NodeJS.ProcessEnv; fetcher?: typeof fetch; now?: Date; timeoutMs?: number } = {}): Promise<Response> {
  const env = options.env ?? process.env, now = options.now ?? new Date();
  const config = configuration(env);
  if (!config) throw new SpeechError(503, "speech_unavailable");
  if (request.method !== "POST") throw new SpeechError(405, "invalid_request");
  ingress(request, config);
  const proof = assertCsrf(request, env);
  await peekVisitorSnapshot(request, env, now);
  const value = await requestTicket(request);
  const checkedAt = options.now ?? new Date();
  const ticket = verifyTicket(value, config, proof.id, checkedAt);
  await claim(ticket, config, checkedAt);
  try {
    const bytes = await audio(ticket.text, config, options.fetcher ?? fetch, Math.min(UPSTREAM_TIMEOUT_MS, Math.max(1, options.timeoutMs ?? UPSTREAM_TIMEOUT_MS)));
    return new Response(new Uint8Array(bytes), { headers: { "content-type": "audio/mpeg", "cache-control": "private, no-store", "x-content-type-options": "nosniff" } });
  } finally {
    // A failed release keeps the slot reserved until ticket expiry, without a retry.
    await locked(config, options.now ?? new Date(), ledger => { if (ledger.attempts[ticket.id]) ledger.attempts[ticket.id].active = false; }).catch(() => undefined);
  }
}
export function speechErrorResponse(error: unknown): Response {
  const known = error instanceof SpeechError || error instanceof VisitorError ? error : new SpeechError(503, "speech_unavailable");
  return Response.json({ error: known.code }, { status: known.status, headers: { "cache-control": "private, no-store" } });
}
