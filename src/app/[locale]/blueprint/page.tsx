import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check, ExternalLink, Minus } from "lucide-react";
import {
  BlueprintArchitectureSvg,
  BlueprintShareActions,
} from "@/components/sections/milestone-bench";
import {
  buildMilestoneBlueprint,
  decodeBlueprintQuery,
  type BlueprintLocale,
} from "@/data/milestone-blueprint";

interface Props {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const { locale } = await params;
  const resolvedLocale: BlueprintLocale = locale === "pt" ? "pt" : "en";
  const parsed = decodeBlueprintQuery(await searchParams);
  const blueprint = buildMilestoneBlueprint(parsed.archetype, parsed.constraints, resolvedLocale);

  return {
    title:
      resolvedLocale === "pt"
        ? `Blueprint Marco 01 · ${blueprint.archetypeLabel} — JE4NDEV`
        : `Milestone 01 Blueprint · ${blueprint.archetypeLabel} — JE4NDEV`,
    description: blueprint.summary,
    robots: { index: false, follow: true },
  };
}

export default async function BlueprintRoute({ params, searchParams }: Props) {
  const { locale } = await params;
  if (locale !== "pt" && locale !== "en") notFound();

  const pt = locale === "pt";
  const parsed = decodeBlueprintQuery(await searchParams);
  const blueprint = buildMilestoneBlueprint(parsed.archetype, parsed.constraints, locale);
  const benchEditHref = `/${locale}?${blueprint.canonicalPath.split("?")[1] ?? ""}#bench`;

  return (
    <main className="min-h-screen bg-[#050505] pb-24 pt-28 text-white">
      <div className="mx-auto max-w-5xl px-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-6">
          <Link
            href={benchEditHref}
            className="inline-flex min-h-11 items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-zinc-400 transition-colors hover:text-cyan-300"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {pt ? "Ajustar no Live Milestone Bench" : "Edit in Live Milestone Bench"}
          </Link>
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#e1cda8]">
            JE4NDEV · {pt ? "Blueprint Compartilhável" : "Shareable Blueprint"}
          </span>
        </div>

        <header className="mt-10">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-cyan-300">
            {blueprint.archetypeLabel}
          </p>
          <h1 className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">
            {blueprint.headline}
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-7 text-zinc-400">
            {blueprint.summary}
          </p>
        </header>

        <section className="mt-10 rounded-2xl bg-[#f2efe7] p-6 text-[#181a15]">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6b6659]">
            {pt ? "Decisão de engenharia · Código vs. IA" : "Engineering call · Code vs. AI"}
          </p>
          <p className="mt-2 text-lg font-semibold text-[#121410]">
            {blueprint.engineeringCall.mode}
          </p>
          <p className="mt-2 text-sm leading-6 text-[#3f4239]">
            {blueprint.engineeringCall.rationale}
          </p>
        </section>

        <section className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-white/[0.08] bg-[#0a0a0a]/90 p-6">
            <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-cyan-300">
              {pt ? "Entra no Marco 01" : "Included in Milestone 01"}
            </h2>
            <ul className="mt-4 space-y-3">
              {blueprint.inScope.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm leading-6 text-zinc-200">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-white/[0.08] bg-[#0a0a0a]/90 p-6">
            <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[#e1cda8]">
              {pt ? "Cortado para proteger caixa" : "Explicitly cut to protect budget"}
            </h2>
            <ul className="mt-4 space-y-3">
              {blueprint.outOfScope.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm leading-6 text-zinc-300">
                  <Minus className="mt-1 h-4 w-4 shrink-0 text-[#e1cda8]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mt-8">
          <h2 className="mb-4 font-mono text-xs uppercase tracking-[0.14em] text-zinc-400">
            {pt ? "Arquitetura X-Ray do Marco 01" : "Milestone 01 Architecture X-Ray"}
          </h2>
          <BlueprintArchitectureSvg blueprint={blueprint} />
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-white/[0.08] bg-[#0a0a0a]/90 p-6 lg:col-span-7">
            <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-400">
              {pt
                ? "5 perguntas técnicas que destravam orçamento honesto"
                : "5 technical questions that unlock an honest quote"}
            </h2>
            <ol className="mt-4 space-y-3">
              {blueprint.technicalQuestions.map((question, index) => (
                <li key={question} className="grid grid-cols-[1.75rem_minmax(0,1fr)] gap-2 text-sm leading-6 text-zinc-300">
                  <span className="font-mono text-xs text-[#e1cda8] pt-1">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{question}</span>
                </li>
              ))}
            </ol>
          </div>

          <aside className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0a0a0a]/90 lg:col-span-5">
            <div className="relative aspect-[16/10] border-b border-white/[0.07] bg-[#080a0d]">
              <Image
                src={blueprint.analogousProof.imageSrc}
                alt={blueprint.analogousProof.imageAlt}
                width={blueprint.analogousProof.imageWidth}
                height={blueprint.analogousProof.imageHeight}
                sizes="(min-width: 1024px) 420px, calc(100vw - 48px)"
                className="h-full w-full object-cover object-top"
              />
            </div>
            <div className="p-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#e1cda8]">
                {blueprint.analogousProof.caption}
              </p>
              <p className="mt-2 text-sm leading-6 text-zinc-400">
                {blueprint.analogousProof.whyAnalogous}
              </p>
              <div className="mt-4 flex flex-wrap gap-4">
                <a
                  href={blueprint.analogousProof.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-cyan-300 hover:text-white"
                >
                  {pt ? `Abrir ${blueprint.analogousProof.title}` : `Open ${blueprint.analogousProof.title}`}
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <Link
                  href={blueprint.analogousProof.casePath}
                  className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-zinc-300 hover:text-white"
                >
                  {pt ? "Ver case" : "Case study"}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </aside>
        </section>

        <section className="mt-8 overflow-hidden rounded-2xl border border-white/[0.1] bg-[#090a0c]">
          <BlueprintShareActions blueprint={blueprint} locale={locale} compact />
        </section>
      </div>
    </main>
  );
}
