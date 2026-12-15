import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { COMPANY } from "@/data/company";
import { getAllGuides, type GuideLocale } from "@/data/guides";

type Props = { params: Promise<{ locale: string }> };

function resolveLocale(value: string): GuideLocale | null {
  return value === "en" || value === "pt" ? value : null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = resolveLocale(rawLocale);
  if (!locale) return {};
  const isPt = locale === "pt";
  const title = isPt
    ? "8 Playbooks de SaaS, Agentes de IA, Apps e MCP | JE4NDEV"
    : "8 Engineering Playbooks: SaaS, AI Agents, Apps & MCP | JE4NDEV";
  const description = isPt
    ? "8 playbooks práticos sobre SaaS, agentes de IA para empresas, apps na Google Play, automação em código e MCP — escritos a partir de 8 produtos reais no ar."
    : "8 practical engineering playbooks on SaaS MVPs, business AI agents, Google Play publishing, code-first automation & MCP — grounded in 8 live products.";
  const canonical = `${COMPANY.siteUrl}/${locale}/guides`;
  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        "en-US": `${COMPANY.siteUrl}/en/guides`,
        "pt-BR": `${COMPANY.siteUrl}/pt/guides`,
        "x-default": `${COMPANY.siteUrl}/en/guides`,
      },
    },
    openGraph: {
      title,
      description,
      url: canonical,
      type: "website",
      siteName: "JE4NDEV",
      locale: isPt ? "pt_BR" : "en_US",
      images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    },
    twitter: {
      title,
      description,
      card: "summary_large_image",
      images: ["/og-image.png"],
    },
  };
}

export default async function GuidesPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = resolveLocale(rawLocale);
  if (!locale) notFound();

  const isPt = locale === "pt";
  const entries = getAllGuides(locale);
  const canonical = `${COMPANY.siteUrl}/${locale}/guides`;

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": `${canonical}#collection`,
      name: isPt
        ? "Playbooks de Engenharia: SaaS, Agentes de IA, Apps e MCP"
        : "Engineering Playbooks: SaaS, Business AI Agents, Apps & MCP",
      description: isPt
        ? "8 playbooks práticos de engenharia sobre SaaS, agentes de IA empresariais, apps Android/Play Store, automação em código e arquitetura MCP."
        : "8 practical engineering playbooks covering SaaS MVPs, custom business AI agents, Android/Google Play publishing, code-first automation and MCP architecture.",
      url: canonical,
      inLanguage: isPt ? "pt-BR" : "en",
      publisher: { "@id": `${COMPANY.siteUrl}/#organization` },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: entries.length,
        itemListElement: entries.map((guide, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: guide.title,
          description: guide.description,
          url: `${COMPANY.siteUrl}/${locale}/guides/${guide.slug}`,
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: isPt ? "Início" : "Home",
          item: `${COMPANY.siteUrl}/${locale}`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: isPt ? "Guias" : "Guides",
          item: canonical,
        },
      ],
    },
  ];

  return (
    <main className="min-h-[75vh] bg-[#050505] px-6 pb-24 pt-28 text-white sm:pt-36">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
      <div className="mx-auto max-w-5xl">
        <Link
          href={`/${locale}`}
          className="inline-flex min-h-11 items-center gap-2 text-sm text-zinc-400 hover:text-white"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          {isPt ? "Início" : "Home"}
        </Link>

        <p className="mt-10 font-mono text-xs uppercase tracking-[0.2em] text-[#d8caa9]">
          JE4NDEV / {isPt ? `Playbooks de Engenharia · ${String(entries.length).padStart(2, "0")} Guias` : `Engineering Playbooks · ${String(entries.length).padStart(2, "0")} Guides`}
        </p>
        <h1 className="mt-5 max-w-4xl text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
          {isPt
            ? "Playbooks diretos para decidir o que construir primeiro."
            : "Decision playbooks for building software that actually ships."}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-400">
          {isPt
            ? "Arquitetura, cortes de escopo, automação em código e agentes com limites — escritos a partir dos sistemas reais que operamos em produção."
            : "Architecture trade-offs, Milestone 01 scope cuts, code-first automation, and MCP design — written from the live products we engineer and operate."}
        </p>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {entries.map((guide, index) => (
            <Link
              key={guide.slug}
              href={`/${locale}/guides/${guide.slug}`}
              data-analytics-event="portfolio-navigation-click"
              data-cta={`guide-index-${guide.slug}`}
              className={`group flex flex-col justify-between rounded-3xl border border-white/10 bg-[#0a0a0a]/85 p-6 transition-colors hover:border-[#5eead4]/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:p-8 ${
                index === 0 ? "md:col-span-2" : ""
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.14em]">
                  <span className="text-[#5eead4]">
                    {String(index + 1).padStart(2, "0")} · {guide.category}
                  </span>
                  <span className="text-zinc-500">{guide.readingTime}</span>
                </div>
                <h2
                  className={`mt-4 font-semibold leading-snug tracking-tight text-white ${
                    index === 0 ? "max-w-3xl text-2xl sm:text-4xl" : "text-xl sm:text-2xl"
                  }`}
                >
                  {guide.title}
                </h2>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-zinc-400 sm:text-base">
                  {guide.description}
                </p>
              </div>
              <span className="mt-7 inline-flex min-h-11 items-center gap-2.5 text-sm font-medium text-[#e1cda8] group-hover:text-white">
                {isPt ? "Ler playbook completo" : "Read playbook"}
                <ArrowRight
                  size={16}
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-1"
                />
              </span>
            </Link>
          ))}
        </div>

        <section className="mt-14 rounded-3xl border border-[#5eead4]/25 bg-[#0a0a0a] p-6 sm:p-10">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#5eead4]">
            {isPt ? "Live Milestone Bench · 15 segundos" : "Live Milestone Bench · 15 seconds"}
          </p>
          <h2 className="mt-3 max-w-2xl text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            {isPt
              ? "Quer ver como esses playbooks viram o seu Marco 01?"
              : "Want to see how these playbooks map to your Milestone 01?"}
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-zinc-400 sm:text-base">
            {isPt
              ? "Monte seu blueprint interativo sem cadastro: escolha cenário e restrições reais, inspecione a arquitetura X-Ray e leve o recorte pronto para o Jean."
              : "Generate a deterministic Milestone 01 blueprint with zero signup: choose your scenario and constraints, inspect the Architecture X-Ray, and share or export your spec."}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href={`/${locale}#bench`}
              data-analytics-event="blueprint-generated"
              data-cta="guides-hub-open-bench"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-[#aff1ea]"
            >
              {isPt ? "Abrir Live Milestone Bench" : "Open Live Milestone Bench"}
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
