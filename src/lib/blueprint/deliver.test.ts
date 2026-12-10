import assert from "node:assert/strict";
import { createHmac, randomBytes } from "node:crypto";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import {
  BlueprintDeliveryError,
  processBlueprintDelivery,
  renderBlueprintEmail,
  shortenBlueprintUrl,
  validateBlueprintDeliveryInput,
} from "@/lib/blueprint/deliver";
import { analyticsEventSchema } from "@/lib/analytics/schema";

const SALT = "test-blueprint-salt-at-least-32-chars";
const PROXY_KEY = "test-blueprint-proxy-key-32-chars";
const ORIGIN = "https://je4ndev.com";

function makeVisitorAuth(salt = SALT) {
  const token = randomBytes(32).toString("base64url");
  const csrf = createHmac("sha256", salt).update(`nora-csrf:${token}`).digest("hex");
  return { cookie: `nora_visitor=${token}`, csrf };
}

function makeRequest(
  body: unknown,
  options: {
    ip?: string;
    cookie?: string;
    csrf?: string;
    origin?: string;
    proxyKey?: string;
  } = {},
) {
  const auth = makeVisitorAuth();
  return new Request(`${ORIGIN}/api/blueprint/deliver`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      origin: options.origin ?? ORIGIN,
      "x-concierge-proxy": options.proxyKey ?? PROXY_KEY,
      "x-nora-csrf": options.csrf ?? auth.csrf,
      cookie: options.cookie ?? auth.cookie,
      "x-real-ip": options.ip ?? "203.0.113.10",
    },
    body: JSON.stringify(body),
  });
}

async function withTempStateDir(fn: (dir: string, env: NodeJS.ProcessEnv) => Promise<void>) {
  const dir = await mkdtemp(path.join(os.tmpdir(), "je4ndev-bp-test-"));
  const env: NodeJS.ProcessEnv = {
    NODE_ENV: "test",
    PORTFOLIO_LEADS_STATE_DIR: dir,
    HERMES_CONCIERGE_STATE_DIR: dir,
    HERMES_CONCIERGE_ORIGIN: ORIGIN,
    HERMES_CONCIERGE_SALT: SALT,
    HERMES_CONCIERGE_PROXY_KEY: PROXY_KEY,
    MEPMAIL_API_URL: "https://api.mepmail.dev/v1",
    MEPMAIL_API_KEY: "mep_test_key_123456",
    LEAD_NOTIFY_FROM: "JE4NDEV <jean@je4ndev.com>",
    LEAD_NOTIFY_TO: "jean@je4ndev.com",
  };
  try {
    await fn(dir, env);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}

test("validateBlueprintDeliveryInput rejects free-form fields, invalid emails and missing consent", () => {
  assert.throws(
    () =>
      validateBlueprintDeliveryInput({
        locale: "en",
        email: "founder@example.com",
        archetype: "niche-saas",
        constraints: ["roles-rls"],
        consent: true,
        customNote: "Buy crypto now!",
      }),
    (error: unknown) => error instanceof BlueprintDeliveryError && error.status === 400,
  );

  assert.throws(
    () =>
      validateBlueprintDeliveryInput({
        locale: "en",
        email: "not-an-email",
        archetype: "niche-saas",
        constraints: [],
        consent: true,
      }),
    (error: unknown) => error instanceof BlueprintDeliveryError && error.status === 400 && error.code === "invalid_email",
  );

  assert.throws(
    () =>
      validateBlueprintDeliveryInput({
        locale: "pt",
        email: "founder@example.com",
        archetype: "niche-saas",
        constraints: [],
        consent: false,
      }),
    (error: unknown) => error instanceof BlueprintDeliveryError && error.status === 400 && error.code === "consent_required",
  );

  const valid = validateBlueprintDeliveryInput({
    locale: "en",
    email: "  founder@example.com ",
    archetype: "code-first-ai",
    constraints: ["sensitive-data", "roles-rls", "roles-rls"],
    consent: true,
  });
  assert.equal(valid.email, "founder@example.com");
  assert.deepEqual(valid.constraints, ["roles-rls", "sensitive-data"]);
});

test("processBlueprintDelivery sends deterministic MepMail email and returns real receipt", async () => {
  await withTempStateDir(async (_dir, env) => {
    const captured: Array<{ url: string; headers: Headers; body: Record<string, unknown> }> = [];
    const mockFetch: typeof fetch = async (input, init) => {
      const url = typeof input === "string" ? input : input instanceof URL ? input.toString() : input.url;
      captured.push({
        url,
        headers: new Headers(init?.headers),
        body: JSON.parse(String(init?.body ?? "{}")) as Record<string, unknown>,
      });
      return new Response(JSON.stringify({ id: "mep_msg_abc123" }), {
        status: 200,
        headers: { "content-type": "application/json" },
      });
    };

    const req = makeRequest({
      locale: "en",
      email: "buyer@company.test",
      archetype: "niche-saas",
      constraints: ["integrations", "roles-rls"],
      consent: true,
    });
    const fixedNow = new Date("2026-12-10T12:00:00Z");
    const receipt = await processBlueprintDelivery(req, { env, now: fixedNow, fetcher: mockFetch });

    assert.equal(receipt.ok, true);
    assert.equal(receipt.provider, "mepmail");
    assert.equal(receipt.messageId, "mep_msg_abc123");
    assert.match(receipt.idempotencyKey, /^blueprint-[a-f0-9]{16}$/);
    assert.equal(receipt.shortened, false);
    assert.equal(receipt.shareUrl, "https://je4ndev.com/en/blueprint?a=niche-saas&c=roles-rls%2Cintegrations");
    assert.ok(receipt.latencyMs >= 1);

    assert.equal(captured.length, 1);
    assert.equal(captured[0].url, "https://api.mepmail.dev/v1/emails");
    assert.equal(captured[0].headers.get("authorization"), "Bearer mep_test_key_123456");
    assert.equal(captured[0].headers.get("idempotency-key"), receipt.idempotencyKey);
    assert.deepEqual(captured[0].body.to, ["buyer@company.test"]);
    assert.equal(captured[0].body.reply_to, "jean@je4ndev.com");
    assert.match(String(captured[0].body.text), /MepMail/);
    assert.match(String(captured[0].body.html), /ArchScene/);
    assert.equal(String(captured[0].body.text).includes("buyer@company.test"), false);

    // Same day + email + preset produces identical deterministic Idempotency-Key
    const req2 = makeRequest({
      locale: "en",
      email: "BUYER@company.test",
      archetype: "niche-saas",
      constraints: ["roles-rls", "integrations"],
      consent: true,
    });
    const receipt2 = await processBlueprintDelivery(req2, { env, now: fixedNow, fetcher: mockFetch });
    assert.equal(receipt2.idempotencyKey, receipt.idempotencyKey);
  });
});

test("enforces durable per-email (2/day) and per-IP (3/day) rate limits", async () => {
  await withTempStateDir(async (_dir, env) => {
    const okFetch: typeof fetch = async () =>
      new Response(JSON.stringify({ id: "mep_msg_ok" }), {
        status: 200,
        headers: { "content-type": "application/json" },
      });
    const now = new Date("2026-12-10T15:00:00Z");

    // 2 sends to same email succeed
    for (let i = 0; i < 2; i += 1) {
      const receipt = await processBlueprintDelivery(
        makeRequest(
          { locale: "pt", email: "same@client.test", archetype: "spreadsheet-system", constraints: [], consent: true },
          { ip: `198.51.100.${i + 1}` },
        ),
        { env, now, fetcher: okFetch },
      );
      assert.equal(receipt.ok, true);
    }
    // 3rd send to same email fails with 429 even from a fresh IP
    await assert.rejects(
      () =>
        processBlueprintDelivery(
          makeRequest(
            { locale: "pt", email: "same@client.test", archetype: "spreadsheet-system", constraints: [], consent: true },
            { ip: "198.51.100.99" },
          ),
          { env, now, fetcher: okFetch },
        ),
      (error: unknown) => error instanceof BlueprintDeliveryError && error.status === 429 && error.code === "rate_limited",
    );

    // 3 sends from same IP to different emails succeed; 4th fails with 429
    for (let i = 0; i < 3; i += 1) {
      const receipt = await processBlueprintDelivery(
        makeRequest(
          { locale: "en", email: `lead${i}@client.test`, archetype: "high-clarity-web", constraints: [], consent: true },
          { ip: "203.0.113.55" },
        ),
        { env, now, fetcher: okFetch },
      );
      assert.equal(receipt.ok, true);
    }
    await assert.rejects(
      () =>
        processBlueprintDelivery(
          makeRequest(
            { locale: "en", email: "lead3@client.test", archetype: "high-clarity-web", constraints: [], consent: true },
            { ip: "203.0.113.55" },
          ),
          { env, now, fetcher: okFetch },
        ),
      (error: unknown) => error instanceof BlueprintDeliveryError && error.status === 429 && error.code === "rate_limited",
    );
  });
});

test("fails closed with 503 when MepMail is unconfigured or state file is corrupt", async () => {
  await withTempStateDir(async (dir, env) => {
    const unconfiguredEnv = { ...env, MEPMAIL_API_KEY: "" };
    await assert.rejects(
      () =>
        processBlueprintDelivery(
          makeRequest({
            locale: "en",
            email: "buyer@example.test",
            archetype: "niche-saas",
            constraints: [],
            consent: true,
          }),
          { env: unconfiguredEnv },
        ),
      (error: unknown) => error instanceof BlueprintDeliveryError && error.status === 503 && error.code === "mail_unavailable",
    );

    await writeFile(path.join(dir, "blueprint-deliveries.json"), "{corrupt-json", "utf8");
    await assert.rejects(
      () =>
        processBlueprintDelivery(
          makeRequest({
            locale: "en",
            email: "buyer@example.test",
            archetype: "niche-saas",
            constraints: [],
            consent: true,
          }),
          { env },
        ),
      (error: unknown) => error instanceof BlueprintDeliveryError && error.status === 503,
    );
  });
});

test("shortenBlueprintUrl uses URLPivot when configured and falls back gracefully on error or missing config", async () => {
  const canonical = "https://je4ndev.com/en/blueprint?a=niche-saas";
  const hash = "a".repeat(64);

  const missing = await shortenBlueprintUrl(canonical, hash, {});
  assert.deepEqual(missing, { shareUrl: canonical, shortened: false });

  const cached = await shortenBlueprintUrl(canonical, hash, {}, fetch, "https://urlpivot.app/bp-cached");
  assert.deepEqual(cached, { shareUrl: "https://urlpivot.app/bp-cached", shortened: true });

  const failingFetch: typeof fetch = async () => new Response("error", { status: 500 });
  const fallback = await shortenBlueprintUrl(
    canonical,
    hash,
    { URLPIVOT_API_URL: "https://api.urlpivot.app/links", URLPIVOT_API_KEY: "up_key" },
    failingFetch,
  );
  assert.deepEqual(fallback, { shareUrl: canonical, shortened: false });

  const okFetch: typeof fetch = async () =>
    new Response(JSON.stringify({ shortUrl: "https://urlpivot.app/bp-aaaaaaaaaa" }), {
      status: 200,
      headers: { "content-type": "application/json" },
    });
  const shortened = await shortenBlueprintUrl(
    canonical,
    hash,
    { URLPIVOT_API_URL: "https://api.urlpivot.app/links", URLPIVOT_API_KEY: "up_key" },
    okFetch,
  );
  assert.equal(shortened.shareUrl, "https://urlpivot.app/bp-aaaaaaaaaa");
  assert.equal(shortened.shortened, true);
  assert.equal(shortened.newlyCreated, true);
});

test("renderBlueprintEmail builds clean localized PT and EN output with no-newsletter notice", () => {
  const pt = renderBlueprintEmail("pt", "code-first-ai", ["sensitive-data"], "https://je4ndev.com/pt/blueprint?a=code-first-ai&c=sensitive-data");
  assert.match(pt.subject, /JE4NDEV/);
  assert.match(pt.text, /Sem newsletter/);
  assert.match(pt.html, /Elozi/);

  const en = renderBlueprintEmail("en", "high-clarity-web", [], "https://je4ndev.com/en/blueprint?a=high-clarity-web");
  assert.match(en.subject, /JE4NDEV/);
  assert.match(en.text, /No newsletter/);
  assert.match(en.html, /MepMail/);

  const analyticsOk = analyticsEventSchema.safeParse({
    event: "blueprint-delivered",
    path: "/en",
    pageType: "home",
    locale: "en",
    cta: "bench-mepmail-deliver",
  });
  assert.equal(analyticsOk.success, true);
});
