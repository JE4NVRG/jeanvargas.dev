import type { NextConfig } from "next";

const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
];

const nextConfig: NextConfig = {
  allowedDevOrigins: ["127.0.0.1"],
  output: "standalone",
  poweredByHeader: false,
  images: {
    qualities: [65, 75],
    minimumCacheTTL: 60 * 60 * 24 * 30,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "avatars.githubusercontent.com",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
      {
        source: "/videos/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/projects/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
  /**
   * Permanent 301 redirects from the old non-localized URLs to the
   * default-locale (`/en`) ones. This preserves the SEO juice Google has
   * already accumulated on `/projects/[slug]` — those 11 URLs we submitted
   * manually today were already in the priority crawl queue. Without the
   * redirect, Googlebot would see 404 and drop them from the index.
   *
   * The default destination is `/en` because:
   *   - `/en` is the global x-default in our sitemap;
   *   - Brazilians who land via redirect can use the PT|EN toggle in the
   *     navbar (which sets the NEXT_LOCALE cookie and pushes them to /pt).
   *   - Middleware-based geo-redirect cannot be applied to `next.config`
   *     redirects (they're static path → path rules, no header inspection).
   *
   * For the bare home `/` we let the middleware handle it (geo-aware),
   * so we don't add a redirect rule for `/` here.
   */
  async redirects() {
    return [
      {
        source: "/projects/:slug((?!.*\\.).*)",
        destination: "/en/projects/:slug",
        permanent: true,
      },
      {
        source: "/terms",
        destination: "/en/termos",
        permanent: true,
      },
      {
        source: "/privacy",
        destination: "/en/privacidade",
        permanent: true,
      },
      {
        source: "/en/terms",
        destination: "/en/termos",
        permanent: true,
      },
      {
        source: "/en/privacy",
        destination: "/en/privacidade",
        permanent: true,
      },
      {
        source: "/pt/terms",
        destination: "/pt/termos",
        permanent: true,
      },
      {
        source: "/pt/privacy",
        destination: "/pt/privacidade",
        permanent: true,
      },
      {
        source: "/:locale(pt|en)/projects/gestaoml",
        destination: "/:locale/projects/fullcommerce360",
        permanent: true,
      },
      {
        source: "/projects/gestaoml",
        destination: "/en/projects/fullcommerce360",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
