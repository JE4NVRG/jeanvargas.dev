import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ExternalLink, ShieldCheck } from "lucide-react";
import {
  DEMO_WEBSITE_MODELS,
  DEMO_WEBSITE_MODELS_SECTION_COPY,
} from "@/data/demo-website-models";
import type { Locale } from "@/i18n";

interface WebsiteDemoModelsProps {
  locale: Locale;
  id?: string;
  showServiceLink?: boolean;
}

/**
 * Pure static Server Component displaying the 5 demonstrative local-business
 * website models (fictitious brands with interactive /admin sandboxes).
 * Kept strictly separated from JE4NDEV's own live products on the home page.
 */
export function WebsiteDemoModels({
  locale,
  id = "modelos-de-site",
  showServiceLink = false,
}: WebsiteDemoModelsProps) {
  const copy = DEMO_WEBSITE_MODELS_SECTION_COPY[locale];

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="relative border-y border-white/[0.06] bg-white/[0.015] px-6 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-cyan-300">
              {copy.eyebrow}
            </p>
            <h2
              id={`${id}-heading`}
              className="mt-4 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl"
            >
              {copy.heading}
            </h2>
            <p className="mt-5 text-base leading-7 text-zinc-300 sm:text-lg">
              {copy.subtitle}
            </p>
          </div>

          {showServiceLink ? (
            <Link
              href={copy.serviceHref}
              data-analytics-event="portfolio-navigation-click"
              data-cta="demo-models-to-websites-service"
              className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-400/10 px-5 py-2.5 text-sm font-semibold text-cyan-100 transition-colors hover:border-cyan-300/50 hover:bg-cyan-400/15"
            >
              {copy.serviceCtaLabel}
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          ) : null}
        </div>

        <div className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-300/20 bg-amber-400/[0.05] px-4 py-3.5 text-xs leading-6 text-amber-100/90 sm:text-sm">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
          <p>{copy.disclaimer}</p>
        </div>

        <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {DEMO_WEBSITE_MODELS.map((model) => (
            <li key={model.slug} className="flex">
              <article className="group flex w-full flex-col overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0a0a0a]/90 transition-colors hover:border-cyan-300/35">
                <div className={`relative aspect-[16/10] overflow-hidden bg-gradient-to-br ${model.gradient}`}>
                  <a
                    href={model.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${copy.visitSiteLabel}: ${model.brandName} (${model.segment[locale]})`}
                    className="absolute inset-0 block"
                  >
                    <Image
                      src={model.image}
                      alt={`${model.segment[locale]} — ${model.brandName} (${copy.badge})`}
                      fill
                      quality={65}
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </a>
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#050505]/95 via-[#050505]/40 to-transparent" />
                  <span className="absolute left-3 top-3 rounded-full border border-white/15 bg-black/75 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-cyan-200 backdrop-blur">
                    {model.segment[locale]}
                  </span>
                  <span className="absolute bottom-3 left-3 rounded-full border border-amber-300/25 bg-black/75 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-amber-200 backdrop-blur">
                    {copy.badge}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-xl font-bold tracking-tight text-white">
                      {model.brandName}
                    </h3>
                    <span className="shrink-0 font-mono text-[11px] text-zinc-400">
                      {model.city}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-6 text-zinc-300">
                    {model.cardSummary[locale]}
                  </p>

                  <ul className="mt-4 space-y-1.5 border-t border-white/[0.06] pt-4 text-xs leading-5 text-zinc-400">
                    {model.highlights[locale].map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300/80" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-1 flex-col justify-end gap-2.5 pt-4">
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      <a
                        href={model.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-analytics-event="project-primary-cta"
                        data-project={model.slug}
                        data-cta="demo-model-live"
                        className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full bg-white px-4 py-2.5 text-xs font-semibold text-black transition-colors hover:bg-cyan-100"
                      >
                        {copy.visitSiteLabel}
                        <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </a>
                      <a
                        href={model.adminUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-analytics-event="project-secondary-cta"
                        data-project={model.slug}
                        data-cta="demo-model-admin"
                        className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full border border-cyan-300/30 bg-cyan-400/10 px-4 py-2.5 text-xs font-semibold text-cyan-100 transition-colors hover:border-cyan-300/50 hover:bg-cyan-400/15"
                      >
                        {copy.openAdminLabel}
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </a>
                    </div>

                    <p className="text-[11px] leading-5 text-zinc-400">
                      {copy.adminHint}
                    </p>

                    <Link
                      href={`/${locale}/projects/${model.slug}`}
                      data-analytics-event="portfolio-navigation-click"
                      data-cta={`demo-model-case-${model.slug}`}
                      className="inline-flex min-h-11 items-center gap-1.5 border-t border-white/[0.06] pt-2 text-xs font-semibold text-zinc-300 transition-colors hover:text-cyan-200"
                    >
                      {copy.viewDetailsLabel}
                      <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
