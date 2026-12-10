import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { generateMetadata } from "@/app/[locale]/projects/[slug]/page";
import { projects } from "@/data/projects";

test("project route uses dedicated SEO descriptions, not short card copy", () => {
  const source = readFileSync(new URL("../app/[locale]/projects/[slug]/page.tsx", import.meta.url), "utf8");
  assert.match(source, /const description = getProjectSeoDescription\(project\.slug, locale\)/);
  assert.doesNotMatch(source, /const description = project\.description\[locale\]/);
  assert.match(source, /description: getProjectSeoDescription\(project\.slug, locale\)/);
});

test("every project generates a descriptive SEO title (35–70 chars) containing project name and JE4NDEV in EN and PT", async () => {
  assert.ok(projects.length >= 18, `expected at least 18 projects, got ${projects.length}`);
  for (const locale of ["en", "pt"] as const) {
    for (const project of projects) {
      const metadata = await generateMetadata({
        params: Promise.resolve({ slug: project.slug, locale }),
      });
      const title = typeof metadata.title === "string" ? metadata.title : "";
      assert.ok(
        title.length >= 35 && title.length <= 70,
        `${locale}/${project.slug} title "${title}" length ${title.length} outside 35–70`,
      );
      assert.ok(
        title.includes(project.title),
        `${locale}/${project.slug} title "${title}" must include "${project.title}"`,
      );
      assert.ok(
        title.includes("JE4NDEV"),
        `${locale}/${project.slug} title "${title}" must include "JE4NDEV"`,
      );
    }
  }
});
