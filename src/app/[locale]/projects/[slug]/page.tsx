import { projects, getProjectBySlug } from "@/data/projects";
import { getProjectSeoDescription } from "@/data/project-seo";
import { CaseStudy } from "@/components/projects/case-study";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import type { Locale } from "@/i18n";

interface Props {
  params: Promise<{ slug: string; locale: Locale }>;
}

const SITE_URL = "https://je4ndev.com";
const SUPPORTED_LOCALES = ["pt", "en"] as const;

export function generateStaticParams() {
  // Cartesian product: 2 locales × current catalog.
  return SUPPORTED_LOCALES.flatMap((locale) =>
    projects.map((p) => ({ locale, slug: p.slug }))
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, locale } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  const isEn = locale === "en";
  const title = project.slug === "nora"
    ? (isEn ? "Nora: Custom AI website assistant | JE4NDEV" : "Nora: Assistente de IA para sites | JE4NDEV")
    : `${project.title} | JE4NDEV`;
  const description = getProjectSeoDescription(project.slug, locale);
  const url = `${SITE_URL}/${locale}/projects/${slug}`;
  const ogImage = project.image
    ? `${SITE_URL}${project.image}`
    : `${SITE_URL}/og-image.png`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        "pt-BR": `${SITE_URL}/pt/projects/${slug}`,
        "en-US": `${SITE_URL}/en/projects/${slug}`,
        "x-default": `${SITE_URL}/en/projects/${slug}`,
      },
    },
    keywords: [
      project.title,
      project.category,
      ...project.technologies.slice(0, 6),
      "je4ndev",
      "JE4NDEV",
      isEn ? "product engineering" : "engenharia de produto",
    ],
    openGraph: {
      title,
      description,
      url,
      siteName: "JE4NDEV",
      type: "article",
      locale: isEn ? "en_US" : "pt_BR",
      alternateLocale: isEn ? ["pt_BR"] : ["en_US"],
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${project.title} — ${project.category}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug, locale } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const projectUrl = `${SITE_URL}/${locale}/projects/${slug}`;
  const ogImage = project.image
    ? `${SITE_URL}${project.image}`
    : `${SITE_URL}/og-image.png`;
  const isEn = locale === "en";

  const projectJsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      "@id": projectUrl,
      name: project.title,
      headline: project.title,
      url: projectUrl,
      image: ogImage,
      description: getProjectSeoDescription(project.slug, locale),
      inLanguage: isEn ? "en" : "pt-BR",
      keywords: [project.category, ...project.technologies].join(", "),
      creator: {
        "@type": "Organization",
        name: "JE4NDEV",
        url: SITE_URL,
      },
      author: {
        "@type": "Person",
        name: "Jean Carlos Vargas",
        url: SITE_URL,
      },
      ...(project.links.live ? { sameAs: [project.links.live] } : {}),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: isEn ? "Home" : "Início",
          item: `${SITE_URL}/${locale}`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: isEn ? "Projects" : "Projetos",
          item: `${SITE_URL}/${locale}#work`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: project.title,
          item: projectUrl,
        },
      ],
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectJsonLd) }}
      />
      <CaseStudy slug={slug} />
    </>
  );
}
