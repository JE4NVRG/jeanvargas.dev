"use client";

import { ArrowUpRight } from "lucide-react";
import { SectionReveal } from "@/components/ui/section-reveal";
import { useTranslation } from "@/i18n";

interface LiveProductItem {
  name: string;
  href: string;
  label: string;
  role: { pt: string; en: string };
}

const OWNED_PRODUCTS: LiveProductItem[] = [
  {
    name: "MepMail",
    href: "https://mepmail.dev",
    label: "mepmail.dev",
    role: { pt: "E-mail transacional · MCP", en: "Transactional email · MCP" },
  },
  {
    name: "URLPivot",
    href: "https://urlpivot.app",
    label: "urlpivot.app",
    role: { pt: "Links dinâmicos & QR · MCP", en: "Dynamic links & QR · MCP" },
  },
  {
    name: "FullCommerce360",
    href: "https://fullcommerce360.com",
    label: "fullcommerce360.com",
    role: { pt: "Operação de marketplaces", en: "Marketplace operations" },
  },
  {
    name: "ArchScene",
    href: "https://archscene.com",
    label: "archscene.com",
    role: { pt: "SaaS de render arquitetônico", en: "AI architectural render SaaS" },
  },
  {
    name: "Elozi",
    href: "https://elozi.je4ndev.com",
    label: "elozi.je4ndev.com",
    role: { pt: "Inbox compartilhado & chat · MCP", en: "Shared inbox & live chat · MCP" },
  },
  {
    name: "FamilyPoints",
    href: "https://familypoints.je4ndev.com",
    label: "familypoints.je4ndev.com",
    role: { pt: "App de rotinas em família", en: "Gamified family routines app" },
  },
  {
    name: "Movero",
    href: "https://movero.je4ndev.com",
    label: "movero.je4ndev.com",
    role: { pt: "Migração nativa Windows · Rust/Tauri", en: "Native Windows PC migration · Rust/Tauri" },
  },
  {
    name: "Worktree Sweeper",
    href: "https://sweeper.je4ndev.com",
    label: "sweeper.je4ndev.com",
    role: { pt: "Limpeza de worktrees & caches de IA · MCP", en: "Safe AI worktree & cache cleanup · MCP" },
  },
];

const PARTNER_SYSTEMS: LiveProductItem[] = [
  {
    name: "Arremata Radar",
    href: "https://arremataradar.com",
    label: "arremataradar.com",
    role: { pt: "Mapa de leilões imobiliários · 4 fontes", en: "Real estate auction radar · 4 official sources" },
  },
  {
    name: "Vultrix 3D",
    href: "https://www.vultrix3d.com.br",
    label: "vultrix3d.com.br",
    role: { pt: "Plataforma de impressão 3D", en: "3D printing platform" },
  },
  {
    name: "NexPanel",
    href: "https://nexpanel.agenciamep.com",
    label: "nexpanel.agenciamep.com",
    role: { pt: "Portal SaaS operacional", en: "Operational SaaS portal" },
  },
];

export function Partners() {
  const { t, locale } = useTranslation();
  const partners = t.partners;
  const pt = locale === "pt";

  const renderGrid = (items: LiveProductItem[], columnsClass: string) => (
    <ul className={`mt-4 grid gap-3 ${columnsClass}`}>
      {items.map((item) => (
        <li key={item.href}>
          <a
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex min-h-[96px] flex-col justify-between gap-2 rounded-2xl border border-white/[0.08] bg-[#0a0a0a]/80 px-5 py-4 backdrop-blur transition-colors hover:border-[#d8c098]/35 hover:bg-white/[0.04]"
          >
            <span className="flex items-center justify-between gap-2 text-base font-semibold text-zinc-100">
              <span className="flex items-center gap-2">
                <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                {item.name}
              </span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-500 transition-colors group-hover:text-cyan-200" />
            </span>
            <span className="text-xs leading-5 text-zinc-400">{item.role[locale]}</span>
            <span className="font-mono text-[11px] text-zinc-500">{item.label}</span>
          </a>
        </li>
      ))}
    </ul>
  );

  return (
    <section id="parceiros" className="relative border-t border-white/[0.05] py-28">
      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <SectionReveal>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#d8c098]/90">
            {partners.label}
          </p>
          <h2 className="mt-3 max-w-3xl text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
            {partners.title}
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-7 text-zinc-400 sm:text-lg">
            {partners.subtitle}
          </p>
        </SectionReveal>

        <SectionReveal delay={0.1}>
          <div className="mt-12 space-y-10">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.06] pb-3">
                <h3 className="font-mono text-xs uppercase tracking-widest text-cyan-200/90">
                  {pt
                    ? "01 · Construídos e operados pela JE4NDEV"
                    : "01 · Built & operated by JE4NDEV"}
                </h3>
                <span className="font-mono text-[11px] text-zinc-500">
                  {pt ? "8 produtos próprios no ar" : "8 in-house live products"}
                </span>
              </div>
              {renderGrid(OWNED_PRODUCTS, "sm:grid-cols-2 lg:grid-cols-4")}
            </div>

            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.06] pb-3">
                <h3 className="font-mono text-xs uppercase tracking-widest text-[#d8c098]/90">
                  {pt
                    ? "02 · Sistemas de parceiros e clientes em produção"
                    : "02 · Partner & client systems in production"}
                </h3>
                <span className="font-mono text-[11px] text-zinc-500">
                  {pt ? "3 sistemas públicos em operação" : "3 live partner systems"}
                </span>
              </div>
              {renderGrid(PARTNER_SYSTEMS, "sm:grid-cols-3")}
            </div>
          </div>

          <p className="mt-8 font-mono text-xs leading-5 text-zinc-500">{partners.note}</p>
        </SectionReveal>
      </div>
    </section>
  );
}
