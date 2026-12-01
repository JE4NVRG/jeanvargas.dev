import { NextResponse, type NextRequest } from "next/server";

const SUPPORTED_LOCALES = ["pt", "en"] as const;
const DEFAULT_LOCALE = "en";
const LOCALE_COOKIE = "NEXT_LOCALE";

type Locale = (typeof SUPPORTED_LOCALES)[number];

function adminKeyFromHeader(header: string | null): string {
  if (!header) return "";
  if (header.startsWith("Bearer ")) return header.slice(7);
  if (header.startsWith("Basic ")) {
    try {
      const decoded = atob(header.slice(6));
      return decoded.includes(":") ? decoded.slice(decoded.indexOf(":") + 1) : "";
    } catch {
      return "";
    }
  }
  return "";
}

function sameSecret(left: string, right: string): boolean {
  if (!left || !right || left.length !== right.length) return false;
  let diff = 0;
  for (let index = 0; index < left.length; index += 1) {
    diff |= left.charCodeAt(index) ^ right.charCodeAt(index);
  }
  return diff === 0;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // The leads box must answer a real 404, not a 404 UI with a 200 status.
  // Deciding here, before the page streams, is the only point where the
  // response status is still ours to set.
  if (/^\/(?:pt|en)\/admin\/leads\/?$/.test(pathname)) {
    const expected = process.env.PORTFOLIO_LEADS_ADMIN_KEY ?? "";
    const provided = adminKeyFromHeader(request.headers.get("authorization"));
    if (!sameSecret(provided, expected)) {
      return new NextResponse(null, { status: 404, headers: { "x-robots-tag": "noindex, nofollow" } });
    }
  }

  if (
    SUPPORTED_LOCALES.some(
      (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
    )
  ) {
    return NextResponse.next();
  }

  const cookieLocale = request.cookies.get(LOCALE_COOKIE)?.value;
  const headerLocale = parseAcceptLanguage(request.headers.get("accept-language"));
  const locale: Locale =
    (isSupported(cookieLocale) && cookieLocale) ||
    (isSupported(headerLocale) && headerLocale) ||
    DEFAULT_LOCALE;

  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;

  return NextResponse.redirect(url);
}

function parseAcceptLanguage(header: string | null): Locale | null {
  if (!header) return null;

  const entries = header.split(",").map((entry) => entry.trim().split(";")[0]);
  for (const entry of entries) {
    const root = entry.toLowerCase().split("-")[0];
    if (isSupported(root)) return root;
  }

  return null;
}

function isSupported(value: string | undefined | null): value is Locale {
  return value != null && (SUPPORTED_LOCALES as readonly string[]).includes(value);
}

export const config = {
  matcher: [
    "/((?!api|_next|robots\\.txt|sitemap\\.xml|llms\\.txt|favicon\\.ico|favicon-16x16\\.png|favicon-32x32\\.png|apple-touch-icon\\.png|brand-icon\\.svg|je4ndev-logo\\.svg|og-image\\.png|site\\.webmanifest|icon\\.svg|images|projects|videos|media|brand).*)",
  ],
};
