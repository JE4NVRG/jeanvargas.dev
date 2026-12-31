import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Mail, MessageCircle, Sparkles } from "lucide-react";
import { ContactForm } from "./contact-form";
import { COMPANY } from "@/data/company";
import { contactEmailHref } from "@/lib/contact-email";

export type ContactLocale = "pt" | "en";

const SITE_URL = "https://je4ndev.com";

export function contactPath(locale: ContactLocale) {
  return locale === "pt" ? "/pt/contato" : "/en/contact";
}

export function buildContactMetadata(locale: ContactLocale): Metadata {
  const title =
    locale === "pt" ? "Contato · Conte seu projeto | JE4NDEV" : "Contact · Tell us your project | JE4NDEV";
  const description =
    locale === "pt"
      ? "Conte o que você quer construir: site, sistema, automação ou assistente de IA. Resposta em até 1 dia útil, sem compromisso."
      : "Tell us what you want to build: website, system, automation or AI assistant. A reply within one business day, no obligation.";
  return {
    title,
    description,
    alternates: {
      canonical: `${SITE_URL}${contactPath(locale)}`,
      languages: {
        "pt-BR": `${SITE_URL}/pt/contato`,
        "en-US": `${SITE_URL}/en/contact`,
        "x-default": `${SITE_URL}/en/contact`,
      },
    },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}${contactPath(locale)}`,
      siteName: "JE4NDEV",
      type: "website",
      locale: locale === "pt" ? "pt_BR" : "en_US",
      alternateLocale: [locale === "pt" ? "en_US" : "pt_BR"],
      images: [
        {
          url: `${SITE_URL}/og-image.png`,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${SITE_URL}/og-image.png`],
    },
  };
}

export function ContactPage({ locale }: { locale: ContactLocale }) {
  const isPt = locale === "pt";
  const copy = isPt
    ? {
        eyebrow: "Contato",
        title: "Conte o que você quer construir.",
        intro:
          "Um formulário curto, uma resposta de pessoa real. Não precisa ter escopo fechado nem saber o nome técnico da solução — o primeiro passo é entender o contexto.",
        expectationsTitle: "O que acontece depois",
        expectations: [
          "Leio o seu pedido no mesmo dia e respondo em até 1 dia útil.",
          "Se fizer sentido, marco uma conversa de 20 minutos para alinhar escopo e próximo passo.",
          "Nenhuma cobrança e nenhuma lista de e-mail: só a resposta ao que você pediu.",
        ],
        directTitle: "Prefere falar direto?",
        directText: "WhatsApp para conversa rápida, e-mail para mandar contexto, documentos ou links.",
        emailLabel: "Enviar e-mail",
        whatsappLabel: "Conversar no WhatsApp",
        hoursLabel: "Atendimento remoto, em português e inglês. Fuso de Brasília (BRT).",
      }
    : {
        eyebrow: "Contact",
        title: "Tell us what you want to build.",
        intro:
          "A short form and a reply from a real person. You do not need a closed scope or the technical name for the solution — the first step is understanding the context.",
        expectationsTitle: "What happens next",
        expectations: [
          "I read your request the same day and reply within one business day.",
          "If it fits, we book a 20-minute call to align scope and the next step.",
          "No charge and no email list: just the answer to what you asked.",
        ],
        directTitle: "Prefer to talk directly?",
        directText: "WhatsApp for a quick conversation, email for context, documents or links.",
        emailLabel: "Send an email",
        whatsappLabel: "Message on WhatsApp",
        hoursLabel: "Remote collaboration in English and Portuguese. Brasília time (BRT).",
      };

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: copy.title,
    url: `${SITE_URL}${contactPath(locale)}`,
    inLanguage: isPt ? "pt-BR" : "en-US",
    mainEntity: {
      "@type": "Organization",
      name: COMPANY.brand,
      email: COMPANY.email,
      url: COMPANY.siteUrl,
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        email: COMPANY.email,
        availableLanguage: ["Portuguese", "English"],
      },
    },
  };

  const homeHref = locale === "pt" ? "/pt" : "/en";
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: isPt ? "Início" : "Home",
        item: `${SITE_URL}${homeHref}`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: isPt ? "Contato" : "Contact",
        item: `${SITE_URL}${contactPath(locale)}`,
      },
    ],
  };

  return (
    <main className="relative overflow-hidden pt-32 pb-36 sm:pt-40">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-0 h-[32rem] w-[32rem] rounded-full bg-cyan-500/[0.07] blur-[120px]"
      />
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <nav aria-label={isPt ? "Trilha de navegação" : "Breadcrumb"} className="mb-8">
          <ol className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
            <li>
              <Link href={homeHref} className="transition-colors hover:text-zinc-300">
                {isPt ? "Início" : "Home"}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-zinc-300">
              {isPt ? "Contato" : "Contact"}
            </li>
          </ol>
        </nav>
        <div className="grid gap-12 lg:grid-cols-[1fr_0.85fr] lg:gap-16">
          <div>
            <p className="text-sm font-medium text-cyan-200">{copy.eyebrow}</p>
            <h1 className="mt-4 max-w-2xl text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">
              {copy.title}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-zinc-300">{copy.intro}</p>

            <div className="mt-10 rounded-3xl border border-white/[0.08] bg-white/[0.02] p-6">
              <h2 className="flex items-center gap-2 text-sm font-semibold text-white">
                <Sparkles className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                {copy.expectationsTitle}
              </h2>
              <ol className="mt-4 grid gap-3 text-sm leading-6 text-zinc-300">
                {copy.expectations.map((item, index) => (
                  <li key={item} className="flex gap-3">
                    <span className="font-mono text-xs text-zinc-500">0{index + 1}</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-8">
              <h2 className="text-sm font-semibold text-white">{copy.directTitle}</h2>
              <p className="mt-2 text-sm leading-6 text-zinc-400">{copy.directText}</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={contactEmailHref(locale)}
                  data-analytics-event="lead-cta-click"
                  data-cta="contact-page-email"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm text-zinc-200 transition-colors hover:border-white/30 hover:bg-white/[0.04]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  {copy.emailLabel}
                </a>
                <a
                  href={COMPANY.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-analytics-event="lead-cta-click"
                  data-cta="contact-page-whatsapp"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm text-zinc-200 transition-colors hover:border-white/30 hover:bg-white/[0.04]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  {copy.whatsappLabel}
                </a>
              </div>
              <p className="mt-4 flex items-center gap-2 text-xs leading-5 text-zinc-500">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {copy.hoursLabel}
              </p>
            </div>
          </div>

          <div className="lg:pt-2">
            <ContactForm locale={locale} />
          </div>
        </div>
      </div>
    </main>
  );
}
