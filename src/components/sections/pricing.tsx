"use client";

import Link from "next/link";
import { ArrowUpRight, Check, Layers, Mail, MessageCircle, ShieldCheck } from "lucide-react";
import { SectionReveal } from "@/components/ui/section-reveal";
import { btnPrimary, btnSecondary } from "@/components/ui/button-classes";
import { COMPANY } from "@/data/company";
import { useTranslation } from "@/i18n";
import { contactEmailHref } from "@/lib/contact-email";

const PLAN_ICONS = [ShieldCheck, Layers];
const PLAN_ACCENTS = [
  "from-cyan-400/20 to-violet-500/5 border-cyan-300/35",
  "from-violet-500/15 to-white/0 border-white/15",
];
const OFFER_IDS = ["diagnosis-first-milestone", "product-evolution"] as const;

export function Pricing() {
  const { t, locale } = useTranslation();
  const pt = locale === "pt";

  return (
    <section id="pricing" className="relative border-t border-white/[0.05] py-28 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionReveal>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-200/85">
            {t.pricing.label}
          </p>
          <h2 className="mt-3 max-w-3xl text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
            {t.pricing.title}
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-7 text-zinc-400 sm:text-lg">
            {t.pricing.subtitle}
          </p>
        </SectionReveal>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {t.pricing.plans.map((plan, i) => {
            const Icon = PLAN_ICONS[i] ?? ShieldCheck;
            const accent = PLAN_ACCENTS[i] ?? PLAN_ACCENTS[0];
            const featured = plan.featured;
            const offerId = OFFER_IDS[i] ?? `offer-${i + 1}`;
            const ctaKey = `offer-${offerId}`;
            const whatsappMessage = encodeURIComponent(
              `Olá! Quero conversar sobre ${plan.name}.`,
            );
            const contactHref = pt
              ? `/pt/contato?summary=${encodeURIComponent(`Interesse em: ${plan.name}`)}`
              : `/en/contact?summary=${encodeURIComponent(`Interested in: ${plan.name}`)}`;
            const ownershipNote = featured
              ? pt
                ? "100% seu no handoff — arquitetura, escopo e repositório ficam com você mesmo se decidir seguir a próxima fase com outro time."
                : "100% yours on handoff — architecture, spec, and repository stay with you even if you build the next phase elsewhere."
              : pt
                ? "Regra de controle: você só aprova o Marco N+1 depois de abrir e validar o Marco N no browser."
                : "Control rule: you only approve Milestone N+1 after opening and verifying Milestone N live in the browser.";

            return (
              <SectionReveal key={plan.name} delay={i * 0.08}>
                <div
                  className={`relative flex h-full min-w-0 flex-col rounded-2xl border bg-[#0a0a0a]/85 p-6 backdrop-blur transition-colors sm:p-8 ${
                    featured
                      ? "border-cyan-300/35 shadow-[0_30px_100px_-48px_rgba(94,234,212,0.3)] hover:border-cyan-300/50"
                      : "border-white/[0.08] hover:border-white/20"
                  }`}
                >
                  {featured && plan.badge ? (
                    <span className="absolute -top-3 left-6 rounded-full border border-cyan-300/30 bg-[#071817] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-cyan-200 sm:left-8">
                      {plan.badge}
                    </span>
                  ) : null}

                  <div className="flex items-center justify-between gap-4">
                    <div
                      className={`inline-flex h-12 w-12 items-center justify-center rounded-xl border bg-gradient-to-br ${accent}`}
                    >
                      <Icon className="h-5 w-5 text-white" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs uppercase tracking-widest text-zinc-500">
                      {String(i + 1).padStart(2, "0")} / {String(t.pricing.plans.length).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="mt-5 text-2xl font-bold tracking-tight text-white">{plan.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-zinc-400">{plan.tagline}</p>

                  <div className="mt-6 border-y border-white/[0.06] py-5">
                    <div className="flex flex-wrap items-baseline gap-2">
                      <span className="text-2xl font-bold text-white sm:text-3xl">{plan.price}</span>
                      {plan.priceSuffix ? (
                        <span className="text-sm text-zinc-400">{plan.priceSuffix}</span>
                      ) : null}
                    </div>
                    {plan.priceNote ? (
                      <p className="mt-1.5 text-xs leading-5 text-zinc-400">{plan.priceNote}</p>
                    ) : null}
                  </div>

                  <ul className="mt-6 flex-1 space-y-3">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-sm leading-6 text-zinc-300">
                        <Check className="mt-1 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-6 rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3 text-xs leading-5 text-zinc-300">
                    {ownershipNote}
                  </p>

                  <div className="mt-7 flex flex-col gap-2.5">
                    {pt ? (
                      <>
                        <a
                          href={`${COMPANY.whatsappUrl}?text=${whatsappMessage}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-analytics-event="lead-cta-click"
                          data-cta={ctaKey}
                          data-offer={offerId}
                          className={`w-full ${featured ? btnPrimary : btnSecondary}`}
                        >
                          <MessageCircle className="h-4 w-4" aria-hidden="true" />
                          {plan.cta}
                        </a>
                        <Link
                          href={contactHref}
                          data-analytics-event="portfolio-navigation-click"
                          data-cta={`${ctaKey}-form`}
                          className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full border border-white/[0.08] px-4 text-xs font-medium text-zinc-300 transition-colors hover:border-white/25 hover:text-white"
                        >
                          Enviar escopo pelo formulário
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </>
                    ) : (
                      <>
                        <Link
                          href={contactHref}
                          data-analytics-event="lead-cta-click"
                          data-cta={ctaKey}
                          data-offer={offerId}
                          className={`w-full ${featured ? btnPrimary : btnSecondary}`}
                        >
                          {plan.cta}
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                        <a
                          href={contactEmailHref(locale, plan.name)}
                          data-analytics-event="lead-cta-click"
                          data-cta={`${ctaKey}-email`}
                          data-offer={offerId}
                          className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full border border-white/[0.08] px-4 text-xs font-medium text-zinc-300 transition-colors hover:border-white/25 hover:text-white"
                        >
                          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                          Or email {COMPANY.email} directly
                        </a>
                      </>
                    )}
                  </div>
                </div>
              </SectionReveal>
            );
          })}
        </div>

        <p className="mt-10 text-center font-mono text-xs leading-6 text-zinc-500">
          {t.pricing.disclaimer}
        </p>
      </div>
    </section>
  );
}
