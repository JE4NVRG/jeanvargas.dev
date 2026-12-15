import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

const root = fileURLToPath(new URL("../../", import.meta.url));
const read = (rel: string) => readFileSync(join(root, rel), "utf8");

test("hero lets next/image generate the responsive preload instead of preloading the full raw WebP", () => {
  const hero = read("src/components/sections/hero.tsx");
  assert.doesNotMatch(
    hero,
    /<link[^>]*rel=["']preload["'][^>]*as=["']image["']/i,
    "hero must not emit a manual raw <link rel=preload as=image> that bypasses next/image sizing",
  );
  assert.match(hero, /sizes="\(min-width: 1024px\) 680px, calc\(100vw - 48px\)"/);
  assert.match(hero, /priority=\{active\.id === "niche-saas"\}/);
  assert.match(hero, /fetchPriority=\{active\.id === "niche-saas" \? "high" : undefined\}/);
});

test("below-the-fold showcase does not steal LCP preload priority from the hero", () => {
  const showcase = read("src/components/sections/showcase.tsx");
  assert.doesNotMatch(
    showcase,
    /priority=\{index === 1\}/,
    "below-the-fold showcase images must not preload with priority on initial home load",
  );
});

test("initial home bundle excludes framer-motion and static gsap imports", () => {
  for (const rel of [
    "src/components/layout/navbar.tsx",
    "src/components/sections/faq.tsx",
    "src/components/ui/section-reveal.tsx",
  ]) {
    assert.doesNotMatch(
      read(rel),
      /from ["']framer-motion["']/,
      `${rel} must not statically import framer-motion into the initial bundle`,
    );
  }

  for (const rel of [
    "src/components/sections/showcase.tsx",
    "src/components/sections/project-universe.tsx",
    "src/components/sections/process.tsx",
  ]) {
    assert.doesNotMatch(
      read(rel),
      /import\s+\{[^}]*gsap[^}]*\}\s+from\s+["']@\/lib\/gsap["']/,
      `${rel} must lazily load GSAP below the fold via @/lib/lazy-gsap`,
    );
  }
});
