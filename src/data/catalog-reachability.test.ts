import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { test } from "node:test";
import { FLAGSHIP_SLUGS } from "./flagships";
import { projects } from "./projects";

const root = fileURLToPath(new URL("../../", import.meta.url));

/**
 * The catalogue existed but wasn't mounted: /pt/projects returns 404 and the
 * home only rendered Showcase, which is limited to the four flagship slugs.
 * Live products such as Elozi and FamilyPoints were therefore unreachable for
 * anyone browsing the site, only by direct URL.
 */
test("the home page mounts the full project catalogue, not just the flagships", () => {
  const page = readFileSync(join(root, "src/app/[locale]/page.tsx"), "utf8");
  assert.match(page, /import \{ ProjectUniverse \}/, "the catalogue section must be imported");
  assert.match(page, /<ProjectUniverse \/>/, "the catalogue section must be rendered");
  const showcaseAt = page.indexOf("<Showcase />");
  const universeAt = page.indexOf("<ProjectUniverse />");
  assert.ok(showcaseAt !== -1 && universeAt !== -1);
  assert.ok(universeAt > showcaseAt, "the catalogue follows the flagship showcase");
});

test("the catalogue exposes every non-flagship project, including recent live ones", () => {
  const universe = readFileSync(join(root, "src/components/sections/project-universe.tsx"), "utf8");
  // Flagships are hidden there because Showcase already presents them; every
  // other entry must remain reachable.
  assert.match(universe, /HIDDEN_IN_ARCHIVE = new Set<string>\(FLAGSHIP_SLUGS\)/);
  const flagships = new Set<string>(FLAGSHIP_SLUGS);
  const catalogued = projects.filter(project => !flagships.has(project.slug));
  assert.ok(catalogued.length >= 10, `expected a dense archive, got ${catalogued.length}`);
  for (const slug of ["elozi", "familypoints", "mepchat", "openclaw-gateway"]) {
    assert.ok(catalogued.some(project => project.slug === slug),
      `${slug} must be reachable through the catalogue section`);
  }
});

test("the catalogue label counts the catalogue instead of a frozen number", () => {
  const universe = readFileSync(join(root, "src/components/sections/project-universe.tsx"), "utf8");
  assert.match(universe, /const cataloguedCount = projects\.filter/, "count must derive from the catalogue");
  assert.match(universe, /label\.replace\("\{count\}"/, "the label must interpolate the count");
  for (const locale of ["pt", "en"] as const) {
    const translations = readFileSync(join(root, `src/i18n/translations/${locale}.ts`), "utf8");
    assert.match(translations, /Arquivo de projetos · \{count\}|Project archive · \{count\}/,
      `${locale} label must use the {count} placeholder`);
  }
});
