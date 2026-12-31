import { projects, getProjectBySlug } from "@/data/projects";
import { isDemoWebsiteModel } from "@/data/demo-website-models";
import { getProjectSeoDescription } from "@/data/project-seo";
import { CaseStudy } from "@/components/projects/case-study";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import type { Locale } from "@/i18n";
import type { Project } from "@/types/project";

interface Props {
  params: Promise<{ slug: string; locale: Locale }>;
}

const SITE_URL = "https://je4ndev.com";
const SUPPORTED_LOCALES = ["pt", "en"] as const;

const PROJECT_META_TITLES: Record<string, Record<Locale, string>> = {
  mepmail: {
    en: "MepMail — Transactional Email API, SMTP & MCP | JE4NDEV",
    pt: "MepMail — API de E-mail Transacional, SMTP e MCP | JE4NDEV",
  },
  movero: {
    en: "Movero — Native Windows PC Migration App (Rust) | JE4NDEV",
    pt: "Movero — App Nativo Windows de Migração de PC | JE4NDEV",
  },
  "worktree-sweeper": {
    en: "Worktree Sweeper — AI Worktree & Cache CLI/MCP | JE4NDEV",
    pt: "Worktree Sweeper — Limpeza de Worktrees e IA | JE4NDEV",
  },
  elozi: {
    en: "Elozi — Shared WhatsApp Inbox for Teams & AI | JE4NDEV",
    pt: "Elozi — Inbox Compartilhado de WhatsApp e IA | JE4NDEV",
  },
  familypoints: {
    en: "FamilyPoints — Shared Household Routines App | JE4NDEV",
    pt: "FamilyPoints — App de Rotinas e Metas da Casa | JE4NDEV",
  },
  nexpanel: {
    en: "NexPanel — Operations SaaS for Client Control | JE4NDEV",
    pt: "NexPanel — SaaS para Gestão de Clientes | JE4NDEV",
  },
  "vultrix-3d": {
    en: "Vultrix 3D — Cost Calculator & 3D Studio SaaS | JE4NDEV",
    pt: "Vultrix 3D — Gestão e Custos para Impressão 3D | JE4NDEV",
  },
  "hermes-agentes": {
    en: "Hermes Agentes — Self-Hosted AI Agent Lab | JE4NDEV",
    pt: "Hermes Agentes — Laboratório Self-Hosted de IA | JE4NDEV",
  },
  archscene: {
    en: "ArchScene — AI Batch Rendering for Architecture | JE4NDEV",
    pt: "ArchScene — Renderização em Lote para Arquitetura | JE4NDEV",
  },
  "arremata-radar": {
    en: "Arremata Radar — Brazil Real Estate Auction Map | JE4NDEV",
    pt: "Arremata Radar — Mapa de Leilões Imobiliários | JE4NDEV",
  },
  "openclaw-gateway": {
    en: "OpenClaw Gateway — Private Multi-Model AI VPS | JE4NDEV",
    pt: "OpenClaw Gateway — Gateway Privado Multi-Modelo | JE4NDEV",
  },
  mepchat: {
    en: "MepChat — WhatsApp Chatbot & CNPJ Dashboard | JE4NDEV",
    pt: "MepChat — Chatbot WhatsApp e Painel CNPJ | JE4NDEV",
  },
  fullcommerce360: {
    en: "FullCommerce360 — Mercado Livre Operations OS | JE4NDEV",
    pt: "FullCommerce360 — Operação para Sellers no ML | JE4NDEV",
  },
  urlpivot: {
    en: "URLPivot — Dynamic Links, QR Codes & MCP | JE4NDEV",
    pt: "URLPivot — Links Dinâmicos, QR Codes e MCP | JE4NDEV",
  },
  hypefc: {
    en: "HypeFC — Football Match Dashboard Case Study | JE4NDEV",
    pt: "HypeFC — Case de Dashboard de Futebol | JE4NDEV",
  },
  stopultimate: {
    en: "Stop Ultimate — Multiplayer Word Game Case | JE4NDEV",
    pt: "Stop Ultimate — Case de Jogo Multiplayer | JE4NDEV",
  },
  "alchemix-auditor": {
    en: "Alchemix Auditor — Solidity Security Audit UI | JE4NDEV",
    pt: "Alchemix Auditor — Case de Auditoria Solidity | JE4NDEV",
  },
  "ethena-scanner": {
    en: "Ethena Scanner — Protocol Monitoring Case | JE4NDEV",
    pt: "Ethena Scanner — Case de Monitoramento Web3 | JE4NDEV",
  },
  "bounty-hunter-mvp": {
    en: "Bounty Hunter — Web3 Bug Bounty Matching MVP | JE4NDEV",
    pt: "Bounty Hunter — MVP para Bug Bounty Web3 | JE4NDEV",
  },
  nora: {
    en: "Nora — Custom AI Website Assistant & Concierge | JE4NDEV",
    pt: "Nora — Assistente de IA Personalizado para Sites | JE4NDEV",
  },
  "modelo-de-site-para-imobiliaria": {
    en: "Real Estate Website Demo — Vértice Imóveis | JE4NDEV",
    pt: "Modelo de Site para Imobiliária — Vértice Imóveis | JE4NDEV",
  },
  "modelo-de-site-para-clinica-odontologica": {
    en: "Dental Clinic Website Demo: Claritá Odontologia | JE4NDEV",
    pt: "Site Clínica Odontológica: Claritá Odontologia | JE4NDEV",
  },
  "modelo-de-site-para-pizzaria": {
    en: "Pizzeria Website Demo — Forno Nobre | JE4NDEV",
    pt: "Modelo de Site para Pizzaria — Forno Nobre | JE4NDEV",
  },
  "modelo-de-site-para-reformas": {
    en: "Renovation Demo: Prumo Reformas & Construção | JE4NDEV",
    pt: "Site para Reformas: Prumo Reformas & Construção | JE4NDEV",
  },
  "modelo-de-site-para-mecanica": {
    en: "Auto Shop Website Demo: Box 44 Centro Automotivo | JE4NDEV",
    pt: "Site para Mecânica: Box 44 Centro Automotivo | JE4NDEV",
  },
};

function buildProjectMetaTitle(project: Project, locale: Locale): string {
  const custom = PROJECT_META_TITLES[project.slug]?.[locale];
  if (custom) return custom;
  const suffix = " | JE4NDEV";
  const prefix = `${project.title} — `;
  const maxSummary = Math.max(16, 65 - prefix.length - suffix.length);
  const rawSummary = project.description[locale].replace(/\.$/, "").trim();
  const summary =
    rawSummary.length <= maxSummary
      ? rawSummary
      : `${rawSummary.slice(0, maxSummary - 1).trimEnd()}…`;
  return `${prefix}${summary}${suffix}`;
}

function localizedMetaCategory(project: Project, locale: Locale): string {
  if (locale === "pt" && isDemoWebsiteModel(project.slug)) {
    return "Modelo de site";
  }
  return project.category;
}

export function generateStaticParams() {
  // Cartesian product: 2 locales × current catalog.
  return SUPPORTED_LOCALES.flatMap((locale) =>
    projects.map((p) => ({ locale, slug: p.slug }))
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, locale } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  const isEn = locale === "en";
  const metaCategory = localizedMetaCategory(project, locale);
  const title = buildProjectMetaTitle(project, locale);
  const description = getProjectSeoDescription(project.slug, locale);
  const url = `${SITE_URL}/${locale}/projects/${slug}`;
  const ogImage = project.image
    ? `${SITE_URL}${project.image}`
    : `${SITE_URL}/og-image.png`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        "pt-BR": `${SITE_URL}/pt/projects/${slug}`,
        "en-US": `${SITE_URL}/en/projects/${slug}`,
        "x-default": `${SITE_URL}/en/projects/${slug}`,
      },
    },
    keywords: [
      project.title,
      metaCategory,
      ...project.technologies.slice(0, 6),
      "je4ndev",
      "JE4NDEV",
      isEn ? "product engineering" : "engenharia de produto",
    ],
    openGraph: {
      title,
      description,
      url,
      siteName: "JE4NDEV",
      type: "article",
      locale: isEn ? "en_US" : "pt_BR",
      alternateLocale: isEn ? ["pt_BR"] : ["en_US"],
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${project.title} — ${metaCategory}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug, locale } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const projectUrl = `${SITE_URL}/${locale}/projects/${slug}`;
  const ogImage = project.image
    ? `${SITE_URL}${project.image}`
    : `${SITE_URL}/og-image.png`;
  const isEn = locale === "en";
  const metaCategory = localizedMetaCategory(project, locale);

  const projectJsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      "@id": projectUrl,
      name: project.title,
      headline: project.title,
      url: projectUrl,
      image: ogImage,
      description: getProjectSeoDescription(project.slug, locale),
      inLanguage: isEn ? "en" : "pt-BR",
      keywords: [metaCategory, ...project.technologies].join(", "),
      creator: {
        "@type": "Organization",
        name: "JE4NDEV",
        url: SITE_URL,
      },
      author: {
        "@type": "Person",
        name: "Jean Carlos Vargas",
        url: SITE_URL,
      },
      ...(project.links.live ? { sameAs: [project.links.live] } : {}),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: isEn ? "Home" : "Início",
          item: `${SITE_URL}/${locale}`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: isEn ? "Projects" : "Projetos",
          item: `${SITE_URL}/${locale}/projects`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: project.title,
          item: projectUrl,
        },
      ],
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectJsonLd) }}
      />
      <CaseStudy slug={slug} />
    </>
  );
}
