import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { generateMetadata as generateGuidesHubMetadata } from "@/app/[locale]/guides/page";
import { generateMetadata as generateProjectsHubMetadata } from "@/app/[locale]/projects/page";
import { generateMetadata as generateProjectMetadata } from "@/app/[locale]/projects/[slug]/page";
import { buildContactMetadata } from "@/components/contact/contact-page";
import { getGuide, GUIDE_SLUGS } from "@/data/guides";
import { getProjectBySlug, projects } from "@/data/projects";
import { serviceOffers } from "@/data/services";

test("contact pages emit og:image and twitter:image in both locales", () => {
  for (const locale of ["pt", "en"] as const) {
    const meta = buildContactMetadata(locale);
    const ogImages = meta.openGraph?.images;
    assert.ok(Array.isArray(ogImages) && ogImages.length > 0, `${locale} contact missing openGraph.images`);
    const first = ogImages[0] as { url?: string };
    assert.equal(first.url, "https://je4ndev.com/og-image.png");
    const twImages = meta.twitter?.images;
    assert.ok(Array.isArray(twImages) && twImages.includes("https://je4ndev.com/og-image.png"));
  }
});

test("all 86 public indexable titles stay at or under 60 characters", async () => {
  const checked: Array<{ route: string; title: string }> = [];
  const layoutSource = readFileSync("src/app/[locale]/layout.tsx", "utf8");
  const homeMatch = layoutSource.match(
    /const title = isEn\s*\?\s*"([^"]+)"\s*:\s*"([^"]+)"/,
  );
  assert.ok(homeMatch, "home EN/PT titles must be declared in src/app/[locale]/layout.tsx");
  const homeTitles = { en: homeMatch[1], pt: homeMatch[2] } as const;

  for (const locale of ["pt", "en"] as const) {
    checked.push({ route: `/${locale}`, title: homeTitles[locale] });

    const projectsHub = await generateProjectsHubMetadata({ params: Promise.resolve({ locale }) });
    checked.push({ route: `/${locale}/projects`, title: String(projectsHub.title ?? "") });

    const guidesHub = await generateGuidesHubMetadata({ params: Promise.resolve({ locale }) });
    checked.push({ route: `/${locale}/guides`, title: String(guidesHub.title ?? "") });

    const contact = buildContactMetadata(locale);
    checked.push({ route: locale === "pt" ? "/pt/contato" : "/en/contact", title: String(contact.title ?? "") });

    for (const offer of serviceOffers) {
      checked.push({
        route: `/${locale}/services/${offer.slugs[locale]}`,
        title: offer.metaTitle[locale],
      });
    }

    for (const project of projects) {
      const meta = await generateProjectMetadata({
        params: Promise.resolve({ locale, slug: project.slug }),
      });
      checked.push({
        route: `/${locale}/projects/${project.slug}`,
        title: String(meta.title ?? ""),
      });
    }

    for (const slug of GUIDE_SLUGS) {
      const guide = getGuide(locale, slug);
      assert.ok(guide);
      checked.push({
        route: `/${locale}/guides/${slug}`,
        title: guide.metaTitle ?? `${guide.title} | JE4NDEV`,
      });
    }
  }

  assert.equal(checked.length, 86, `expected 86 sitemap routes, got ${checked.length}`);
  const tooLong = checked.filter((entry) => entry.title.length > 60);
  assert.deepEqual(
    tooLong,
    [],
    `titles exceeding 60 chars: ${tooLong.map((e) => `${e.route} (${e.title.length}): ${e.title}`).join("; ")}`,
  );
});

test("language switcher in Navbar is a real <a href> link with hrefLang, not a bare button", () => {
  const navbar = readFileSync("src/components/layout/navbar.tsx", "utf8");
  assert.match(navbar, /<a\s+href=\{resolvedAlternatePath\}\s+hrefLang=\{nextHrefLang\}/);
  assert.doesNotMatch(navbar, /<button[^>]*onClick=\{toggleLocale\}/);
});

test("PT demo website model case pages render localized Portuguese category eyebrow", () => {
  const caseStudy = readFileSync("src/components/projects/case-study.tsx", "utf8");
  assert.match(caseStudy, /demoModel && locale === "pt"\s*\?\s*"Modelo de site · Demonstração"/);
});

test("home project archive clearly frames its initial selection and links to the full 20-project hub", () => {
  const universe = readFileSync("src/components/sections/project-universe.tsx", "utf8");
  assert.match(universe, /href=\{`\/\$\{locale\}\/projects#produtos-e-cases`\}/);
  assert.match(universe, /totalCatalogCount/);
});

test("formerly thin historical/internal cases include full bilingual deliveryRecord substance", () => {
  for (const slug of ["mepchat", "hypefc", "alchemix-auditor", "ethena-scanner", "bounty-hunter-mvp"]) {
    const project = getProjectBySlug(slug);
    assert.ok(project, `missing ${slug}`);
    assert.ok(project.deliveryRecord, `${slug} must define deliveryRecord`);
    for (const locale of ["pt", "en"] as const) {
      assert.ok(project.longDescription[locale].length >= 250, `${slug}/${locale} longDescription too thin`);
      assert.ok(project.deliveryRecord.responsibility[locale].length >= 60);
      assert.ok(project.deliveryRecord.architecture[locale].length >= 80);
      assert.ok(project.deliveryRecord.currentState[locale].length >= 60);
      assert.ok(project.deliveryRecord.limitations[locale].length >= 80);
    }
  }
});
