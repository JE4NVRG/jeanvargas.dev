"use client";

import { SectionReveal } from "@/components/ui/section-reveal";
import { ArrowUpRight, Github } from "lucide-react";
import { COMPANY } from "@/data/company";
import { useTranslation } from "@/i18n";

const OPERATING_RULES = [
  {
    index: "01",
    title: { pt: "Liderança direta", en: "Direct leadership" },
    detail: {
      pt: "Você fala direto com Jean Carlos Vargas — arquitetura, engenharia e revisão no mesmo fluxo.",
      en: "You work directly with Jean Carlos Vargas — architecture, code, and delivery review in one loop.",
    },
  },
  {
    index: "02",
    title: { pt: "Produtos próprios no ar", en: "Skin in the game" },
    detail: {
      pt: "Operamos MepMail, URLPivot, Elozi, ArchScene, FullCommerce360, FamilyPoints, Movero e Worktree Sweeper em produção real.",
      en: "We run MepMail, URLPivot, Elozi, ArchScene, FullCommerce360, FamilyPoints, Movero, and Worktree Sweeper in live production.",
    },
  },
  {
    index: "03",
    title: { pt: "Código auditável, sem lock-in", en: "Code-first, zero lock-in" },
    detail: {
      pt: "Engenharia própria em TypeScript/Next.js e APIs controladas — sem dependência de caixas-pretas no-code.",
      en: "Own auditable code, explicit permissions, and live previews — never fragile no-code glue.",
    },
  },
  {
    index: "04",
    title: { pt: "Handoff completo", en: "Clean ownership" },
    detail: {
      pt: "Repositório, documentação e acessos definidos em contrato desde o primeiro marco.",
      en: "Repository, documentation, and infrastructure access defined upfront from Milestone 01.",
    },
  },
] as const;

export function About() {
  const { t, locale } = useTranslation();
  const pt = locale === "pt";

  return (
    <section id="about" className="relative border-t border-white/[0.05] py-28 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          {/* Editorial Founder-Led Operating Plate (monochrome wordmark per DESIGN.md) */}
          <SectionReveal>
            <div className="relative mx-auto w-full max-w-[520px] rounded-3xl border border-white/[0.08] bg-[#0a0a0a]/90 p-6 backdrop-blur sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.07] pb-5">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-zinc-400">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  {pt ? "Estúdio liderado pelo fundador" : "Founder-led product studio"}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  {t.about.experience} · PT / EN
                </span>
              </div>

              <div className="py-6">
                <span className="block font-sans text-3xl font-semibold uppercase leading-none tracking-[0.28em] text-white sm:text-[34px]">
                  JE4NDEV
                </span>
                <p className="mt-3 font-mono text-xs uppercase tracking-wider text-zinc-400">
                  Jean Carlos Vargas · VRG Soluções · {pt ? "Brasil · Remoto" : "Brazil · Remote"}
                </p>
              </div>

              <dl className="divide-y divide-white/[0.06] border-t border-white/[0.07]">
                {OPERATING_RULES.map((rule) => (
                  <div key={rule.index} className="grid grid-cols-[2rem_1fr] gap-3 py-3.5">
                    <dt className="font-mono text-xs text-cyan-200/80">{rule.index}</dt>
                    <dd>
                      <p className="text-sm font-semibold text-zinc-100">{rule.title[locale]}</p>
                      <p className="mt-1 text-xs leading-5 text-zinc-400">{rule.detail[locale]}</p>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </SectionReveal>

          {/* Content */}
          <SectionReveal delay={0.12}>
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-200/85">
                {t.about.label}
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {t.about.name}
              </h2>
              <p className="mt-6 text-base leading-relaxed text-zinc-300 sm:text-lg">
                {t.about.bio}
              </p>
              <a
                href={COMPANY.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={
                  pt
                    ? "Ver projetos no GitHub (abre em nova aba)"
                    : "View projects on GitHub (opens in a new tab)"
                }
                data-analytics-event="portfolio-navigation-click"
                data-cta="about-github"
                className="mt-7 inline-flex min-h-11 items-center gap-3 rounded-full border border-white/15 bg-white/[0.03] px-5 text-sm font-medium text-zinc-200 transition-colors hover:border-white/30 hover:bg-white/[0.06] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <Github size={18} aria-hidden="true" />
                {pt ? "Ver projetos no GitHub" : "View projects on GitHub"}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
