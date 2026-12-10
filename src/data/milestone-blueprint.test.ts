import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { test } from "node:test";
import {
  BLUEPRINT_ARCHETYPES,
  BLUEPRINT_CONSTRAINTS,
  buildBlueprintBrief,
  buildBlueprintMarkdown,
  buildBlueprintPath,
  buildMilestoneBlueprint,
  decodeBlueprintQuery,
  encodeBlueprintQuery,
  getArchetypeOptions,
  getConstraintOptions,
  type BlueprintConstraintId,
} from "./milestone-blueprint";

const root = fileURLToPath(new URL("../../", import.meta.url));
const forbiddenPatterns = [
  /\bn8n\b/i,
  /\b3 weeks\b/i,
  /\b3 semanas\b/i,
  /\barmy of ai\b/i,
  /\bexército de ia/i,
  /\b247\+\b/i,
];

test("every archetype and constraint builds complete EN and PT blueprints without forbidden hype", () => {
  const constraintSets: BlueprintConstraintId[][] = [
    [],
    ["roles-rls"],
    ["integrations", "sensitive-data"],
    [...BLUEPRINT_CONSTRAINTS],
  ];

  for (const locale of ["en", "pt"] as const) {
    assert.equal(getArchetypeOptions(locale).length, 4);
    assert.equal(getConstraintOptions(locale).length, 3);

    for (const archetype of BLUEPRINT_ARCHETYPES) {
      for (const constraints of constraintSets) {
        const bp = buildMilestoneBlueprint(archetype, constraints, locale);
        assert.equal(bp.archetype, archetype);
        assert.deepEqual(bp.constraints, constraints);
        assert.ok(bp.headline.length > 20);
        assert.ok(bp.summary.length > 40);
        assert.equal(bp.paperPillars.length, 3);
        assert.ok(bp.inScope.length >= 4 + constraints.length);
        assert.ok(bp.outOfScope.length >= 3);
        assert.equal(bp.technicalQuestions.length, 5);
        assert.equal(bp.diagram.nodes.length, 6);
        assert.equal(bp.diagram.edges.length, 5);
        assert.ok(bp.analogousProof.liveUrl.startsWith("https://"));

        const diskAsset = join(root, "public", bp.analogousProof.imageSrc.replace(/^\//, ""));
        assert.ok(existsSync(diskAsset), `Missing audited asset: ${bp.analogousProof.imageSrc}`);

        const brief = buildBlueprintBrief(bp);
        assert.ok(brief.length > 80 && brief.length <= 1400);
        assert.ok(brief.includes(bp.canonicalPath));

        const markdown = buildBlueprintMarkdown(bp);
        assert.ok(markdown.includes(bp.analogousProof.liveUrl));

        const serialized = JSON.stringify({ bp, brief, markdown });
        for (const pattern of forbiddenPatterns) {
          assert.doesNotMatch(
            serialized,
            pattern,
            `Forbidden claim ${pattern} found in ${locale}/${archetype}`,
          );
        }
      }
    }
  }
});

test("encodeBlueprintQuery and decodeBlueprintQuery round-trip cleanly and sanitize invalid input", () => {
  const encoded = encodeBlueprintQuery("code-first-ai", ["sensitive-data", "roles-rls"]);
  assert.equal(encoded, "a=code-first-ai&c=roles-rls%2Csensitive-data");

  const decodedFromString = decodeBlueprintQuery(encoded);
  assert.deepEqual(decodedFromString, {
    archetype: "code-first-ai",
    constraints: ["roles-rls", "sensitive-data"],
  });

  const decodedFromRecord = decodeBlueprintQuery({
    a: "spreadsheet-system",
    c: ["integrations,roles-rls,unknown,integrations"],
  });
  assert.deepEqual(decodedFromRecord, {
    archetype: "spreadsheet-system",
    constraints: ["roles-rls", "integrations"],
  });

  const fallback = decodeBlueprintQuery({ a: "invalid-archetype", c: "bogus" });
  assert.deepEqual(fallback, {
    archetype: "niche-saas",
    constraints: [],
  });

  assert.equal(
    buildBlueprintPath("en", "high-clarity-web", []),
    "/en/blueprint?a=high-clarity-web",
  );
});
