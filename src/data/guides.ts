import workflowEn from "./guides/workflow-automation.en.json";
import workflowPt from "./guides/workflow-automation.pt.json";
import spreadsheetEn from "./guides/spreadsheet-to-system.en.json";
import spreadsheetPt from "./guides/spreadsheet-to-system.pt.json";
import nicheSaasEn from "./guides/niche-expertise-to-saas.en.json";
import nicheSaasPt from "./guides/niche-expertise-to-saas.pt.json";
import codeFirstEn from "./guides/code-first-vs-nocode.en.json";
import codeFirstPt from "./guides/code-first-vs-nocode.pt.json";
import mcpReadyEn from "./guides/mcp-ready-product.en.json";
import mcpReadyPt from "./guides/mcp-ready-product.pt.json";
import aiAgentCostEn from "./guides/custom-ai-agent-cost.en.json";
import aiAgentCostPt from "./guides/custom-ai-agent-cost.pt.json";
import privateVsChatgptEn from "./guides/private-ai-agent-vs-chatgpt.en.json";
import privateVsChatgptPt from "./guides/private-ai-agent-vs-chatgpt.pt.json";
import publishAndroidEn from "./guides/publish-android-google-play.en.json";
import publishAndroidPt from "./guides/publish-android-google-play.pt.json";

export const GUIDE_SLUG = "ai-agent-or-workflow-automation";
export const GUIDE_PUBLISHED = "2026-10-01";

export const GUIDE_SLUGS = [
  "ai-agent-or-workflow-automation",
  "replace-spreadsheets-with-custom-system",
  "turn-niche-expertise-into-saas-mvp",
  "code-first-automation-vs-n8n-zapier",
  "mcp-ready-product-architecture",
  "custom-ai-agent-cost-and-architecture",
  "private-ai-agent-vs-chatgpt-saas",
  "publish-android-app-google-play",
] as const;

export type GuideSlug = (typeof GUIDE_SLUGS)[number];
export type GuideLocale = "en" | "pt";
export type GuideBenchArchetype =
  | "niche-saas"
  | "spreadsheet-system"
  | "code-first-ai"
  | "high-clarity-web";

export interface GuideLink {
  label: string;
  href: string;
}

export interface GuideSection {
  id: string;
  title: string;
  paragraphs: string[];
  bullets: string[];
  links: GuideLink[];
}

export interface GuideComparison {
  title: string;
  afterSection: string;
  columns: string[];
  rows: string[][];
  note: string;
}

export interface GuideCase {
  title: string;
  afterSection: string;
  label: string;
  paragraphs: string[];
  limitations: string[];
  note: string;
  link: GuideLink;
}

export interface GuideFaq {
  question: string;
  answer: string;
}

export interface GuideCta {
  title: string;
  text: string;
  label: string;
  email?: string;
  subject: string;
  body: string;
  note: string;
  links: GuideLink[];
}

export interface GuideDocument {
  category: string;
  readingTime: string;
  publishedAt: string;
  benchArchetype: GuideBenchArchetype;
  directAnswer: string;
  metaTitle?: string;
  title: string;
  description: string;
  lead: string;
  sections: GuideSection[];
  comparison: GuideComparison;
  case: GuideCase;
  faqs: GuideFaq[];
  cta: GuideCta;
}

export interface GuideEntry extends GuideDocument {
  slug: GuideSlug;
}

const GUIDE_CATALOG: Record<GuideSlug, Record<GuideLocale, GuideDocument>> = {
  "ai-agent-or-workflow-automation": {
    en: workflowEn as GuideDocument,
    pt: workflowPt as GuideDocument,
  },
  "replace-spreadsheets-with-custom-system": {
    en: spreadsheetEn as GuideDocument,
    pt: spreadsheetPt as GuideDocument,
  },
  "turn-niche-expertise-into-saas-mvp": {
    en: nicheSaasEn as GuideDocument,
    pt: nicheSaasPt as GuideDocument,
  },
  "code-first-automation-vs-n8n-zapier": {
    en: codeFirstEn as GuideDocument,
    pt: codeFirstPt as GuideDocument,
  },
  "mcp-ready-product-architecture": {
    en: mcpReadyEn as GuideDocument,
    pt: mcpReadyPt as GuideDocument,
  },
  "custom-ai-agent-cost-and-architecture": {
    en: aiAgentCostEn as GuideDocument,
    pt: aiAgentCostPt as GuideDocument,
  },
  "private-ai-agent-vs-chatgpt-saas": {
    en: privateVsChatgptEn as GuideDocument,
    pt: privateVsChatgptPt as GuideDocument,
  },
  "publish-android-app-google-play": {
    en: publishAndroidEn as GuideDocument,
    pt: publishAndroidPt as GuideDocument,
  },
};

export const guides: Record<GuideLocale, GuideDocument> = {
  en: GUIDE_CATALOG[GUIDE_SLUG].en,
  pt: GUIDE_CATALOG[GUIDE_SLUG].pt,
};

export function isGuideSlug(value: string): value is GuideSlug {
  return (GUIDE_SLUGS as readonly string[]).includes(value);
}

export function getAllGuides(locale: GuideLocale): GuideEntry[] {
  return GUIDE_SLUGS.map((slug) => ({
    slug,
    ...GUIDE_CATALOG[slug][locale],
  }));
}

export function getGuide(locale: string, slug: string = GUIDE_SLUG): GuideEntry | undefined {
  if (locale !== "en" && locale !== "pt") return undefined;
  if (!isGuideSlug(slug)) return undefined;
  return {
    slug,
    ...GUIDE_CATALOG[slug][locale],
  };
}
