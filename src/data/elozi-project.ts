import type { Project } from "@/types/project";

/**
 * Elozi is the current product surface for what the catalogue used to describe
 * as "MepChat" (an MVP case with a 404 repository). It is live, public and
 * marketed, so it replaces that stale entry instead of sitting beside it.
 */
export const eloziProject: Project = {
  slug: "elozi",
  title: "Elozi",
  description: {
    en: "Shared inbox where people and agents answer WhatsApp together.",
    pt: "Caixa de atendimento compartilhada no WhatsApp entre pessoas e agentes.",
  },
  shortDescription: {
    en: "Bring the company WhatsApp and the team into one inbox. Connect your own agent over MCP or use the platform AI, with permissions you define.",
    pt: "Reúna o WhatsApp da empresa e a equipe em uma caixa só. Conecte seu próprio agente por MCP ou use a IA da plataforma, com permissões definidas por você.",
  },
  longDescription: {
    en: "Elozi gathers the company WhatsApp and the support team in a single shared inbox. Channels, agents and models are configured per workspace: a human team can work without any AI enabled, or connect a third-party agent over MCP and keep its personality and memory. The product exposes plans, an FAQ and a public sign-up. It is the evolution of the earlier white-label MepChat reference, not a rename of it.",
    pt: "A Elozi reúne o WhatsApp da empresa e a equipe de atendimento em uma caixa compartilhada. Canais, agentes e modelos são configurados por workspace: a equipe humana pode trabalhar sem nenhuma IA ligada, ou conectar um agente de terceiros por MCP mantendo sua personalidade e memória. O produto publica planos, FAQ e cadastro. É a evolução da referência white-label anterior, o MepChat, não um simples rename.",
  },
  status: "live",
  role: "own-product",
  audience: ["pequenos-negocios", "times-de-atendimento", "operacoes-whatsapp"],
  proofLevel: "public-demo",
  visualKind: "product-screenshot",
  scope: { en: "Own product · Shared service inbox", pt: "Produto próprio · Caixa de atendimento compartilhada" },
  dateRange: { en: "2026 - Present", pt: "Desde 2026" },
  category: "AI Support Platform",
  tags: ["whatsapp", "atendimento", "agentes", "mcp", "saas"],
  technologies: ["Next.js", "TypeScript", "PostgreSQL", "MCP"],
  problem: {
    en: "A company WhatsApp usually ends up on one person's phone. When the team grows, nobody knows who is answering, what was already done or how to hand a conversation over without losing the history.",
    pt: "O WhatsApp da empresa costuma acabar no celular de uma pessoa. Quando o time cresce, ninguém sabe quem está respondendo, o que já foi feito nem como passar a conversa adiante sem perder o histórico.",
  },
  solution: {
    en: "One shared inbox for the company channel, with people and agents as first-class participants and permissions set per workspace.",
    pt: "Uma caixa compartilhada para o canal da empresa, com pessoas e agentes como participantes de primeira classe e permissões definidas por workspace.",
  },
  deliveryRecord: {
    responsibility: {
      en: "A public product for shared customer service with human agents, platform AI and third-party agents connected over MCP.",
      pt: "Um produto público de atendimento compartilhado com atendentes humanos, IA da plataforma e agentes de terceiros conectados por MCP.",
    },
    architecture: {
      en: "The public product organizes channels, agents and models per workspace, with permissions chosen by the account owner and plans that scale with the team.",
      pt: "O produto público organiza canais, agentes e modelos por workspace, com permissões escolhidas pelo dono da conta e planos que acompanham o tamanho da equipe.",
    },
    currentState: {
      en: "The public site at elozi.je4ndev.com presents channels, agents, plans, an FAQ and a working sign-up flow.",
      pt: "O site público em elozi.je4ndev.com apresenta canais, agentes, planos, FAQ e um fluxo de cadastro funcional.",
    },
    limitations: {
      en: "The public pages demonstrate the offer and the sign-up. They do not establish customer volume, revenue or that every channel integration is available on every plan.",
      pt: "As páginas públicas demonstram a oferta e o cadastro. Não comprovam volume de clientes, faturamento, nem que toda integração de canal esteja disponível em todos os planos.",
    },
  },
  metrics: [
    { value: "1", label: { en: "Shared inbox per company channel", pt: "Caixa compartilhada por canal da empresa" }, color: "purple", verified: true },
    { value: "MCP", label: { en: "Third-party agent connection", pt: "Conexão de agente de terceiros" }, color: "cyan", verified: true },
    { value: "0", label: { en: "AI required for the team to work", pt: "IA exigida para a equipe trabalhar" }, color: "green", verified: true },
  ],
  links: {
    live: "https://elozi.je4ndev.com",
  },
  primaryCta: "live",
  casePriority: 10,
  image: "/projects/captures/elozi-home-latest.png",
  assetReview: {
    status: "approved",
    sourceUrl: "https://elozi.je4ndev.com",
    reviewedAt: "2026-11-28",
    note: {
      en: "Public landing page captured at 1600x1000 on 2026-11-28. It presents the shared inbox, channels, agents and plans; the sign-up flow was not exercised.",
      pt: "Landing page pública capturada em 1600x1000 em 28/11/2026. Apresenta a caixa compartilhada, canais, agentes e planos; o cadastro não foi exercitado.",
    },
  },
  gradient: "from-emerald-900 to-teal-900",
  featured: false,
};
