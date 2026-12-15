import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import { LanguageProvider, type Locale } from "@/i18n";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { PortfolioAnalytics } from "@/components/analytics/portfolio-analytics";
import { UmamiAnalytics } from "@/components/analytics/umami-analytics";
import { EloziChat } from "@/components/communication/elozi-chat";
import { COMPANY } from "@/data/company";
import { serviceOffers } from "@/data/services";
import "../globals.css";

const SUPPORTED_LOCALES = ["pt", "en"] as const;
const SITE_URL = "https://je4ndev.com";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

type RouteParams = Promise<{ locale: string }>;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#050505",
};

export function generateStaticParams() {
  return SUPPORTED_LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: RouteParams }): Promise<Metadata> {
  const { locale } = await params;
  if (!SUPPORTED_LOCALES.includes(locale as Locale)) return {};

  const isEn = locale === "en";
  const canonical = `${SITE_URL}/${locale}`;
  const title = isEn
    ? "JE4NDEV | Custom SaaS & Code-First AI Studio"
    : "JE4NDEV | Estúdio de SaaS, Sites Profissionais e IA em Código";
  const description = isEn
    ? "Founder-led studio running 8 live products. We build custom SaaS, internal systems & code-first AI workflows — preview your First Milestone live."
    : "Estúdio com 8 produtos próprios no ar. Criamos sites profissionais, SaaS, sistemas sob medida e IA em código — simule seu Primeiro Marco ao vivo.";
  const keywords = isEn
    ? [
        "JE4NDEV",
        "SaaS development",
        "custom software development",
        "internal systems",
        "AI automation",
        "private AI agents",
        "personalized AI assistants",
        "product engineer",
        "full-stack developer Brazil",
      ]
    : [
        "JE4NDEV",
        "desenvolvimento SaaS",
        "sistemas sob medida",
        "automação com IA",
        "agentes de IA privados",
        "assistentes de IA personalizados",
        "engenharia de produto",
        "desenvolvedor full-stack Brasil",
      ];

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    keywords,
    authors: [{ name: "JE4NDEV" }],
    creator: "JE4NDEV",
    publisher: "JE4NDEV",
    alternates: {
      canonical,
      languages: {
        "pt-BR": `${SITE_URL}/pt`,
        "en-US": `${SITE_URL}/en`,
        "x-default": `${SITE_URL}/en`,
      },
    },
    icons: {
      icon: [{ url: "/brand-icon.svg", type: "image/svg+xml", sizes: "any" }],
      apple: [{ url: "/apple-touch-icon.png", type: "image/png", sizes: "180x180" }],
    },
    manifest: "/site.webmanifest",
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: "JE4NDEV",
      type: "website",
      locale: isEn ? "en_US" : "pt_BR",
      alternateLocale: isEn ? ["pt_BR"] : ["en_US"],
      images: [
        {
          url: `${SITE_URL}/og-image.png`,
          width: 1200,
          height: 630,
          alt: isEn
            ? "JE4NDEV — websites, systems and personalized AI assistants"
            : "JE4NDEV — sites, sistemas e assistentes de IA personalizados",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${SITE_URL}/og-image.png`],
      creator: "@je4ndev",
      site: "@je4ndev",
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    category: "technology",
  };
}

function buildStructuredData(locale: Locale) {
  const isEn = locale === "en";

  return [
    {
      "@context": "https://schema.org",
      "@type": ["Organization", "ProfessionalService"],
      "@id": `${SITE_URL}/#organization`,
      name: "JE4NDEV",
      alternateName: ["Je4nDev"],
      knowsAbout: isEn
        ? ["Professional websites", "landing pages", "SaaS development", "custom internal systems", "AI automation", "personalized AI assistants"]
        : ["criação de sites", "landing pages", "desenvolvimento SaaS", "sistemas sob medida", "automação com IA", "assistentes de IA personalizados"],
      url: SITE_URL,
      email: "jean@je4ndev.com",
      telephone: COMPANY.whatsappDisplay,
      image: `${SITE_URL}/og-image.png`,
      logo: { "@type": "ImageObject", url: `${SITE_URL}/apple-touch-icon.png`, width: 180, height: 180 },
      description: isEn
        ? "Websites, custom systems, automation and personalized AI assistants for individuals and businesses."
        : "Sites, sistemas sob medida, automações e assistentes de IA personalizados para pessoas físicas e jurídicas.",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Paranavaí",
        addressRegion: "PR",
        addressCountry: "BR",
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: isEn ? "Product engineering services" : "Serviços de engenharia de produto",
        itemListElement: serviceOffers.map(offer => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: offer.title[locale],
            description: offer.metaDescription[locale],
            url: `${SITE_URL}/${locale}/services/${offer.slugs[locale]}`,
          },
        })),
      },
      sameAs: [
        "https://www.linkedin.com/in/je4ndev/",
        "https://github.com/JE4NVRG",
        "https://x.com/je4ndev",
        "https://play.google.com/store/apps/developer?id=Je4nDev",
        "https://apps.microsoft.com/detail/9P7XF885JGXQ",
        "https://www.npmjs.com/package/worktree-sweeper",
      ],
      founder: { "@id": `${SITE_URL}/#jean` },
      areaServed: ["BR", "Worldwide"],
    },
    {
      "@context": "https://schema.org",
      "@type": "Person",
      "@id": `${SITE_URL}/#jean`,
      name: "Jean Carlos Vargas",
      jobTitle: isEn ? "Founder and product engineer" : "Fundador e engenheiro de produto",
      url: `${SITE_URL}/${locale}`,
      worksFor: { "@id": `${SITE_URL}/#organization` },
      sameAs: [
        "https://www.linkedin.com/in/je4ndev/",
        "https://github.com/JE4NVRG",
        "https://x.com/je4ndev",
        "https://play.google.com/store/apps/developer?id=Je4nDev",
        "https://www.npmjs.com/package/worktree-sweeper",
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "JE4NDEV",
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: isEn ? "en" : "pt-BR",
    },
    ...[
      {
        slug: "mepmail",
        name: "MepMail",
        url: "https://mepmail.dev",
        category: "DeveloperApplication",
        description: isEn
          ? "Transactional email infrastructure with a Resend-SDK-compatible API, SMTP and MCP integration powered by Amazon SES."
          : "Infraestrutura de e-mail transacional com API compatível com Resend SDK, SMTP e MCP sobre Amazon SES.",
      },
      {
        slug: "urlpivot",
        name: "URLPivot",
        url: "https://urlpivot.app",
        category: "BusinessApplication",
        description: isEn
          ? "Dynamic links, QR codes and campaign pages whose destinations update without replacing published URLs, with MCP support."
          : "Links dinâmicos, QR codes e páginas de campanha com atualização de destino sem trocar URLs publicadas e suporte a MCP.",
      },
      {
        slug: "elozi",
        name: "Elozi",
        url: "https://elozi.je4ndev.com",
        category: "BusinessApplication",
        description: isEn
          ? "Shared WhatsApp and webchat inbox with an embeddable widget SDK, human handoff and MCP integration."
          : "Caixa compartilhada de WhatsApp e webchat com SDK incorporável, transição para atendimento humano e integração MCP.",
      },
      {
        slug: "archscene",
        name: "ArchScene",
        url: "https://archscene.com",
        category: "DesignApplication",
        description: isEn
          ? "Batch architectural rendering SaaS with credit accounting and review workflows for architecture studios."
          : "SaaS de renderização arquitetônica em lote com créditos e revisão de resultados para escritórios de arquitetura.",
      },
      {
        slug: "fullcommerce360",
        name: "FullCommerce360",
        url: "https://fullcommerce360.com",
        category: "BusinessApplication",
        description: isEn
          ? "Operating system for Mercado Livre sellers combining product research, listing review, orders and stock with human approval."
          : "Sistema operacional para vendedores do Mercado Livre reunindo pesquisa, revisão de anúncios, pedidos e estoque com aprovação humana.",
      },
      {
        slug: "familypoints",
        name: "FamilyPoints",
        url: "https://familypoints.je4ndev.com",
        category: "LifestyleApplication",
        description: isEn
          ? "Personal and shared household workspace for groceries, tasks, bills and family goals."
          : "Espaço pessoal e doméstico compartilhado para compras, tarefas, contas e metas da família.",
      },
      {
        slug: "movero",
        name: "Movero",
        url: "https://movero.je4ndev.com",
        category: "UtilitiesApplication",
        operatingSystem: "Windows",
        description: isEn
          ? "Native Rust and Tauri v2 Windows desktop app for PC-to-PC migration and app relocation with zero cloud, SHA-256 checks and Undo."
          : "App desktop nativo Windows em Rust e Tauri v2 para migração entre PCs e relocação de programas sem nuvem, com SHA-256 e Desfazer.",
      },
      {
        slug: "worktree-sweeper",
        name: "Worktree Sweeper",
        url: "https://sweeper.je4ndev.com",
        category: "DeveloperApplication",
        operatingSystem: "Windows, macOS, Linux",
        description: isEn
          ? "Desktop tray app, JSON CLI and MCP server to safely clean dead AI coding agent worktrees, stale sessions and build caches."
          : "App de bandeja, CLI JSON e servidor MCP para limpar com segurança worktrees mortas, sessões antigas e caches de agentes de IA.",
      },
      {
        slug: "arremata-radar",
        name: "Arremata Radar",
        url: "https://arremataradar.com",
        category: "BusinessApplication",
        operatingSystem: "Web",
        description: isEn
          ? "Real-estate auction intelligence platform consolidating Caixa, Banco do Brasil, PGFN Comprei and PNCP on a satellite price map."
          : "Plataforma de inteligência de leilões imobiliários unificando Caixa, Banco do Brasil, PGFN Comprei e PNCP em mapa satélite.",
      },
    ].map((product) => ({
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      "@id": `${SITE_URL}/#product-${product.slug}`,
      name: product.name,
      url: product.url,
      applicationCategory: product.category,
      operatingSystem: "operatingSystem" in product ? product.operatingSystem : "Web",
      description: product.description,
      creator: { "@id": `${SITE_URL}/#organization` },
      publisher: { "@id": `${SITE_URL}/#organization` },
    })),
  ];
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: RouteParams;
}) {
  const { locale } = await params;
  if (!SUPPORTED_LOCALES.includes(locale as Locale)) notFound();

  const activeLocale = locale as Locale;

  return (
    <html
      lang={activeLocale === "pt" ? "pt-BR" : "en"}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(buildStructuredData(activeLocale)) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-[#050505] font-sans text-white antialiased`}
        suppressHydrationWarning
      >
        <LanguageProvider locale={activeLocale}>
          <PortfolioAnalytics locale={activeLocale} />
          <UmamiAnalytics />
          <Navbar />
          {children}
          <Footer />
          <EloziChat
            key={activeLocale}
            locale={activeLocale}
            apiOrigin="https://elozi.je4ndev.com"
            tenantId="499f0367-4860-4fd1-98b3-3b1c90883a2f"
            channelId="9266559b-cf66-4c0c-bca6-7edb7278624b"
            whatsappUrl={COMPANY.whatsappUrl}
          />
        </LanguageProvider>
      </body>
    </html>
  );
}
