"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Github } from "lucide-react";
import { BrandLogo } from "@/components/brand/brand-logo";
import { COMPANY } from "@/data/company";
import { btnNavGhost, btnPrimary } from "@/components/ui/button-classes";
import { useTranslation } from "@/i18n";
import { localizedPath } from "@/i18n/localized-path";

const navLinks = [
  { key: "work" as const, href: "#work" },
  { key: "services" as const, href: "#services" },
  { key: "about" as const, href: "#about" },
  { key: "contact" as const, href: "#contact" },
];

export function Navbar() {
  const { t, locale, alternatePath, toggleLocale } = useTranslation();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const localeRoot = `/${locale}`;
  const nextLocale = locale === "en" ? "pt" : "en";
  const resolvedAlternatePath = alternatePath ?? localizedPath(pathname || localeRoot, nextLocale);
  const nextHrefLang = locale === "en" ? "pt-BR" : "en-US";
  const handleLocaleLinkClick = useCallback(
    (event: React.MouseEvent<HTMLAnchorElement>) => {
      if (
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        event.button !== 0
      ) {
        return;
      }
      event.preventDefault();
      toggleLocale();
    },
    [toggleLocale],
  );
  const githubLabel = locale === "pt"
    ? "GitHub de Jean (abre em nova aba)"
    : "Jean's GitHub (opens in a new tab)";
  const anchorPrefix = pathname === localeRoot ? "" : localeRoot;
  const contactPageHref = locale === "pt" ? "/pt/contato" : "/en/contact";
  const resolveHref = useCallback(
    (href: string) => `${anchorPrefix}${href}`,
    [anchorPrefix],
  );

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 50);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const closeMobile = useCallback(() => setMobileOpen(false), []);

  // Keyboard contract for the mobile overlay: Escape closes it and returns
  // focus to the trigger, Tab stays inside the panel, and the rest of the page
  // is removed from the tab order and the accessibility tree while open.
  // Without this, a keyboard user could tab into hero CTAs painted behind the
  // overlay and had no Escape exit.
  useEffect(() => {
    if (!mobileOpen) return;
    const panel = panelRef.current;
    if (!panel) return;
    const panelEl: HTMLDivElement = panel;

    const focusables = () =>
      Array.from(
        panelEl.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter(el => el.offsetParent !== null);

    const first = focusables()[0];
    first?.focus({ preventScroll: true });

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setMobileOpen(false);
        triggerRef.current?.focus({ preventScroll: true });
        return;
      }
      if (event.key !== "Tab") return;
      const items = focusables();
      if (items.length === 0) return;
      const firstItem = items[0];
      const lastItem = items[items.length - 1];
      const active = document.activeElement as HTMLElement | null;
      if (event.shiftKey && (active === firstItem || !panelEl.contains(active))) {
        event.preventDefault();
        lastItem.focus();
      } else if (!event.shiftKey && (active === lastItem || !panelEl.contains(active))) {
        event.preventDefault();
        firstItem.focus();
      }
    }

    const main = document.querySelector("main");
    const footer = document.querySelector("footer");
    const prevMainInert = main?.getAttribute("inert") ?? null;
    const prevFooterInert = footer?.getAttribute("inert") ?? null;
    main?.setAttribute("inert", "");
    footer?.setAttribute("inert", "");
    document.addEventListener("keydown", onKeyDown, true);
    return () => {
      document.removeEventListener("keydown", onKeyDown, true);
      if (prevMainInert === null) main?.removeAttribute("inert");
      else main?.setAttribute("inert", prevMainInert);
      if (prevFooterInert === null) footer?.removeAttribute("inert");
      else footer?.setAttribute("inert", prevFooterInert);
    };
  }, [mobileOpen]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled || mobileOpen
            ? "bg-[#050505]/90 backdrop-blur-xl border-b border-white/5"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto max-w-7xl flex items-center justify-between px-6 py-4">
          <Link
            href={localeRoot}
            className="group flex min-h-11 items-center"
            onClick={closeMobile}
          >
            <span className="sr-only">JE4NDEV</span>
            <BrandLogo className="transition-opacity duration-200 group-hover:opacity-70" />
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-4 lg:gap-7">
            {navLinks.filter(l => l.key !== "contact").map((link) => (
              <Link
                key={link.key}
                href={resolveHref(link.href)}
                className="text-sm text-zinc-400 hover:text-white transition-colors"
              >
                {t.nav[link.key]}
              </Link>
            ))}

            <div className="w-px h-4 bg-white/10" />

            <a
              href={COMPANY.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={githubLabel}
              data-analytics-event="portfolio-navigation-click"
              data-cta="navbar-github"
              className="inline-flex min-h-11 items-center gap-2 rounded-full px-2 text-sm text-zinc-300 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <Github size={18} aria-hidden="true" />
              GitHub
            </a>

            <a
              href={resolvedAlternatePath}
              hrefLang={nextHrefLang}
              onClick={handleLocaleLinkClick}
              className={btnNavGhost}
              aria-label={t.nav.toggleLanguage}
            >
              {locale === "en" ? "EN | PT" : "PT | EN"}
            </a>

            <Link
              href={contactPageHref}
              data-analytics-event="portfolio-navigation-click"
              data-cta="navbar-contact"
              className={btnPrimary}
            >
              {t.nav.contact}
            </Link>
          </div>

          {/* Mobile hamburger / close */}
          <div className="flex items-center gap-1 md:hidden">
            <a
              href={COMPANY.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={githubLabel}
              title={githubLabel}
              data-analytics-event="portfolio-navigation-click"
              data-cta="navbar-mobile-github"
              className="relative z-50 inline-flex h-11 w-11 items-center justify-center rounded-lg text-zinc-300 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Github size={21} aria-hidden="true" />
            </a>
          <button
            ref={triggerRef}
            type="button"
            className="md:hidden relative z-50 flex h-11 w-11 items-center justify-center rounded-lg text-zinc-400 transition-colors hover:text-white"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
          >
            <div className="flex flex-col items-center justify-center gap-[5px]">
              <span
                className={`block h-[2px] w-5 rounded-full bg-current transition-all duration-300 ${
                  mobileOpen ? "translate-y-[7px] rotate-45" : ""
                }`}
              />
              <span
                className={`block h-[2px] w-5 rounded-full bg-current transition-all duration-300 ${
                  mobileOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`block h-[2px] w-5 rounded-full bg-current transition-all duration-300 ${
                  mobileOpen ? "-translate-y-[7px] -rotate-45" : ""
                }`}
              />
            </div>
          </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-200 motion-reduce:transition-none"
            onClick={closeMobile}
          />

          {/* Menu panel */}
          <div
            id="mobile-navigation"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={t.nav.menuLabel}
            className="absolute top-0 right-0 h-full w-full max-w-sm bg-[#0a0a0a]/95 backdrop-blur-xl border-l border-white/5 shadow-2xl transition-transform duration-200 motion-reduce:transition-none"
          >
            <div className="flex flex-col px-8 pt-24 pb-8 h-full">
              {/* Nav links */}
              <div className="flex flex-col gap-1">
                {navLinks.map((link, i) => (
                  <div key={link.key}>
                    <Link
                      href={resolveHref(link.href)}
                      onClick={closeMobile}
                      className="group flex items-center gap-3 rounded-xl px-4 py-4 text-lg font-medium text-zinc-300 transition-colors hover:bg-white/[0.04] hover:text-white"
                    >
                      <span className="font-mono text-xs text-zinc-400">
                        0{i + 1}
                      </span>
                      {t.nav[link.key]}
                    </Link>
                  </div>
                ))}
              </div>

              {/* Divider */}
              <div className="my-6 h-px bg-white/[0.06]" />

              {/* Language toggle */}
              <a
                href={resolvedAlternatePath}
                hrefLang={nextHrefLang}
                onClick={(event) => {
                  closeMobile();
                  handleLocaleLinkClick(event);
                }}
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-zinc-400 transition-colors hover:bg-white/[0.04] hover:text-white"
              >
                <span className="text-xs font-mono">
                  {locale === "en" ? "EN" : "PT"}
                </span>
                {t.nav.switchLanguage}
              </a>

              {/* Spacer */}
              <div className="flex-1" />

              {/* CTA */}
              <div>
                <Link
                  href={contactPageHref}
                  onClick={closeMobile}
                  data-analytics-event="portfolio-navigation-click"
                  data-cta="mobile-menu-contact"
                  className={`${btnPrimary} w-full`}
                >
                  {t.nav.contact}
                </Link>
              </div>

              {/* Direct email hint */}
              <a
                href={`mailto:${COMPANY.email}`}
                data-analytics-event="lead-cta-click"
                data-cta="mobile-menu-email"
                data-offer="diagnosis-first-milestone"
                className="mt-4 text-center text-xs text-zinc-400 transition-colors hover:text-zinc-200"
              >
                {COMPANY.email}
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
