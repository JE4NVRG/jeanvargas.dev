"use client";

import { ArrowUpRight, Mail, MessageCircle, MessageSquare, PenLine } from "lucide-react";
import Link from "next/link";
import { BrandSymbol } from "@/components/brand/brand-symbol";
import { SectionReveal } from "@/components/ui/section-reveal";
import { COMPANY } from "@/data/company";
import { useTranslation } from "@/i18n";
import { ELOZI_OPEN_CHAT_EVENT, eloziCopy } from "@/lib/communication/elozi-widget";
import { contactEmailHref } from "@/lib/contact-email";

export function Contact() {
  const { t, locale } = useTranslation();
  const pt = locale === "pt";
  const whatsappMessage = "Olá! Quero conversar sobre um projeto. Meu gargalo ou ideia hoje é: ";
  const whatsappUrl = `${COMPANY.whatsappUrl}?text=${encodeURIComponent(whatsappMessage)}`;

  const openEloziChat = () => {
    window.dispatchEvent(new Event(ELOZI_OPEN_CHAT_EVENT));
  };

  return (
    <section id="contact" className="relative overflow-hidden border-t border-white/[0.07] py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-0 h-[30rem] w-[30rem] rounded-full bg-cyan-500/[0.08] blur-[110px]"
      />
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <SectionReveal>
          <div className="grid gap-12 lg:grid-cols-[1fr_0.82fr] lg:items-end">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-200/90">
                {pt ? "Próximo passo" : "Next step"}
              </p>
              <h2 className="mt-4 max-w-3xl text-3xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">
                <span className="block">{t.contact.title}</span>{" "}
                <span className="block text-zinc-300">{t.contact.titleHighlight}</span>
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-7 text-zinc-300 sm:text-lg sm:leading-8">
                {t.contact.subtitle}
              </p>
              <p className="mt-6 font-mono text-xs leading-5 text-zinc-400">
                {t.contact.trustline}
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-[#0a0a0a]/90 p-6 backdrop-blur sm:p-8">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#d8c098]/25 bg-[#d8c098]/[0.06]">
                  <BrandSymbol />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">{t.contact.cardTitle}</h3>
                  <p className="mt-1 text-sm text-zinc-400">{t.contact.cardSubtitle}</p>
                </div>
              </div>

              <div className="mt-7 grid gap-3">
                {pt ? (
                  <>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-analytics-event="lead-cta-click"
                      data-cta="contact-whatsapp"
                      data-offer="diagnosis-first-milestone"
                      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#101010] transition-colors hover:bg-cyan-100"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Conversar pelo WhatsApp
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      data-cta="contact-elozi-chat"
                      onClick={openEloziChat}
                      className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-300/[0.05] px-5 py-3 text-sm font-semibold text-cyan-100 transition-colors hover:border-cyan-300/55 hover:bg-cyan-300/[0.1]"
                    >
                      <MessageSquare className="h-4 w-4" aria-hidden="true" />
                      {eloziCopy(locale).launcher}
                    </button>
                    <div className="grid gap-2.5 sm:grid-cols-2">
                      <Link
                        href="/pt/contato"
                        data-analytics-event="portfolio-navigation-click"
                        data-cta="contact-section-form"
                        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-xs font-semibold text-zinc-200 transition-colors hover:border-white/30 hover:bg-white/[0.04]"
                      >
                        <PenLine className="h-3.5 w-3.5" aria-hidden="true" />
                        Enviar pelo formulário
                      </Link>
                      <a
                        href={contactEmailHref(locale)}
                        data-analytics-event="lead-cta-click"
                        data-cta="contact-email"
                        data-offer="diagnosis-first-milestone"
                        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-xs font-semibold text-zinc-200 transition-colors hover:border-white/30 hover:bg-white/[0.04]"
                      >
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                        {COMPANY.email}
                      </a>
                    </div>
                  </>
                ) : (
                  <>
                    <Link
                      href="/en/contact"
                      data-analytics-event="portfolio-navigation-click"
                      data-cta="contact-section-form"
                      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#101010] transition-colors hover:bg-cyan-100"
                    >
                      <PenLine className="h-4 w-4" aria-hidden="true" />
                      Send a project brief
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <button
                      type="button"
                      data-cta="contact-elozi-chat"
                      onClick={openEloziChat}
                      className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-300/[0.05] px-5 py-3 text-sm font-semibold text-cyan-100 transition-colors hover:border-cyan-300/55 hover:bg-cyan-300/[0.1]"
                    >
                      <MessageSquare className="h-4 w-4" aria-hidden="true" />
                      {eloziCopy(locale).launcher}
                    </button>
                    <a
                      href={contactEmailHref(locale)}
                      data-analytics-event="lead-cta-click"
                      data-cta="contact-email"
                      data-offer="diagnosis-first-milestone"
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-white/30 hover:bg-white/[0.04]"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      {COMPANY.email}
                    </a>
                  </>
                )}
              </div>

              <div className="mt-5 flex flex-col items-center gap-1.5 border-t border-white/[0.07] pt-4 text-center">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-400">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  {pt ? "Chat ao vivo operado pelo Elozi" : "Live chat powered by Elozi"}
                </span>
                <p className="text-xs leading-5 text-zinc-500">
                  {pt
                    ? "Atendimento remoto em português e inglês. Conversas por vídeo são combinadas por e-mail conforme seu fuso."
                    : "Remote collaboration in English and Portuguese. Video calls are scheduled by email around your time zone."}
                </p>
              </div>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
