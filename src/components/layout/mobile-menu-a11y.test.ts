import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

const root = fileURLToPath(new URL("../../../", import.meta.url));
const navbar = readFileSync(join(root, "src/components/layout/navbar.tsx"), "utf8");
const heroCss = readFileSync(join(root, "src/components/sections/brand-hero.module.css"), "utf8");

test("mobile menu is a modal dialog with an accessible name", () => {
  const panel = navbar.slice(navbar.indexOf('id="mobile-navigation"'));
  assert.match(panel, /role="dialog"/, "panel must expose the dialog role");
  assert.match(panel, /aria-modal="true"/, "panel must be announced as modal");
  assert.match(panel, /aria-label=\{t\.nav\.menuLabel\}/, "panel must carry a localized name");
});

test("mobile menu handles Escape, traps Tab and returns focus to the trigger", () => {
  assert.match(navbar, /event\.key === "Escape"/, "Escape must be handled");
  assert.match(
    navbar,
    /triggerRef\.current\?\.focus\(\{ preventScroll: true \}\)/,
    "focus must return to the trigger on Escape",
  );
  assert.match(navbar, /event\.key !== "Tab"/, "Tab must be trapped inside the panel");
  assert.match(navbar, /ref=\{triggerRef\}/, "the trigger must be ref-addressable");
  assert.match(navbar, /ref=\{panelRef\}/, "the panel must be ref-addressable");
});

test("background content leaves the tab order while the menu is open", () => {
  assert.match(navbar, /querySelector\("main"\)/, "main must be inerted");
  assert.match(navbar, /querySelector\("footer"\)/, "footer must be inerted");
  assert.match(navbar, /setAttribute\("inert", ""\)/, "inert must be applied while open");
  assert.match(
    navbar,
    /if \(prevMainInert === null\) main\?\.removeAttribute\("inert"\)/,
    "inert must be restored to its previous value on close",
  );
});

test("hero footer lifts the scroll cue above the fixed chat launcher on mobile", () => {
  const mobileBlock = heroCss.slice(heroCss.indexOf("@media (max-width:1023px)"));
  const end = mobileBlock.indexOf("@media (max-width:479px)");
  const block = mobileBlock.slice(0, end === -1 ? undefined : end);
  // The launcher is a fixed full-width bar anchored to the bottom edge, so
  // padding on the flex row cannot clear it. The cue itself must be lifted.
  const lift = block.match(/\.footer > a:last-child \{[^}]*transform:\s*translateY\(-(\d+)px\)/);
  assert.ok(lift, "mobile footer must lift the cue above the launcher bar");
  const px = Number(lift![1]);
  assert.ok(px >= 36, `cue lift ${px}px must clear the 31px measured overlap with margin`);
});
