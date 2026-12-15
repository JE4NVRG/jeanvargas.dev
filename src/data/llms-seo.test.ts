import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { GET as getLlmsFull } from "@/app/llms-full.txt/route";
import { GET as getLlms } from "@/app/llms.txt/route";
import sitemap from "@/app/sitemap";
import { GUIDE_SLUGS } from "@/data/guides";
import { LLMS_FULL_TXT, LLMS_TXT } from "@/data/llms";
import { analyticsEventSchema } from "@/lib/analytics/schema";
import { config as proxyConfig } from "@/proxy";

const INDEXNOW_KEY = "je4ndev-indexnow-9f4c2a8e7b1d6035";

test("LLMS_TXT and LLMS_FULL_TXT cover live products, Elozi, MCP, all 5 playbooks and honest product separation", () => {
  assert.equal(GUIDE_SLUGS.length, 5);
  for (const [label, doc] of [
    ["LLMS_TXT", LLMS_TXT],
    ["LLMS_FULL_TXT", LLMS_FULL_TXT],
  ] as const) {
    assert.ok(doc.includes("https://elozi.je4ndev.com"), `${label} must include Elozi`);
    assert.ok(doc.includes("https://familypoints.je4ndev.com"), `${label} must include FamilyPoints`);
    assert.ok(doc.includes("https://movero.je4ndev.com"), `${label} must include Movero`);
    assert.ok(doc.includes("https://sweeper.je4ndev.com"), `${label} must include Worktree Sweeper`);
    assert.ok(doc.includes("https://arremataradar.com"), `${label} must include Arremata Radar`);
    assert.ok(doc.includes("https://mepmail.dev"), `${label} must include MepMail`);
    assert.ok(doc.includes("https://urlpivot.app"), `${label} must include URLPivot`);
    assert.ok(doc.includes("MCP"), `${label} must document MCP capabilities`);
    assert.ok(doc.includes("https://je4ndev.com/en/guides"), `${label} must include the guides index`);
    for (const slug of GUIDE_SLUGS) {
      assert.ok(doc.includes(`https://je4ndev.com/en/guides/${slug}`), `${label} must list playbook ${slug}`);
    }
    assert.ok(doc.includes("Vultrix 3D") && doc.includes("NexPanel"), `${label} must list partner/client systems`);
    assert.doesNotMatch(doc, /mepmail\.je4ndev\.com/i, `${label} must not reference stale MepMail subdomain`);
    assert.doesNotMatch(doc, /914826568/, `${label} must not reference old phone number`);
    assert.doesNotMatch(doc, /according to its own site/i, `${label} must speak as primary source`);
    assert.doesNotMatch(doc, /\b3 weeks\b/i, `${label} must not promise aggressive 3-week timelines`);
  }
  assert.ok(LLMS_TXT.includes("/llms-full.txt"), "LLMS_TXT must reference /llms-full.txt");
});

test("/llms.txt and /llms-full.txt routes serve plain text with cache headers", async () => {
  const shortRes = getLlms();
  assert.equal(shortRes.status, 200);
  assert.equal(shortRes.headers.get("content-type"), "text/plain; charset=utf-8");
  assert.match(shortRes.headers.get("cache-control") ?? "", /max-age=3600/);
  assert.equal(await shortRes.text(), LLMS_TXT);

  const fullRes = getLlmsFull();
  assert.equal(fullRes.status, 200);
  assert.equal(fullRes.headers.get("content-type"), "text/plain; charset=utf-8");
  assert.match(fullRes.headers.get("cache-control") ?? "", /max-age=3600/);
  assert.equal(await fullRes.text(), LLMS_FULL_TXT);
});

test("IndexNow key file exists with matching content and proxy matcher excludes it alongside llms files", () => {
  const keyFilePath = `public/${INDEXNOW_KEY}.txt`;
  assert.equal(existsSync(keyFilePath), true, `${keyFilePath} must exist`);
  assert.equal(readFileSync(keyFilePath, "utf8"), INDEXNOW_KEY, "IndexNow key file must contain exact key without extra whitespace");

  const rawPattern = proxyConfig.matcher[0];
  assert.ok(rawPattern.includes("llms\\.txt"));
  assert.ok(rawPattern.includes("llms-full\\.txt"));
  assert.ok(rawPattern.includes(`${INDEXNOW_KEY}\\.txt`));
  const matcher = new RegExp(`^${rawPattern}$`);
  assert.equal(matcher.test("/llms.txt"), false, "/llms.txt must bypass locale proxy");
  assert.equal(matcher.test("/llms-full.txt"), false, "/llms-full.txt must bypass locale proxy");
  assert.equal(matcher.test(`/${INDEXNOW_KEY}.txt`), false, "IndexNow key file must bypass locale proxy");
  assert.equal(matcher.test("/en/guides"), true, "localized pages remain matched");
});

test("sitemap guide entries cover all 5 playbooks with explicit changeFrequency and priority", () => {
  const guideEntries = sitemap().filter((entry) => entry.url.includes("/guides"));
  assert.equal(guideEntries.length, (GUIDE_SLUGS.length + 1) * 2);
  for (const entry of guideEntries) {
    assert.equal(entry.changeFrequency, "monthly", `${entry.url} should set changeFrequency`);
    assert.equal(entry.priority, 0.85, `${entry.url} should set priority`);
  }
});

test("analytics schema accepts Live Milestone Bench events and keeps strict validation", () => {
  for (const event of ["blueprint-generated", "blueprint-shared"] as const) {
    const valid = analyticsEventSchema.safeParse({
      event,
      path: "/en",
      pageType: "home",
      locale: "en",
      cta: "bench-niche-saas",
    });
    assert.equal(valid.success, true, `${event} should validate`);

    const invalid = analyticsEventSchema.safeParse({
      event,
      path: "/en",
      email: "should-reject@example.test",
    });
    assert.equal(invalid.success, false, `${event} must reject unapproved fields`);
  }
});
