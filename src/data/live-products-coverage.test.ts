import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { getProjectSeoDescription } from "./project-seo";
import { projects } from "./projects";

/**
 * These products are live and public but were absent from the catalogue while
 * a stale 2024 MepChat entry stayed in it. Keep both facts pinned so the
 * catalogue cannot silently drift back to only older work.
 */
const liveProducts = [
  { slug: "elozi", live: "https://elozi.je4ndev.com", image: "/projects/captures/elozi-home-latest.png", proofLevel: "public-demo" },
  { slug: "familypoints", live: "https://familypoints.je4ndev.com", image: "/projects/captures/familypoints-home-latest.png", proofLevel: "public-demo" },
  { slug: "movero", live: "https://movero.je4ndev.com", image: "/projects/captures/movero-home-latest.png", proofLevel: "public-live" },
  { slug: "worktree-sweeper", live: "https://sweeper.je4ndev.com", image: "/projects/captures/worktree-sweeper-home-latest.png", proofLevel: "public-live" },
  { slug: "arremata-radar", live: "https://arremataradar.com", image: "/projects/captures/arremata-radar-home-latest.png", proofLevel: "public-live" },
] as const;

test("recent live products are present in the catalogue", () => {
  for (const expected of liveProducts) {
    const project = projects.find(item => item.slug === expected.slug);
    assert.ok(project, `${expected.slug} must be in the catalogue`);
    assert.equal(project.status, "live", `${expected.slug} is a live product`);
    assert.equal(project.links.live, expected.live, `${expected.slug} points at its public product`);
    assert.equal(project.proofLevel, expected.proofLevel, `${expected.slug} has public proof`);
  }
});

test("recent live products ship a reviewed screenshot that exists on disk", () => {
  for (const expected of liveProducts) {
    const project = projects.find(item => item.slug === expected.slug);
    assert.ok(project);
    assert.equal(project.image, expected.image);
    assert.equal(project.assetReview.status, "approved", `${expected.slug} asset must be approved`);
    assert.equal(project.assetReview.sourceUrl, expected.live, `${expected.slug} asset provenance`);
    assert.equal(existsSync(`public${expected.image}`), true, `${expected.slug} capture must exist`);
  }
});

test("recent live products carry the full editorial contract", () => {
  for (const expected of liveProducts) {
    const project = projects.find(item => item.slug === expected.slug);
    assert.ok(project);
    for (const locale of ["pt", "en"] as const) {
      assert.ok(project.description[locale].trim().length > 0);
      assert.ok(project.shortDescription[locale].trim().length > 0);
      assert.ok(project.longDescription[locale].trim().length > 0);
      const seo = getProjectSeoDescription(project.slug, locale);
      assert.ok(seo.length >= 150 && seo.length <= 160, `${expected.slug}/${locale} SEO length ${seo.length}`);
    }
    assert.ok(project.deliveryRecord, `${expected.slug} must state responsibility and limitations`);
  }
});

test("MepChat stays an honest archived prototype that names its live successor", () => {
  const mepchat = projects.find(item => item.slug === "mepchat");
  assert.ok(mepchat, "the historical prototype remains a case");
  assert.equal(mepchat.status, "mvp");
  assert.equal(mepchat.links.live, undefined, "the dead MepChat deployment is not advertised as live");
  const elozi = projects.find(item => item.slug === "elozi");
  assert.ok(elozi);
  for (const locale of ["pt", "en"] as const) {
    assert.match(mepchat.assetReview.note[locale], /Elozi/,
      `MepChat/${locale} must point at its live successor`);
  }
});

test("every catalogue entry keeps a unique case priority", () => {
  const seen = new Map<number, string>();
  for (const project of projects) {
    assert.equal(seen.has(project.casePriority), false,
      `${project.slug} reuses casePriority ${project.casePriority} from ${seen.get(project.casePriority)}`);
    seen.set(project.casePriority, project.slug);
  }
});
