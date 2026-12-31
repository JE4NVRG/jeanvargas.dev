import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink } from "lucide-react";
import { COMPANY } from "@/data/company";
import {
  DEMO_WEBSITE_MODELS,
  isDemoWebsiteModel,
} from "@/data/demo-website-models";
import { projects } from "@/data/projects";
import { WebsiteDemoModels } from "@/components/sections/website-demo-models";
import type { Locale } from "@/i18n";

interface Props {
  params: Promise<{ locale: string }>;
}

const SITE_URL = COMPANY.siteUrl;

function resolveLocale(value: string): Locale | null {
  return value === "en" || value === "pt" ? value : null;
}

export function generateStaticParams() {
  return [{ locale: "pt" }, { locale: "en" }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = resolveLocale(rawLocale);
  if (!locale) return {};

  const isPt = locale === "pt";
  const title = isPt
    ? "Projetos, Produtos no Ar e Sites Modelo | JE4NDEV"
    : "Live Products, Case Studies & Demo Websites | JE4NDEV";
  const description = isPt
    ? "Explore os produtos próprios e sistemas em produção da JE4NDEV separados dos 5 sites modelo demonstrativos com marca fictícia e painel /admin aberto."
    : "Explore JE4NDEV's live products and engineering case studies alongside 5 separate demonstrative business website models with fictitious brands and /admin.";
  const canonical = `${SITE_URL}/${locale}/projects`;

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        "pt-BR": `${SITE_URL}/pt/projects`,
        "en-US": `${SITE_URL}/en/projects`,
        "x-default": `${SITE_URL}/en/projects`,
      },
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: "JE4NDEV",
      type: "website",
      locale: isPt ? "pt_BR" : "en_US",
      alternateLocale: [isPt ? "en_US" : "pt_BR"],
      images: [{ url: `${SITE_URL}/og-image.png`, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${SITE_URL}/og-image.png`],
    },
  };
}

export default async function ProjectsHubPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = resolveLocale(rawLocale);
  if (!locale) notFound();

  const isPt = locale === "pt";
  const canonical = `${SITE_URL}/${locale}/projects`;
  const studioProjects = projects
    .filter((project) => !isDemoWebsiteModel(project.slug))
    .sort((a, b) => {
      const liveA = a.status === "live" ? 0 : 1;
      const liveB = b.status === "live" ? 0 : 1;
      return liveA - liveB || a.casePriority - b.casePriority;
    });

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": `${canonical}#collection`,
      name: isPt
        ? "Projetos, Produtos no Ar e Sites Modelo | JE4NDEV"
        : "Live Products, Case Studies & Demo Websites | JE4NDEV",
      url: canonical,
      inLanguage: isPt ? "pt-BR" : "en",
      publisher: { "@id": `${SITE_URL}/#organization` },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: studioProjects.length + DEMO_WEBSITE_MODELS.length,
        itemListElement: [
          ...studioProjects.map((project, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: project.title,
            url: `${SITE_URL}/${locale}/projects/${project.slug}`,
          })),
          ...DEMO_WEBSITE_MODELS.map((model, index) => ({
            "@type": "ListItem",
            position: studioProjects.length + index + 1,
            name: `${model.segment[locale]} — ${model.brandName}`,
            url: `${SITE_URL}/${locale}/projects/${model.slug}`,
          })),
        ],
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
          item: `${SITE_URL}/${locale}`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: isPt ? "Projetos" : "Projects",
          item: canonical,
        },
      ],
    },
  ];

  return (
    <main className="min-h-screen bg-[#050505] pt-24 text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />

      <section className="px-6 pb-14 pt-10 sm:pb-20 sm:pt-16">
        <div className="mx-auto max-w-6xl">
          <Link
            href={`/${locale}`}
            className="inline-flex min-h-11 items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {isPt ? "Voltar ao início" : "Back to home"}
          </Link>

          <p className="mt-8 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
            JE4NDEV / {isPt ? "Catálogo completo" : "Full catalog"}
          </p>
          <h1 className="mt-4 max-w-4xl text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
            {isPt
              ? "Produtos no ar, cases técnicos e sites modelo."
              : "Live products, technical cases and demo websites."}
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-7 text-zinc-300 sm:text-lg">
            {isPt
              ? "Separamos com clareza o que são produtos próprios e sistemas em produção dos 5 sites modelo demonstrativos com marcas fictícias criados para negócios locais testarem antes de contratar."
              : "We keep JE4NDEV's own live products and production systems clearly separated from our 5 fictitious-brand demonstrative website models built so local businesses can test a live site and /admin panel upfront."}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#modelos-de-site"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-cyan-300 px-5 py-2.5 text-sm font-semibold text-black transition-colors hover:bg-cyan-200"
            >
              {isPt ? "Sites modelo por segmento (5)" : "Demo websites by segment (5)"}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#produtos-e-cases"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold text-zinc-200 transition-colors hover:border-white/30 hover:text-white"
            >
              {isPt
                ? `Produtos próprios e cases (${studioProjects.length})`
                : `Own products & cases (${studioProjects.length})`}
            </a>
          </div>
        </div>
      </section>

      <WebsiteDemoModels locale={locale} id="modelos-de-site" showServiceLink />

      <section id="produtos-e-cases" className="px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-purple-300">
            {isPt ? "Produtos próprios, sistemas e cases" : "Own products, client systems & cases"}
          </p>
          <h2 className="mt-3 max-w-3xl text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
            {isPt
              ? "SaaS próprios em produção e projetos do catálogo"
              : "In-house live SaaS and catalogued engineering work"}
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-zinc-400">
            {isPt
              ? "Cada card identifica o status real (em produção, MVP, interno ou arquivado) e abre o estudo de caso completo."
              : "Each card states its honest status (live, MVP, internal or archived) and opens the full case study."}
          </p>

          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {studioProjects.map((project) => {
              const artwork =
                project.assetReview.status === "approved"
                  ? (project.image ?? project.coverImage)
                  : (project.coverImage ?? project.image);
              const caseHref = `/${locale}/projects/${project.slug}`;
              return (
                <li key={project.slug} className="flex">
                  <article className="group flex w-full flex-col overflow-hidden rounded-2xl border border-white/[0.07] bg-[#0a0a0a]/85 transition-colors hover:border-cyan-300/30">
                    <div className={`relative aspect-[16/10] overflow-hidden bg-gradient-to-br ${project.gradient ?? "from-zinc-900 to-black"}`}>
                      {artwork ? (
                        <Link
                          href={caseHref}
                          aria-label={`${isPt ? "Ver case" : "View case"} ${project.title}`}
                          className="absolute inset-0 block"
                        >
                          <Image
                            src={artwork}
                            alt={project.title}
                            fill
                            quality={65}
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                        </Link>
                      ) : null}
                      <span className="absolute right-3 top-3 rounded-full border border-white/15 bg-black/75 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-zinc-200 backdrop-blur">
                        {project.status}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="text-base font-bold text-white">{project.title}</h3>
                        <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-400">
                          {project.category}
                        </span>
                      </div>
                      <p className="mt-2 line-clamp-3 text-sm leading-6 text-zinc-400">
                        {project.shortDescription[locale]}
                      </p>

                      <div className="mt-auto flex items-center justify-between gap-3 border-t border-white/[0.05] pt-4">
                        <Link
                          href={caseHref}
                          className="inline-flex min-h-11 items-center gap-1 text-xs font-semibold text-cyan-300 hover:text-cyan-100"
                        >
                          {isPt ? "Ver estudo de caso" : "View case study"}
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                        {project.links.live ? (
                          <a
                            href={project.links.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${isPt ? "Abrir" : "Open"} ${project.title}`}
                            className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-white/[0.05] hover:text-cyan-200"
                          >
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </main>
  );
}
