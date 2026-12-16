import assert from "node:assert/strict";
import { test } from "node:test";
import {
  getAllGuides,
  getGuide,
  GUIDE_PUBLISHED,
  GUIDE_SLUG,
  GUIDE_SLUGS,
} from "./guides";
import { BLUEPRINT_ARCHETYPES } from "./milestone-blueprint";

const forbiddenPatterns = [
  /\b3 weeks\b/i,
  /\b3 semanas\b/i,
  /\barmy of ai\b/i,
  /\bexército de ia/i,
];

test("all 8 guide slugs load cleanly in EN and PT with complete GEO/FAQ/Bench metadata", () => {
  assert.equal(GUIDE_SLUGS.length, 8);
  assert.equal(GUIDE_SLUG, "ai-agent-or-workflow-automation");
  assert.equal(GUIDE_PUBLISHED, "2026-10-01");

  for (const locale of ["en", "pt"] as const) {
    const all = getAllGuides(locale);
    assert.equal(all.length, 8);

    for (const slug of GUIDE_SLUGS) {
      const guide = getGuide(locale, slug);
      assert.ok(guide, `Missing guide ${locale}/${slug}`);
      assert.equal(guide.slug, slug);
      assert.ok(guide.category.trim().length > 2, `${locale}/${slug} needs category`);
      assert.ok(guide.readingTime.trim().length > 2, `${locale}/${slug} needs readingTime`);
      assert.match(guide.publishedAt, /^\d{4}-\d{2}-\d{2}$/, `${locale}/${slug} needs ISO publishedAt`);
      assert.ok(
        (BLUEPRINT_ARCHETYPES as readonly string[]).includes(guide.benchArchetype),
        `${locale}/${slug} has invalid benchArchetype: ${guide.benchArchetype}`,
      );
      assert.ok(
        guide.directAnswer.trim().length >= 30 && guide.directAnswer.trim().length <= 500,
        `${locale}/${slug} directAnswer length ${guide.directAnswer.length} out of range (30-500)`,
      );
      const renderedTitle = guide.metaTitle ?? `${guide.title} | JE4NDEV`;
      assert.ok(
        renderedTitle.length <= 65 && renderedTitle.endsWith("| JE4NDEV"),
        `${locale}/${slug} rendered title "${renderedTitle}" (${renderedTitle.length} chars) must be <= 65 and end with | JE4NDEV`,
      );
      assert.ok(guide.sections.length >= 3, `${locale}/${slug} needs at least 3 sections`);
      assert.ok(guide.comparison.rows.length >= 3, `${locale}/${slug} needs at least 3 comparison rows`);
      assert.ok(guide.faqs.length >= 3, `${locale}/${slug} needs at least 3 FAQs`);

      const sectionIds = new Set(guide.sections.map((section) => section.id));
      assert.ok(
        sectionIds.has(guide.comparison.afterSection),
        `${locale}/${slug} comparison.afterSection must match a section id`,
      );
      assert.ok(
        sectionIds.has(guide.case.afterSection),
        `${locale}/${slug} case.afterSection must match a section id`,
      );

      assert.ok(
        guide.case.link.href.startsWith(`/${locale}/`) || guide.case.link.href.startsWith(`/${locale}#`),
        `${locale}/${slug} case link must use locale prefix /${locale}/ or /${locale}#`,
      );
      for (const ctaLink of guide.cta.links) {
        assert.ok(
          ctaLink.href.startsWith(`/${locale}/`),
          `${locale}/${slug} cta link ${ctaLink.href} must use locale prefix /${locale}/`,
        );
      }

      const serialized = JSON.stringify(guide);
      for (const pattern of forbiddenPatterns) {
        assert.doesNotMatch(
          serialized,
          pattern,
          `Forbidden claim ${pattern} found in ${locale}/${slug}`,
        );
      }
    }
  }

  assert.equal(getGuide("en", "non-existent-slug"), undefined);
  assert.equal(getGuide("es", GUIDE_SLUG), undefined);
});
