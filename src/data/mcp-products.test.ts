import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { test } from "node:test";
import { MCP_PRODUCTS, MCP_SECTION_COPY } from "./mcp-products";
import { getProjectBySlug } from "./projects";
import { getGuide } from "./guides";

const root = fileURLToPath(new URL("../../", import.meta.url));
const read = (rel: string) => readFileSync(join(root, rel), "utf8");

const VERIFIED_EXTERNAL_HREFS = new Set([
  "https://mepmail.dev",
  "https://docs.mepmail.dev",
  "https://urlpivot.app",
  "https://elozi.je4ndev.com",
  "https://sweeper.je4ndev.com",
]);

const FORBIDDEN_PATTERNS = [
  /mepmail\.je4ndev\.com/i,
  /\b3 weeks\b/i,
  /\b3 semanas\b/i,
  /\barmy of ai\b/i,
  /\bexército de ia/i,
  /n8n/i,
];

test("MCP home section defines all 4 live products in EN and PT with verified links only", () => {
  assert.deepEqual(
    MCP_PRODUCTS.map((item) => item.slug),
    ["mepmail", "urlpivot", "elozi", "worktree-sweeper"],
  );

  for (const locale of ["en", "pt"] as const) {
    const copy = MCP_SECTION_COPY[locale];
    assert.ok(copy.heading.length > 10 && copy.heading.length <= 65, `${locale} heading length ${copy.heading.length}`);
    assert.ok(copy.subtitle.length > 30);
    assert.equal(copy.playbookHref, `/${locale}/guides/mcp-ready-product-architecture`);

    for (const product of MCP_PRODUCTS) {
      const catalogEntry = getProjectBySlug(product.slug);
      assert.ok(catalogEntry, `${product.slug} must exist in projects catalog`);
      assert.equal(catalogEntry.status, "live", `${product.slug} must be live`);
      assert.ok(product.summary[locale].trim().length >= 60, `${locale}/${product.slug} summary too short`);
      assert.ok(product.scopeBadge[locale].trim().length >= 8);
      assert.ok(product.externalLinks.length >= 1);

      for (const link of product.externalLinks) {
        assert.ok(
          VERIFIED_EXTERNAL_HREFS.has(link.href),
          `Unverified external href in MCP section: ${link.href}`,
        );
        assert.ok(link.label[locale].trim().length > 0);
      }
    }
  }

  const mepmail = MCP_PRODUCTS.find((p) => p.slug === "mepmail")!;
  assert.deepEqual(
    mepmail.externalLinks.map((l) => l.href),
    ["https://mepmail.dev", "https://docs.mepmail.dev"],
  );

  const serialized = JSON.stringify({ MCP_SECTION_COPY, MCP_PRODUCTS });
  for (const pattern of FORBIDDEN_PATTERNS) {
    assert.doesNotMatch(serialized, pattern, `Forbidden claim/URL matched: ${pattern}`);
  }
});

test("McpProducts is a pure SSR Server Component mounted between Showcase and ProjectUniverse", () => {
  const componentSource = read("src/components/sections/mcp-products.tsx");
  assert.doesNotMatch(
    componentSource,
    /^["']use client["']/m,
    "McpProducts must remain a pure static Server Component with zero client JS",
  );
  assert.match(componentSource, /id="mcp"/);
  assert.match(componentSource, /<article/);
  assert.match(componentSource, /<h3/);

  const homePage = read("src/app/[locale]/page.tsx");
  const showcaseAt = homePage.indexOf("<Showcase />");
  const mcpAt = homePage.indexOf("<McpProducts ");
  const universeAt = homePage.indexOf("<ProjectUniverse />");
  assert.ok(showcaseAt !== -1 && mcpAt !== -1 && universeAt !== -1);
  assert.ok(
    showcaseAt < mcpAt && mcpAt < universeAt,
    "McpProducts must render immediately after Showcase and before ProjectUniverse",
  );
});

test("MCP playbook case block cites Worktree Sweeper and links to #mcp in EN and PT", () => {
  for (const locale of ["en", "pt"] as const) {
    const guide = getGuide(locale, "mcp-ready-product-architecture");
    assert.ok(guide);
    assert.match(guide.case.title, /Worktree Sweeper/);
    assert.match(guide.case.paragraphs.join(" "), /Worktree Sweeper/);
    assert.equal(guide.case.link.href, `/${locale}#mcp`);
  }
});
