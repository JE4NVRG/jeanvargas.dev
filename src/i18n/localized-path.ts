import { serviceOffers } from "@/data/services";

type Locale = "pt" | "en";

const CROSS_LOCALE_PATH_MAP: Record<string, string> = {
  "/pt/contato": "/en/contact",
  "/en/contact": "/pt/contato",
  ...Object.fromEntries(
    serviceOffers.flatMap((offer) => [
      [`/pt/services/${offer.slugs.pt}`, `/en/services/${offer.slugs.en}`],
      [`/en/services/${offer.slugs.en}`, `/pt/services/${offer.slugs.pt}`],
    ]),
  ),
};

/** Use the server-rendered alternate URL or static bilingual slug map when a translated page has a different slug. */
export function localizedPath(pathname: string, locale: Locale, alternateHref?: string | null): string {
  if (alternateHref) {
    try {
      const alternate = new URL(alternateHref, "https://je4ndev.com");
      if (
        alternate.origin === "https://je4ndev.com" &&
        (alternate.pathname === `/${locale}` || alternate.pathname.startsWith(`/${locale}/`))
      ) {
        return alternate.pathname;
      }
    } catch {
      // Missing or invalid metadata falls back to the static map / prefix behavior.
    }
  }

  const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  const mapped = CROSS_LOCALE_PATH_MAP[normalized];
  if (mapped && (mapped === `/${locale}` || mapped.startsWith(`/${locale}/`))) {
    return mapped;
  }

  if (!/^\/(pt|en)(?=$|\/)/.test(normalized)) return `/${locale}`;
  return normalized.replace(/^\/(pt|en)(?=$|\/)/, `/${locale}`);
}
