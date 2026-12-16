import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { MCP_PRODUCTS, MCP_SECTION_COPY } from "@/data/mcp-products";
import type { Locale } from "@/i18n";

/**
 * Pure static Server Component showcasing JE4NDEV's live MCP-enabled products.
 * Renders zero client JavaScript while exposing crawlable links to live docs,
 * product domains, case studies and the MCP architecture playbook.
 */
export function McpProducts({ locale }: { locale: Locale }) {
  const copy = MCP_SECTION_COPY[locale];

  return (
    <section
      id="mcp"
      aria-labelledby="mcp-heading"
      className="relative border-t border-white/[0.05] py-24"
    >
      <div className="mx-auto max-w-7xl px-6">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-300/85">
          {copy.eyebrow}
        </p>
        <h2
          id="mcp-heading"
          className="mt-3 max-w-3xl text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl"
        >
          {copy.heading}
        </h2>
        <p className="mt-4 max-w-3xl text-base leading-7 text-zinc-400 sm:text-lg">
          {copy.subtitle}
        </p>

        <ul className="mt-10 grid gap-5 md:grid-cols-2">
          {MCP_PRODUCTS.map((product) => (
            <li key={product.slug}>
              <article className="flex h-full flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0a0a0a]/85 p-6 transition-colors hover:border-cyan-300/30">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-xl font-semibold tracking-tight text-white">
                      {product.name}
                    </h3>
                    <span className="rounded-full border border-cyan-300/20 bg-cyan-400/[0.06] px-3 py-1 font-mono text-[11px] text-cyan-200">
                      {product.scopeBadge[locale]}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-zinc-300">
                    {product.summary[locale]}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/[0.06] pt-4 text-sm">
                  {product.externalLinks.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-1.5 font-mono text-xs text-cyan-200 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                    >
                      {link.label[locale]}
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  ))}
                  <Link
                    href={`/${locale}/projects/${product.slug}`}
                    className="inline-flex min-h-11 items-center gap-1.5 text-xs font-medium text-zinc-300 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                  >
                    {copy.caseLinkPrefix} {product.name}
                    <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </li>
          ))}
        </ul>

        <div className="mt-8">
          <Link
            href={copy.playbookHref}
            className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[#d8caa9] transition-colors hover:text-white hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            {copy.playbookLabel}
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
