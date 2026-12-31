import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import sitemap from "@/app/sitemap";
import {
  DEMO_WEBSITE_MODELS,
  DEMO_WEBSITE_MODEL_SLUGS,
  isDemoWebsiteModel,
} from "./demo-website-models";
import { FLAGSHIP_SLUGS } from "./flagships";
import { LLMS_FULL_TXT, LLMS_TXT } from "./llms";
import { getProjectSeoDescription } from "./project-seo";
import { projects } from "./projects";

test("all 5 demo website models exist in projects with demo/public-demo schema and fictitious-brand disclosure", () => {
  assert.equal(DEMO_WEBSITE_MODELS.length, 5);
  assert.deepEqual(
    DEMO_WEBSITE_MODEL_SLUGS,
    [
      "modelo-de-site-para-imobiliaria",
      "modelo-de-site-para-clinica-odontologica",
      "modelo-de-site-para-pizzaria",
      "modelo-de-site-para-reformas",
      "modelo-de-site-para-mecanica",
    ],
  );

  for (const model of DEMO_WEBSITE_MODELS) {
    const project = projects.find((entry) => entry.slug === model.slug);
    assert.ok(project, `missing project ${model.slug}`);
    assert.equal(project.status, "demo", `${model.slug} must use status="demo"`);
    assert.equal(project.proofLevel, "public-demo", `${model.slug} must use proofLevel="public-demo"`);
    assert.equal(project.featured, false, `${model.slug} must not be a flagship`);
    assert.equal(project.links.live, model.liveUrl, `${model.slug} live URL mismatch`);
    assert.equal(model.adminUrl, `${model.liveUrl}/admin`, `${model.slug} admin URL must be /admin`);
    assert.equal(project.image, model.image);
    assert.equal(existsSync(`public${model.image}`), true, `missing cover ${model.image}`);
    assert.equal(project.assetReview.status, "approved");

    for (const locale of ["pt", "en"] as const) {
      const text = `${project.shortDescription[locale]} ${project.longDescription[locale]} ${project.deliveryRecord?.limitations[locale] ?? ""}`;
      assert.match(
        text,
        locale === "pt" ? /marca fict[íi]cia/i : /fictitious brand/i,
        `${model.slug}/${locale} must disclose fictitious brand`,
      );
      assert.match(
        text,
        locale === "pt" ? /não é (?:um )?(?:cliente|trabalho de cliente)|não representa/i : /not a real|not real client/i,
        `${model.slug}/${locale} must clarify it is not a real client`,
      );
      assert.match(
        text,
        /Entrar como demonstração/,
        `${model.slug}/${locale} must document the /admin demo login button`,
      );
      const seo = getProjectSeoDescription(model.slug, locale);
      assert.ok(seo.length >= 150 && seo.length <= 160, `${model.slug}/${locale} SEO length ${seo.length}`);
    }
  }
});

test("demo website models are never mixed with JE4NDEV's own live products on the home page", () => {
  for (const slug of FLAGSHIP_SLUGS) {
    assert.equal(isDemoWebsiteModel(slug), false, `flagship ${slug} must not be a demo website model`);
  }

  const universeSrc = readFileSync("src/components/sections/project-universe.tsx", "utf8");
  assert.match(universeSrc, /!isDemoWebsiteModel\(project\.slug\)/, "ProjectUniverse must exclude demo website models from home");

  const partnersSrc = readFileSync("src/components/sections/partners.tsx", "utf8");
  const mcpSrc = readFileSync("src/data/mcp-products.ts", "utf8");
  for (const model of DEMO_WEBSITE_MODELS) {
    assert.equal(partnersSrc.includes(model.liveUrl), false, `Partners must not list ${model.liveUrl}`);
    assert.equal(mcpSrc.includes(model.liveUrl), false, `MCP products must not list ${model.liveUrl}`);
  }
});

test("demo website models are wired into websites service page, /projects hub, sitemap and llms files", () => {
  const servicePageSrc = readFileSync("src/app/[locale]/services/[slug]/page.tsx", "utf8");
  assert.match(servicePageSrc, /WebsiteDemoModels/, "services page must mount WebsiteDemoModels");
  assert.match(servicePageSrc, /offer\.id === "websites"/, "WebsiteDemoModels must render on websites offer");

  const projectsHubSrc = readFileSync("src/app/[locale]/projects/page.tsx", "utf8");
  assert.match(projectsHubSrc, /WebsiteDemoModels/, "/[locale]/projects must list the demo models");
  assert.match(projectsHubSrc, /!isDemoWebsiteModel\(project\.slug\)/, "/[locale]/projects must separate demo models from own products");

  const sitemapUrls = new Set(sitemap().map((entry) => entry.url));
  assert.ok(sitemapUrls.has("https://je4ndev.com/pt/projects"));
  assert.ok(sitemapUrls.has("https://je4ndev.com/en/projects"));

  for (const model of DEMO_WEBSITE_MODELS) {
    assert.ok(sitemapUrls.has(`https://je4ndev.com/pt/projects/${model.slug}`), `sitemap missing PT ${model.slug}`);
    assert.ok(sitemapUrls.has(`https://je4ndev.com/en/projects/${model.slug}`), `sitemap missing EN ${model.slug}`);
    for (const [label, doc] of [
      ["LLMS_TXT", LLMS_TXT],
      ["LLMS_FULL_TXT", LLMS_FULL_TXT],
    ] as const) {
      assert.ok(doc.includes(model.liveUrl), `${label} missing ${model.liveUrl}`);
      assert.ok(doc.includes(model.adminUrl), `${label} missing ${model.adminUrl}`);
      assert.ok(doc.includes(model.slug), `${label} missing ${model.slug}`);
    }
  }
});
