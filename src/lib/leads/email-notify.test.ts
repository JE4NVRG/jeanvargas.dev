import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { adminKeyMatches, dispatchLeadEmailNotification, drainLeadEmailNotifications, listLeadsForAdmin, submitLead } from "./leads";

const fixture = (requestId = "00000000-0000-4000-8000-000000000001") => ({ requestId, locale: "pt" as const, name: "Ada Example", contactType: "email" as const, contact: "ada@example.com", summary: "Preciso de um site para apresentar meu trabalho.", sourcePath: "/pt/contato", consent: true as const });

async function setup() {
  const dir = await mkdtemp(path.join(os.tmpdir(), "portfolio-lead-email-"));
  const env: NodeJS.ProcessEnv = {
    NODE_ENV: "test",
    PORTFOLIO_LEADS_STATE_DIR: path.join(dir, "state"),
    HERMES_CONCIERGE_SALT: "synthetic-salt-for-tests-123",
    HERMES_CONCIERGE_PROXY_KEY: "synthetic-proxy-key-123456",
    MEPMAIL_API_URL: "https://api.example.test",
    MEPMAIL_API_KEY: "ms_test_key_should_never_leak",
  };
  await submitLead(fixture(), "198.51.100.10", env);
  return { dir, env, file: path.join(dir, "state", "portfolio-leads.json"), cleanup: () => rm(dir, { recursive: true, force: true }) };
}

function recorder(handler: (url: string, init: RequestInit) => Response | Promise<Response>) {
  const calls: Array<{ url: string; init: RequestInit }> = [];
  const fetcher = (async (url: string | URL | Request, init?: RequestInit) => {
    calls.push({ url: String(url), init: init ?? {} });
    return handler(String(url), init ?? {});
  }) as unknown as typeof fetch;
  return { fetcher, calls };
}

test("without mail configuration nothing is sent and the lead stays untouched", async () => {
  const { env, file, cleanup } = await setup();
  try {
    const outcome = await dispatchLeadEmailNotification({ env: { ...env, MEPMAIL_API_KEY: "" } });
    assert.deepEqual(outcome, { outcome: "unconfigured" });
    const state = JSON.parse(await readFile(file, "utf8"));
    assert.equal(state.leads[fixture().requestId].emailNotification, undefined);
  } finally { await cleanup(); }
});

test("a successful send posts once with reply_to and an idempotency key, and marks the lead sent", async () => {
  const { env, file, cleanup } = await setup();
  try {
    const { fetcher, calls } = recorder(() => Response.json({ id: "email_123" }, { status: 200 }));
    const result = await dispatchLeadEmailNotification({ env, fetcher, now: new Date("2026-11-30T12:00:00Z") });
    assert.equal(result.outcome, "sent");
    assert.equal(result.attempt, 1);
    assert.match(result.leadId, /^[0-9a-f-]{36}$/);
    assert.equal(calls.length, 1);
    assert.equal(calls[0].url, "https://api.example.test/emails");
    const headers = calls[0].init.headers as Record<string, string>;
    assert.equal(headers.authorization, "Bearer ms_test_key_should_never_leak");
    assert.match(headers["idempotency-key"], /^[0-9a-f-]{36}$/);
    assert.equal(headers["idempotency-key"], result.leadId);
    const body = JSON.parse(String(calls[0].init.body));
    assert.deepEqual(body.to, ["jean@je4ndev.com"]);
    assert.equal(body.reply_to, "ada@example.com");
    assert.equal(body.subject, "Novo lead · Ada Example · E-mail");
    assert.match(body.text, /Preciso de um site/);
    assert.match(body.text, /UUID: [0-9a-f-]{36}/);
    assert.match(body.text, /Página de origem: https:\/\/je4ndev\.com\/pt\/contato/);
    const state = JSON.parse(await readFile(file, "utf8"));
    const lead = state.leads[fixture().requestId];
    assert.equal(lead.emailNotification, "sent");
    assert.equal(lead.emailMessageId, "email_123");
    assert.equal(lead.emailAttempts, 1);
    assert.equal(lead.notification, "pending");
  } finally { await cleanup(); }
});

test("a non-2xx answer marks failed, schedules a retry and never loses the lead", async () => {
  const { env, file, cleanup } = await setup();
  try {
    const { fetcher, calls } = recorder(() => new Response("nope", { status: 500 }));
    const result = await dispatchLeadEmailNotification({ env, fetcher, now: new Date("2026-11-30T12:00:00Z") });
    assert.equal(result.outcome, "failed");
    assert.equal(calls.length, 1);
    const state = JSON.parse(await readFile(file, "utf8"));
    const lead = state.leads[fixture().requestId];
    assert.equal(lead.emailNotification, "failed");
    assert.equal(lead.emailAttempts, 1);
    assert.ok(Date.parse(lead.emailNextAttemptAt) > Date.parse("2026-11-30T12:00:00Z"));
    assert.equal(state.total, 1);
  } finally { await cleanup(); }
});

test("a transport failure is caught and retries stop after the bounded attempts", async () => {
  const { env, file, cleanup } = await setup();
  try {
    const { fetcher, calls } = recorder(() => { throw new Error("socket hang up"); });
    let at = Date.parse("2026-11-30T12:00:00Z");
    for (let i = 0; i < 6; i++) {
      await dispatchLeadEmailNotification({ env, fetcher, now: new Date(at) });
      at += 2 * 60 * 60 * 1000;
    }
    assert.equal(calls.length, 4);
    const state = JSON.parse(await readFile(file, "utf8"));
    const lead = state.leads[fixture().requestId];
    assert.equal(lead.emailNotification, "failed");
    assert.equal(lead.emailAttempts, 4);
    assert.equal(lead.emailNextAttemptAt, undefined);
    assert.equal(state.total, 1);
  } finally { await cleanup(); }
});

test("an idle queue with every lead sent reports empty instead of resending", async () => {
  const { env, file, cleanup } = await setup();
  try {
    const { fetcher, calls } = recorder(() => Response.json({ id: "email_1" }, { status: 200 }));
    await dispatchLeadEmailNotification({ env, fetcher });
    const second = await dispatchLeadEmailNotification({ env, fetcher });
    assert.deepEqual(second, { outcome: "empty" });
    assert.equal(calls.length, 1);
    assert.equal(JSON.parse(await readFile(file, "utf8")).leads[fixture().requestId].emailNotification, "sent");
  } finally { await cleanup(); }
});

test("the admin inbox projects leads without client keys or salts", async () => {
  const { env, cleanup } = await setup();
  try {
    const leads = await listLeadsForAdmin({ env });
    assert.equal(leads.length, 1);
    assert.equal(leads[0].name, "Ada Example");
    assert.equal(leads[0].contact, "ada@example.com");
    assert.equal(leads[0].emailNotification, "pending");
    assert.equal("clientKey" in leads[0], false);
    assert.equal("conversation" in leads[0], false);
  } finally { await cleanup(); }
});

test("the drain sends three pending leads in one call and stops on an empty queue", async () => {
  const { env, file, cleanup } = await setup();
  try {
    for (const id of ["00000000-0000-4000-8000-000000000002", "00000000-0000-4000-8000-000000000003"]) {
      await submitLead({ ...fixture(id), name: "Lead " + id.slice(-1) }, "198.51.100.11", env);
    }
    const { fetcher, calls } = recorder(() => Response.json({ id: "email_ok" }, { status: 200 }));
    const result = await drainLeadEmailNotifications({ env, fetcher, max: 10 });
    assert.equal(result.attempted, 3);
    assert.equal(result.sent, 3);
    assert.equal(result.stoppedBy, "queue");
    assert.equal(calls.length, 3);
    const state = JSON.parse(await readFile(file, "utf8"));
    for (const lead of Object.values(state.leads) as Array<{ emailNotification?: string }>) assert.equal(lead.emailNotification, "sent");
    const second = await drainLeadEmailNotifications({ env, fetcher, max: 10 });
    assert.equal(second.attempted, 0);
    assert.equal(second.stoppedBy, "queue");
    assert.equal(calls.length, 3);
  } finally { await cleanup(); }
});

test("the drain respects the send ceiling and the wall-clock budget", async () => {
  const { env, cleanup } = await setup();
  try {
    for (const id of ["00000000-0000-4000-8000-000000000002", "00000000-0000-4000-8000-000000000003", "00000000-0000-4000-8000-000000000004"]) {
      await submitLead({ ...fixture(id), name: "Lead " + id.slice(-1) }, "198.51.100.12", env);
    }
    const { fetcher, calls } = recorder(() => Response.json({ id: "email_ok" }, { status: 200 }));
    const capped = await drainLeadEmailNotifications({ env, fetcher, max: 2 });
    assert.equal(capped.attempted, 2);
    assert.equal(capped.stoppedBy, "ceiling");
    assert.equal(calls.length, 2);
    const budgeted = await drainLeadEmailNotifications({ env, fetcher, max: 10, budgetMs: 0 });
    assert.equal(budgeted.attempted, 0);
    assert.equal(budgeted.stoppedBy, "budget");
  } finally { await cleanup(); }
});

test("a failed send does not block the next lead in the same drain", async () => {
  const { env, file, cleanup } = await setup();
  try {
    await submitLead({ ...fixture("00000000-0000-4000-8000-000000000002") }, "198.51.100.13", env);
    let call = 0;
    const fetcher = (async () => (++call === 1 ? new Response("boom", { status: 500 }) : Response.json({ id: "email_ok" }))) as unknown as typeof fetch;
    const result = await drainLeadEmailNotifications({ env, fetcher, max: 10 });
    assert.equal(result.attempted, 2);
    assert.equal(result.sent, 1);
    assert.equal(result.failed, 1);
    const state = JSON.parse(await readFile(file, "utf8"));
    const states = Object.values(state.leads).map((lead: unknown) => (lead as { emailNotification: string }).emailNotification);
    assert.deepEqual(states.sort(), ["failed", "sent"]);
  } finally { await cleanup(); }
});

test("the admin key comparison is exact and refuses a missing or short secret", () => {
  assert.equal(adminKeyMatches("correct-horse-battery-staple", "correct-horse-battery-staple"), true);
  assert.equal(adminKeyMatches("correct-horse-battery-stapl", "correct-horse-battery-staple"), false);
  assert.equal(adminKeyMatches("", "correct-horse-battery-staple"), false);
  assert.equal(adminKeyMatches(undefined, "correct-horse-battery-staple"), false);
  assert.equal(adminKeyMatches("short", "short"), false);
  assert.equal(adminKeyMatches("anything", undefined), false);
});
