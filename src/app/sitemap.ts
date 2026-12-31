import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { serviceOffers } from "@/data/services";
import { getGuide, GUIDE_SLUGS } from "@/data/guides";

const BASE_URL = "https://je4ndev.com";
const LOCALES = ["pt", "en"] as const;
/** Deterministic content-update timestamp; never use new Date() per build. */
export const LAST_CONTENT_UPDATE = "2026-12-31";

/**
 * Sitemap dinamico — agora com rotas SSR localizadas em /pt e /en.
 *
 * As rotas são derivadas dos catálogos de projetos e serviços nos dois idiomas.
 *
 * Por que /en eh x-default: search engines usam x-default como fallback
 * quando o Accept-Language do crawler nao bate com nenhum hreflang. Como
 * a gente quer presenca global maxima, /en e o caminho mais seguro.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const homeEntries = LOCALES.map<MetadataRoute.Sitemap[number]>((locale) => ({
    url: `${BASE_URL}/${locale}`,
    lastModified: LAST_CONTENT_UPDATE,
    changeFrequency: "weekly",
    priority: 1,
    alternates: {
      languages: {
        "pt-BR": `${BASE_URL}/pt`,
        "en-US": `${BASE_URL}/en`,
        "x-default": `${BASE_URL}/en`,
      },
    },
  }));

  const projectHubEntries = LOCALES.map<MetadataRoute.Sitemap[number]>((locale) => ({
    url: `${BASE_URL}/${locale}/projects`,
    lastModified: LAST_CONTENT_UPDATE,
    changeFrequency: "monthly",
    priority: 0.85,
    alternates: {
      languages: {
        "pt-BR": `${BASE_URL}/pt/projects`,
        "en-US": `${BASE_URL}/en/projects`,
        "x-default": `${BASE_URL}/en/projects`,
      },
    },
  }));

  const projectEntries = LOCALES.flatMap((locale) =>
    projects.map<MetadataRoute.Sitemap[number]>((project) => ({
      url: `${BASE_URL}/${locale}/projects/${project.slug}`,
      lastModified: project.assetReview.reviewedAt ?? LAST_CONTENT_UPDATE,
      changeFrequency: "monthly",
      priority: 0.8,
      alternates: {
        languages: {
          "pt-BR": `${BASE_URL}/pt/projects/${project.slug}`,
          "en-US": `${BASE_URL}/en/projects/${project.slug}`,
          "x-default": `${BASE_URL}/en/projects/${project.slug}`,
        },
      },
    }))
  );

  const serviceEntries = serviceOffers.flatMap((offer) =>
    LOCALES.map<MetadataRoute.Sitemap[number]>((locale) => ({
      url: `${BASE_URL}/${locale}/services/${offer.slugs[locale]}`,
      lastModified: LAST_CONTENT_UPDATE,
      changeFrequency: "monthly",
      priority: 0.9,
      alternates: {
        languages: {
          "pt-BR": `${BASE_URL}/pt/services/${offer.slugs.pt}`,
          "en-US": `${BASE_URL}/en/services/${offer.slugs.en}`,
          "x-default": `${BASE_URL}/en/services/${offer.slugs.en}`,
        },
      },
    }))
  );

  const guideEntries = LOCALES.flatMap((locale) => [
    {
      url: `${BASE_URL}/${locale}/guides`,
      lastModified: LAST_CONTENT_UPDATE,
      changeFrequency: "monthly" as const,
      priority: 0.85,
      alternates: {
        languages: {
          "pt-BR": `${BASE_URL}/pt/guides`,
          "en-US": `${BASE_URL}/en/guides`,
          "x-default": `${BASE_URL}/en/guides`,
        },
      },
    },
    ...GUIDE_SLUGS.map<MetadataRoute.Sitemap[number]>((slug) => ({
      url: `${BASE_URL}/${locale}/guides/${slug}`,
      lastModified: getGuide(locale, slug)?.publishedAt ?? LAST_CONTENT_UPDATE,
      changeFrequency: "monthly",
      priority: 0.85,
      alternates: {
        languages: {
          "pt-BR": `${BASE_URL}/pt/guides/${slug}`,
          "en-US": `${BASE_URL}/en/guides/${slug}`,
          "x-default": `${BASE_URL}/en/guides/${slug}`,
        },
      },
    })),
  ]);

  const contactEntries = LOCALES.map<MetadataRoute.Sitemap[number]>((locale) => ({
    url: `${BASE_URL}${locale === "pt" ? "/pt/contato" : "/en/contact"}`,
    lastModified: LAST_CONTENT_UPDATE,
    changeFrequency: "yearly",
    priority: 0.9,
    alternates: {
      languages: {
        "pt-BR": `${BASE_URL}/pt/contato`,
        "en-US": `${BASE_URL}/en/contact`,
        "x-default": `${BASE_URL}/en/contact`,
      },
    },
  }));

  return [...homeEntries, ...projectHubEntries, ...serviceEntries, ...projectEntries, ...guideEntries, ...contactEntries];
}
