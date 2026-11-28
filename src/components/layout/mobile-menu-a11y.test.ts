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

test("hero footer reserves space for the fixed chat launcher on mobile", () => {
  const mobileBlock = heroCss.slice(heroCss.indexOf("@media (max-width:1023px)"));
  const end = mobileBlock.indexOf("@media (max-width:479px)");
  const block = mobileBlock.slice(0, end === -1 ? undefined : end);
  const paddingRule = block.match(/\.footer \{[^}]*padding-bottom:\s*max\((\d+)px,\s*calc\((\d+)px \+ (\d+)px \+ (\d+)px\)\)/);
  assert.ok(paddingRule, "mobile footer must declare a launcher-aware padding-bottom");
  const [, fallback, launcher, inset] = paddingRule!;
  assert.ok(Number(launcher) >= 48, "reserved height must cover a 48px launcher");
  assert.ok(Number(inset) > 0, "reserved height must include the launcher inset");
  assert.ok(Number(fallback) >= 80, "the fallback must not shrink below the previous 80px");
});
