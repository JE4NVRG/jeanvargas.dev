import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { test } from "node:test";
import { localizedPath } from "./localized-path";

const root = fileURLToPath(new URL("../../", import.meta.url));

test("language toggle keeps the visitor's section anchor and query", () => {
  // The provider composes the next URL from the localized path plus the live
  // location; a switch from /pt#contact must not reset the visitor to the hero.
  const source = readFileSync(join(root, "src/i18n/provider.tsx"), "utf8");
  assert.match(source, /window\.location\.hash/, "toggle must read the current hash");
  assert.match(source, /window\.location\.search/, "toggle must read the current query");
  assert.match(
    source,
    /router\.push\(`\$\{target\}\$\{search\}\$\{hash\}`\)/,
    "toggle must push target + search + hash",
  );
});

test("the section ids shared by both locales still exist", () => {
  const hero = readFileSync(join(root, "src/components/sections/hero.tsx"), "utf8");
  const navbar = readFileSync(join(root, "src/components/layout/navbar.tsx"), "utf8");
  for (const anchor of ["#work", "#services", "#about", "#contact"]) {
    assert.ok(
      navbar.includes(`href: "${anchor}"`) || hero.includes(`"${anchor}"`),
      `nav anchor ${anchor} must stay declared`,
    );
  }
});

test("localizedPath keeps producing a locale-prefixed path for the toggle", () => {
  assert.equal(localizedPath("/pt", "en"), "/en");
  assert.equal(localizedPath("/pt/services/desenvolvimento-saas", "en",
    "https://je4ndev.com/en/services/saas-development"), "/en/services/saas-development");
});
