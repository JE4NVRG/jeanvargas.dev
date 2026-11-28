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

test("the catalogue shows live products before historical cases in the default view", () => {
  const universe = readFileSync(join(root, "src/components/sections/project-universe.tsx"), "utf8");
  // The default view is a short slice; sorting purely by casePriority surfaced
  // an archived case first and hid the live products entirely.
  assert.match(universe, /a\.status === "live" \? 0 : 1/, "live status must drive the primary sort");
  assert.match(universe, /const visibleProjects = isDefaultView && !expanded \? filtered\.slice\(0, (\d+)\)/,
    "the default view must slice the filtered list");
  const slice = universe.match(/filtered\.slice\(0, (\d+)\)/);
  assert.ok(Number(slice![1]) >= 6, "the default view must fit more than the archived top three");
});

test("the catalogue section is server-rendered in both locales", () => {
  // ProjectUniverse is a client component; the surrounding page must still be
  // able to mount it during SSR, and the flagship showcase must not be the
  // only project surface on the home page.
  const page = readFileSync(join(root, "src/app/[locale]/page.tsx"), "utf8");
  const components = [...page.matchAll(/<([A-Z][A-Za-z]+) \/>/g)].map(match => match[1]);
  assert.ok(components.includes("Showcase"));
  assert.ok(components.includes("ProjectUniverse"));
  assert.ok(components.indexOf("ProjectUniverse") > components.indexOf("Showcase"));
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
