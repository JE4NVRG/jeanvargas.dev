"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowDown, ArrowUpRight, MessageCircle } from "lucide-react";
import { btnPrimary, btnSecondary } from "@/components/ui/button-classes";
import { getProductPresentation } from "@/data/product-presentation";
import { useTranslation } from "@/i18n";
import { ELOZI_OPEN_CHAT_EVENT, eloziCopy } from "@/lib/communication/elozi-widget";
import styles from "./brand-hero.module.css";

type HeroArchetypeId =
  | "niche-saas"
  | "spreadsheet-system"
  | "code-first-ai"
  | "high-clarity-web";

interface HeroScenario {
  id: HeroArchetypeId;
  index: string;
  chip: { en: string; pt: string };
  productSlug: "archscene" | "fullcommerce360" | "mepmail" | "urlpivot";
  productName: string;
  productRole: { en: string; pt: string };
  fallbackSrc: { en: string; pt: string };
  fallbackAlt: { en: string; pt: string };
  paperPrompt: { en: string; pt: string };
  paperPillars: { en: readonly [string, string, string]; pt: readonly [string, string, string] };
}

const HERO_SCENARIOS: readonly HeroScenario[] = [
  {
    id: "niche-saas",
    index: "01",
    chip: { en: "Niche -> SaaS", pt: "Nicho -> SaaS" },
    productSlug: "archscene",
    productName: "ArchScene",
    productRole: { en: "AI batch-render SaaS", pt: "SaaS de render em lote" },
    fallbackSrc: {
      en: "/projects/presentation/archscene-kitchen-cover-en.webp",
      pt: "/projects/presentation/archscene-kitchen-cover-pt.webp",
    },
    fallbackAlt: {
      en: "ArchScene real technical project input and matching render output",
      pt: "Projeto técnico e render real correspondente publicados no ArchScene",
    },
    paperPrompt: {
      en: "I solve this manually for clients today; I want one clean product workflow they can use directly.",
      pt: "Hoje resolvo isso no manual para clientes; quero um fluxo de produto limpo que eles mesmos operem.",
    },
    paperPillars: {
      en: ["Workflow / 1 core path", "Accounts / usage ledger", "Preview / live deploys"],
      pt: ["Fluxo / 1 trilha real", "Contas / controle de uso", "Preview / deploy vivo"],
    },
  },
  {
    id: "spreadsheet-system",
    index: "02",
    chip: { en: "Sheet -> System", pt: "Planilha -> App" },
    productSlug: "fullcommerce360",
    productName: "FullCommerce360",
    productRole: { en: "Operations & approvals", pt: "Operação e aprovações" },
    fallbackSrc: {
      en: "/projects/presentation/fullcommerce-operation-cover-en.webp",
      pt: "/projects/presentation/fullcommerce-operation-cover-pt.webp",
    },
    fallbackAlt: {
      en: "FullCommerce360 operations and product management screen with demonstration data",
      pt: "Tela operacional do FullCommerce360 com dados de demonstração identificados",
    },
    paperPrompt: {
      en: "Our operation lives in 6 spreadsheets and chat threads; one wrong edit breaks the whole week.",
      pt: "Nossa operação roda em 6 planilhas e mensagens soltas; um erro manual quebra a semana inteira.",
    },
    paperPillars: {
      en: ["Database / single truth", "Approvals / audit log", "Migration / CSV sync"],
      pt: ["Banco / fonte única", "Aprovações / log real", "Migração / import CSV"],
    },
  },
  {
    id: "code-first-ai",
    index: "03",
    chip: { en: "Code-First AI", pt: "IA em Código" },
    productSlug: "urlpivot",
    productName: "Elozi",
    productRole: { en: "Shared inbox & MCP agents", pt: "Caixa única e agentes MCP" },
    fallbackSrc: {
      en: "/projects/captures/elozi-home-latest.png",
      pt: "/projects/captures/elozi-home-latest.png",
    },
    fallbackAlt: {
      en: "Elozi live public product page showing shared inbox for teams and MCP agents",
      pt: "Página pública ao vivo da Elozi mostrando caixa compartilhada para equipes e agentes MCP",
    },
    paperPrompt: {
      en: "We want an AI assistant that reads our real docs and helps the team without going off-script.",
      pt: "Queremos um assistente de IA que consulte nossos dados reais e ajude a equipe sem sair do roteiro.",
    },
    paperPillars: {
      en: ["Tools / scoped MCP", "Human / live takeover", "Audit / execution logs"],
      pt: ["Tools / MCP restrito", "Humano / handoff vivo", "Auditoria / logs reais"],
    },
  },
  {
    id: "high-clarity-web",
    index: "04",
    chip: { en: "Product Web", pt: "Site & Infra" },
    productSlug: "mepmail",
    productName: "MepMail",
    productRole: { en: "Transactional email infra", pt: "Infra de e-mail transacional" },
    fallbackSrc: {
      en: "/projects/presentation/mepmail-public-product.webp",
      pt: "/projects/presentation/mepmail-public-product.webp",
    },
    fallbackAlt: {
      en: "MepMail live public product surface with verified transactional email and API docs",
      pt: "Página pública do MepMail com e-mail transacional verificado e documentação API",
    },
    paperPrompt: {
      en: "Our product is strong, but our current site feels generic and leaks qualified leads before contact.",
      pt: "Nosso produto é forte, mas o site atual parece genérico e perde clientes qualificados antes do contato.",
    },
    paperPillars: {
      en: ["Next.js / 390px + 1440px", "SEO + GEO / structured", "MepMail / real capture"],
      pt: ["Next.js / mobile + desk", "SEO + GEO / estruturado", "MepMail / captura real"],
    },
  },
];

export function Hero() {
  const { t, locale } = useTranslation();
  const [selectedId, setSelectedId] = useState<HeroArchetypeId>("niche-saas");
  const pt = locale === "pt";
  const active = HERO_SCENARIOS.find((item) => item.id === selectedId) ?? HERO_SCENARIOS[0];

  // Presentation data can be unavailable in focused fixtures; the hero must still render.
  const presentation = (slug: HeroScenario["productSlug"]) => {
    try {
      return getProductPresentation(slug, locale);
    } catch {
      return undefined;
    }
  };

  const presentedImage = active.id === "code-first-ai" ? undefined : presentation(active.productSlug)?.images?.[0];
  const imageSrc = presentedImage?.src ?? active.fallbackSrc[locale];
  const imageAlt = presentedImage?.alt ?? active.fallbackAlt[locale];
  const imageWidth = presentedImage?.width ?? 1600;
  const imageHeight = presentedImage?.height ?? 1000;

  function selectScenario(id: HeroArchetypeId) {
    setSelectedId(id);
    if (typeof window !== "undefined" && typeof window.CustomEvent === "function") {
      window.dispatchEvent(new window.CustomEvent("je4ndev:select-archetype", { detail: { archetype: id } }));
    }
  }

  const copy = pt
    ? {
        eyebrow: "Estúdio de produto digital · SaaS próprios no ar",
        lead: "Construímos e operamos nossos próprios SaaS em produção — e aplicamos a mesma engenharia no seu SaaS, sistema interno, site ou assistente de IA em código.",
        primaryCta: "Montar meu Marco 01",
        proof: "MepMail, URLPivot, FullCommerce360, ArchScene, Elozi, FamilyPoints, Movero e Worktree Sweeper estão no ar. Escolha um cenário para ver escopo e prova real.",
        wireframeLabel: "Escopo Marco 01 · preview vivo",
        wireframeSubject: "Cenário escolhido",
        wireframeState: "Revisável antes do build",
        wireframeAction: "Abrir bancada completa",
        liveTag: "No ar",
        cue: "Ir para o Live Milestone Bench",
        footer: "Engenharia de produto, design e IA em código.",
        footerSide: "Brasil · remoto · PT / EN",
        switcherLabel: "Escolha um cenário de produto",
      }
    : {
        eyebrow: "Product engineering studio · Own live SaaS",
        lead: "Most dev shops ship code and vanish. We build and operate our own live SaaS — and engineer yours with the same production playbook, code-first AI, and transparent milestones.",
        primaryCta: "Scope your Milestone 01",
        proof: "MepMail, URLPivot, FullCommerce360, ArchScene, Elozi, FamilyPoints, Movero and Worktree Sweeper run in production. Pick a scenario to inspect scope and real proof.",
        wireframeLabel: "Milestone 01 scope · live preview",
        wireframeSubject: "Selected scenario",
        wireframeState: "Reviewable before build",
        wireframeAction: "Configure full blueprint",
        liveTag: "Live",
        cue: "Jump to the Live Milestone Bench",
        footer: "Product engineering, design, and code-first AI.",
        footerSide: "Brazil · remote · EN / PT",
        switcherLabel: "Pick a product scenario",
      };

  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      <link
        rel="preload"
        as="image"
        href={HERO_SCENARIOS[0].fallbackSrc[locale]}
        type="image/webp"
        fetchPriority="high"
      />
      <div className={styles.stage}>
        <div className={styles.grid} aria-hidden="true">
          {Array.from({ length: 12 }).map((_, index) => (
            <span key={index} />
          ))}
        </div>

        <div className={styles.opening}>
          <p className={styles.eyebrow}>
            <span aria-hidden="true" />
            {copy.eyebrow}
          </p>
          <h1 id="hero-heading" className={styles.title}>
            <span className={styles.line}>{t.hero.title}</span>{" "}
            <span className={`${styles.line} ${styles.accent}`}>{t.hero.titleHighlight}</span>
          </h1>
          <p className={styles.lead}>{copy.lead}</p>

          <div className={styles.actions}>
            <a
              href="#bench"
              onClick={() => selectScenario(active.id)}
              data-analytics-event="blueprint-generated"
              data-cta="hero-open-bench"
              data-offer="scope-clickable-slice"
              className={btnPrimary}
            >
              {copy.primaryCta}
              <ArrowDown size={16} aria-hidden="true" />
            </a>
            <a
              href="#work"
              data-analytics-event="portfolio-proof-cta"
              data-cta="hero-products"
              className={btnSecondary}
            >
              {t.hero.cta}
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>

          <p className={styles.proof}>{copy.proof}</p>

          <button
            type="button"
            data-cta="hero-nora-demo"
            onClick={() => window.dispatchEvent(new Event(ELOZI_OPEN_CHAT_EVENT))}
            className={styles.nora}
          >
            <MessageCircle size={14} aria-hidden="true" />
            {eloziCopy(locale).launcher}
          </button>
        </div>

        <div className={styles.workbench}>
          <div className={styles.chips} role="group" aria-label={copy.switcherLabel}>
            {HERO_SCENARIOS.map((scenario) => (
              <button
                key={scenario.id}
                type="button"
                aria-pressed={active.id === scenario.id}
                onClick={() => selectScenario(scenario.id)}
                data-analytics-event="blueprint-generated"
                data-cta={`hero-chip-${scenario.id}`}
                className={styles.chip}
              >
                <span>{scenario.chip[locale]}</span>
                <span className={styles.chipIndex}>{scenario.index}</span>
              </button>
            ))}
          </div>

          <div className={styles.visualStack}>
            <a
              className={styles.frameMain}
              href="#bench"
              onClick={() => selectScenario(active.id)}
            >
              <span className={styles.caption}>
                <span>
                  <b>{active.index}</b>
                  {active.productName} · {active.productRole[locale]}
                </span>
                <span className={styles.captionLive}>
                  <span className={styles.captionDot} aria-hidden="true" />
                  {copy.liveTag}
                </span>
              </span>
              <span className={styles.shot}>
                <Image
                  src={imageSrc}
                  alt={imageAlt}
                  width={imageWidth}
                  height={imageHeight}
                  sizes="(min-width: 1024px) 680px, calc(100vw - 48px)"
                  priority={active.id === "niche-saas"}
                />
              </span>
            </a>

            <div className={styles.wireframe}>
              <div className={styles.paperHead}>
                <span>{copy.wireframeLabel}</span>
                <span className={styles.dots} aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
              </div>
              <div className={styles.paperField}>
                <span className={styles.paperLabel}>{copy.wireframeSubject}</span>
                <p>{active.paperPrompt[locale]}</p>
              </div>
              <div className={styles.paperGrid}>
                {active.paperPillars[locale].map((field) => {
                  const [label, detail] = field.split(" / ");
                  return (
                    <div key={field}>
                      <span className={styles.paperLabel}>{label}</span>
                      <small>{detail}</small>
                    </div>
                  );
                })}
              </div>
              <div className={styles.paperFoot}>
                <span>{copy.wireframeState}</span>
                <a
                  href="#bench"
                  onClick={() => selectScenario(active.id)}
                  className={styles.paperLink}
                >
                  {copy.wireframeAction}
                  <ArrowDown size={11} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.footer}>
          <div className={styles.footerLine}>
            <p>{copy.footer}</p>
            <p>{copy.footerSide}</p>
          </div>
          <a className={styles.cue} href="#bench" onClick={() => selectScenario(active.id)}>
            <span className={styles.rule} aria-hidden="true" />
            {copy.cue}
          </a>
        </div>
      </div>
    </section>
  );
}
