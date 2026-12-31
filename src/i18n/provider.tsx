"use client";

import {
  createContext,
  useCallback,
  useEffect,
  type ReactNode,
} from "react";
import { useRouter, usePathname } from "next/navigation";
import { en } from "./translations/en";
import { localizedPath } from "./localized-path";
import { pt } from "./translations/pt";
import type { Translations } from "./translations/en";

export type Locale = "en" | "pt";

interface LanguageContextValue {
  locale: Locale;
  t: Translations;
  alternatePath?: string;
  toggleLocale: () => void;
}

export const LanguageContext = createContext<LanguageContextValue>({
  locale: "pt",
  t: pt as unknown as Translations,
  alternatePath: "/en",
  toggleLocale: () => {},
});

const translations = { en, pt } as unknown as Record<Locale, Translations>;

/**
 * LanguageProvider — receives the canonical locale from the URL segment
 * (pre-rendered by the server) and exposes a toggle that switches by
 * REPLACING the locale prefix in the pathname and pushing the new URL.
 *
 * This is the SEO-correct setup: every URL is locale-specific, server-rendered
 * in that locale, indexable separately by Google/Bing. The old localStorage
 * approach kept the same URL and switched JS state — which Google never sees,
 * so the EN version was invisible to search engines.
 */
export function LanguageProvider({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();

  // Persist user preference in cookie so the middleware respects it on
  // subsequent bare visits to "/".
  useEffect(() => {
    try {
      // 1 year expiry, root path, SameSite=Lax so same-site nav reads it back.
      document.cookie = `NEXT_LOCALE=${locale}; Path=/; Max-Age=31536000; SameSite=Lax`;
    } catch {
      /* cookie write may fail in private mode — locale still works for current session */
    }
  }, [locale]);

  const nextLocale: Locale = locale === "en" ? "pt" : "en";
  const alternatePath = localizedPath(pathname || `/${locale}`, nextLocale);

  const toggleLocale = useCallback(() => {
    const next: Locale = locale === "en" ? "pt" : "en";
    // Service pages can have different PT/EN slugs. Prefer their canonical alternate.
    const hreflang = next === "en" ? "en-US" : "pt-BR";
    const alternate = document.querySelector<HTMLLinkElement>(`link[rel="alternate"][hreflang="${hreflang}"]`);
    // Keep the visitor where they were: section anchors (#contact, #work) and
    // any tracking query survive the switch, so a mid-page contact intent is
    // not reset to the hero.
    const target = localizedPath(pathname, next, alternate?.href);
    const search = typeof window === "undefined" ? "" : window.location.search;
    const hash = typeof window === "undefined" ? "" : window.location.hash;
    router.push(`${target}${search}${hash}`);
  }, [locale, pathname, router]);

  return (
    <LanguageContext.Provider
      value={{ locale, t: translations[locale], alternatePath, toggleLocale }}
    >
      {children}
    </LanguageContext.Provider>
  );
}
