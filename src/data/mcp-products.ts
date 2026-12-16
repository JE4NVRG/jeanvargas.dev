import type { Locale } from "@/i18n";

export interface McpProductLink {
  label: Record<Locale, string>;
  href: string;
  external?: boolean;
}

export interface McpProductEntry {
  slug: "mepmail" | "urlpivot" | "elozi" | "worktree-sweeper";
  name: string;
  scopeBadge: Record<Locale, string>;
  summary: Record<Locale, string>;
  externalLinks: readonly McpProductLink[];
}

export const MCP_SECTION_COPY: Record<
  Locale,
  {
    eyebrow: string;
    heading: string;
    subtitle: string;
    caseLinkPrefix: string;
    playbookLabel: string;
    playbookHref: string;
  }
> = {
  en: {
    eyebrow: "MCP · Model Context Protocol",
    heading: "MCP built into live products",
    subtitle:
      "Four of our live products already expose Model Context Protocol (MCP) tools so authorized AI agents can operate under explicit workspace permissions.",
    caseLinkPrefix: "Read case:",
    playbookLabel: "Read the MCP architecture playbook",
    playbookHref: "/en/guides/mcp-ready-product-architecture",
  },
  pt: {
    eyebrow: "MCP · Model Context Protocol",
    heading: "MCP nativo nos produtos em produção",
    subtitle:
      "Quatro produtos próprios em produção já expõem ferramentas Model Context Protocol (MCP) para agentes de IA operarem com permissões explícitas por workspace.",
    caseLinkPrefix: "Ver case:",
    playbookLabel: "Ler o playbook de arquitetura MCP",
    playbookHref: "/pt/guides/mcp-ready-product-architecture",
  },
};

export const MCP_PRODUCTS: readonly McpProductEntry[] = [
  {
    slug: "mepmail",
    name: "MepMail",
    scopeBadge: {
      en: "Transactional email · API + MCP",
      pt: "E-mail transacional · API + MCP",
    },
    summary: {
      en: "Transactional email infrastructure on Amazon SES. Exposes an MCP server alongside its Resend-compatible API and SMTP relay so authorized agents can send and monitor operational emails.",
      pt: "Infraestrutura de e-mail transacional sobre Amazon SES. Expõe servidor MCP junto à API compatível com Resend e relay SMTP para agentes autorizados enviarem e monitorarem e-mails.",
    },
    externalLinks: [
      {
        label: { en: "mepmail.dev", pt: "mepmail.dev" },
        href: "https://mepmail.dev",
        external: true,
      },
      {
        label: { en: "docs.mepmail.dev", pt: "docs.mepmail.dev" },
        href: "https://docs.mepmail.dev",
        external: true,
      },
    ],
  },
  {
    slug: "urlpivot",
    name: "URLPivot",
    scopeBadge: {
      en: "Links & QR · Workspace-scoped MCP",
      pt: "Links e QR · MCP por workspace",
    },
    summary: {
      en: "Dynamic links, reusable QR codes and campaign Pages. Workspace-scoped MCP access lets agents list and create links and change destinations without billing, admin, deletion or DNS permissions.",
      pt: "Links dinâmicos, QR Codes reutilizáveis e Pages de campanha. Acesso MCP com escopo de workspace permite listar e criar links e trocar destinos sem permissões de billing, admin, exclusão ou DNS.",
    },
    externalLinks: [
      {
        label: { en: "urlpivot.app", pt: "urlpivot.app" },
        href: "https://urlpivot.app",
        external: true,
      },
    ],
  },
  {
    slug: "elozi",
    name: "Elozi",
    scopeBadge: {
      en: "WhatsApp & Webchat · Team + MCP",
      pt: "WhatsApp e Webchat · Equipe + MCP",
    },
    summary: {
      en: "Shared WhatsApp and webchat inbox operating live on je4ndev.com. MCP-connected agents collaborate alongside human support teams under workspace permissions and live human takeover.",
      pt: "Inbox compartilhado de WhatsApp e webchat em operação no je4ndev.com. Agentes MCP colaboram com equipes humanas sob permissões do workspace e retomada ao vivo.",
    },
    externalLinks: [
      {
        label: { en: "elozi.je4ndev.com", pt: "elozi.je4ndev.com" },
        href: "https://elozi.je4ndev.com",
        external: true,
      },
    ],
  },
  {
    slug: "worktree-sweeper",
    name: "Worktree Sweeper",
    scopeBadge: {
      en: "Desktop + CLI + 2-step MCP",
      pt: "Desktop + CLI + MCP em 2 etapas",
    },
    summary: {
      en: "Native desktop tray utility, JSON CLI and MCP server for safely inspecting and cleaning orphaned Git worktrees, stale AI agent sessions and heavy build caches with explicit confirmation.",
      pt: "App desktop de bandeja, CLI JSON e servidor MCP para inspecionar e limpar com segurança worktrees Git órfãs, sessões antigas de agentes de IA e caches pesados com confirmação explícita.",
    },
    externalLinks: [
      {
        label: { en: "sweeper.je4ndev.com", pt: "sweeper.je4ndev.com" },
        href: "https://sweeper.je4ndev.com",
        external: true,
      },
    ],
  },
];
