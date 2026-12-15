import type { Project } from "@/types/project";

/** Worktree Sweeper is a live developer utility (desktop + CLI + MCP) built by JE4NDEV. */
export const worktreeSweeperProject: Project = {
  slug: "worktree-sweeper",
  title: "Worktree Sweeper",
  description: {
    pt: "App de bandeja nativo, CLI JSON e servidor MCP para limpar com segurança worktrees Git órfãs, sessões antigas e caches pesados de agentes de IA.",
    en: "Native system-tray app, JSON CLI and MCP server for safely reclaiming disk space from orphaned Git worktrees, stale AI agent sessions and heavy build caches.",
  },
  shortDescription: {
    pt: "Higiene segura de disco para quem usa Claude Code, Cursor, Codex, Antigravity e Hermes — com trava de PID ativo, checagem de PR no GitHub e Lixeira.",
    en: "Safe disk hygiene for Claude Code, Cursor, Codex, Antigravity and Hermes users — with live PID locks, GitHub PR merge checks and Recycle Bin safety.",
  },
  longDescription: {
    pt: "O Worktree Sweeper é um utilitário de engenharia desenvolvido pela JE4NDEV em Rust, Tauri v2 e React para um problema real do desenvolvimento assistido por IA: dezenas de gigabytes acumulados em worktrees abandonadas, sessões de agentes e pastas node_modules/target esquecidas. Ele funciona em três superfícies — app de bandeja com raio-X por item, CLI headless em JSON (`npx worktree-sweeper`) e servidor MCP com fluxo de confirmação em duas etapas (`scan` → `plan` → `clean`). Antes de remover qualquer item, verifica processos vivos, branches permanentes, alterações não commitadas e status de merge no GitHub, enviando arquivos para a Lixeira por padrão.",
    en: "Worktree Sweeper is a developer utility engineered by JE4NDEV in Rust, Tauri v2 and React for a daily AI-assisted coding bottleneck: gigabytes silently lost to orphaned Git worktrees, stale agent sessions and forgotten node_modules/target folders. It ships across three surfaces — a system-tray app with Item X-Ray, a JSON CLI (`npx worktree-sweeper`) and an MCP server enforcing a 2-step safety gate (`scan` → `plan` → `clean`). Before deleting anything, it checks live PIDs, permanent branches, uncommitted Git work and GitHub PR merge status, moving targets to Trash / Recycle Bin by default.",
  },
  status: "live",
  role: "own-product",
  audience: ["developers", "ai-agent-builders", "engineering-teams"],
  proofLevel: "public-live",
  visualKind: "product-screenshot",
  scope: {
    pt: "Produto próprio · App multiplataforma (Rust/Tauri), CLI npm e servidor MCP.",
    en: "Own product · Cross-platform desktop app (Rust/Tauri), npm CLI and MCP server.",
  },
  dateRange: { pt: "2026 - Presente", en: "2026 - Present" },
  category: "Developer Tooling",
  tags: ["desktop", "cli", "mcp", "ai", "rust", "devtools", "saas"],
  technologies: ["Rust", "Tauri v2", "React", "TypeScript", "MCP", "Cloudflare Workers"],
  problem: {
    pt: "Agentes de código criam worktrees, logs e caches pesados em várias pastas do sistema; limpar na mão arrisca apagar trabalho não commitado ou sessões em execução.",
    en: "AI coding agents scatter worktrees, session logs and heavy build caches across disk; manual cleanup risks wiping uncommitted work or live agent sessions.",
  },
  solution: {
    pt: "Scanner multi-agente com classificação de risco, raio-X do conteúdo, proteção automática de PIDs e branches permanentes, além de CLI JSON e servidor MCP para automação auditável.",
    en: "A multi-agent scanner with risk classification, Item X-Ray inspection, automatic live-PID and permanent-branch locks, plus a JSON CLI and MCP server for auditable automation.",
  },
  deliveryRecord: {
    responsibility: {
      pt: "Produto completo pela JE4NDEV: scanner Rust, UI Tauri v2/React em EN/PT/ES, CLI publicada no npm, servidor MCP, site público e API de licenças Ed25519.",
      en: "Complete product by JE4NDEV: Rust scanner core, EN/PT/ES Tauri v2/React UI, published npm CLI, MCP server, public website and Ed25519 license API.",
    },
    architecture: {
      pt: "Core nativo em Rust + Tauri v2 + React, pacotes para Windows/Linux/macOS distribuídos em R2, CLI npm (`worktree-sweeper`) e backend Cloudflare Worker + D1.",
      en: "Native Rust + Tauri v2 + React core, Windows/Linux/macOS installers distributed via R2, npm CLI (`worktree-sweeper`) and a Cloudflare Worker + D1 licensing backend.",
    },
    currentState: {
      pt: "No ar em sweeper.je4ndev.com com instaladores multiplataforma, CLI publicada no npm e integração MCP ativa para agentes de código.",
      en: "Live at sweeper.je4ndev.com with cross-platform installers, published npm CLI and active MCP integration for coding agents.",
    },
    limitations: {
      pt: "A limpeza nunca contorna travas de processo ativo ou alterações não commitadas sem confirmação explícita. O case descreve o produto publicado sem alegar volume de usuários ou receita.",
      en: "Cleanup never overrides live-process or uncommitted-change locks without explicit confirmation. This case describes the shipped product without claiming user counts or revenue.",
    },
  },
  metrics: [
    { value: "App + CLI + MCP", label: { pt: "Três superfícies integradas", en: "Three integrated surfaces" }, color: "cyan", verified: true },
    { value: "2-step", label: { pt: "Confirmação segura via MCP", en: "MCP safety gate" }, color: "green", verified: true },
    { value: "Win · Mac · Linux", label: { pt: "Instaladores nativos", en: "Native installers" }, color: "purple", verified: true },
    { value: "Rust + Tauri", label: { pt: "Scanner rápido local", en: "Fast local scanner" }, color: "pink", verified: true },
  ],
  links: {
    live: "https://sweeper.je4ndev.com",
  },
  primaryCta: "live",
  image: "/projects/captures/worktree-sweeper-home-latest.png",
  gallery: [
    {
      src: "/projects/captures/worktree-sweeper-guard.png",
      title: { pt: "Trava contra perda de código", en: "Uncommitted changes guard" },
      description: {
        pt: "Modal de confirmação alerta explicitamente quando uma worktree selecionada tem alterações Git não commitadas.",
        en: "Confirmation modal explicitly warns whenever a selected worktree contains uncommitted Git changes.",
      },
    },
  ],
  assetReview: {
    status: "approved",
    sourceUrl: "https://sweeper.je4ndev.com",
    reviewedAt: "2026-12-15",
    note: {
      pt: "Capturas reais do Worktree Sweeper em workspace de demonstração sanitizado (acme-storefront), mostrando Item X-Ray e alerta de proteção de alterações.",
      en: "Real Worktree Sweeper captures on a sanitized demonstration workspace (acme-storefront), showing Item X-Ray and the uncommitted-changes guard.",
    },
  },
  gradient: "from-cyan-600/20 via-sky-600/10 to-indigo-500/20",
  featured: false,
  casePriority: 7,
};
