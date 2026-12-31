/**
 * Standalone SEO metadata catalog for project case-study routes.
 *
 * Contract (editorial, not a search-engine ranking rule):
 * - One entry per project declared in `src/data/projects.ts`, keyed by slug.
 * - Each entry carries a PT and an EN description, aiming for 150-160 JS
 *   characters, so the metadata is a complete sentence instead of the short
 *   card copy used in listings and grids.
 * - Descriptions state project identity plus a meaningful supported
 *   capability/state taken from the project record. Archived, internal and MVP
 *   status is stated honestly; no customer metrics, revenue or availability is
 *   invented.
 * - Unknown slugs are rejected instead of silently falling back to shorter
 *   card copy, so a catalog gap fails loudly in tests and in the route.
 */

export type ProjectSeoLocale = "pt" | "en";

export interface ProjectSeoDescription {
  pt: string;
  en: string;
}

export const PROJECT_SEO_DESCRIPTIONS: Record<string, ProjectSeoDescription> = {
  nora: {
    pt: "Conheça a Nora, assistente de IA da JE4NDEV no site: conversa sobre seu projeto, organiza um briefing e registra contatos no Google Sheets com revisão humana.",
    en: "Explore Nora, JE4NDEV's custom AI website assistant: discuss your project, review a brief and send contact details to private Google Sheets for human follow-up.",
  },
  mepmail: {
    pt: "O MepMail conecta aplicações e agentes ao e-mail transacional por API, SMTP e MCP, com Amazon SES, documentação pública e base open source auto-hospedável.",
    en: "MepMail connects applications and agents to transactional email through API, SMTP and MCP, with Amazon SES, public docs and self-hostable open-source platform.",
  },
  movero: {
    pt: "O Movero é um app Windows nativo em Rust e Tauri v2 para migrar programas, pastas e discos sem nuvem, com verificação SHA-256, rede local E2E e Desfazer.",
    en: "Movero is a native Rust and Tauri v2 Windows app to migrate programs, folders and drives with zero cloud, SHA-256 checks, encrypted LAN transfer and Undo.",
  },
  "worktree-sweeper": {
    pt: "O Worktree Sweeper combina app de bandeja Rust/Tauri, CLI JSON e servidor MCP para limpar worktrees, sessões e caches de IA sem apagar código em aberto.",
    en: "Worktree Sweeper pairs a Rust/Tauri tray app, JSON CLI and MCP server to clean orphaned AI agent worktrees, sessions and caches while guarding live work.",
  },
  nexpanel: {
    pt: "O NexPanel é um SaaS operacional para gestão de clientes: servidores, créditos, ativações, vencimentos, financeiro e permissões de equipe em um só dashboard.",
    en: "NexPanel is an operations SaaS for client lifecycle management: servers, credits, activations, due dates, finance and role-based permissions in one dashboard.",
  },
  "vultrix-3d": {
    pt: "O Vultrix 3D é uma plataforma de gestão para estúdios de impressão 3D: calculadora de custos .3mf e .gcode, taxas de marketplace, margens, estoque e financeiro.",
    en: "Vultrix 3D is a management platform for 3D printing studios: a .3mf and .gcode cost calculator, marketplace fees, margins, inventory and financial control.",
  },
  "hermes-agentes": {
    pt: "O Hermes Agentes é o laboratório interno de operações com agentes da JE4NDEV: perfis por escopo, dispatcher Kanban, permissões de ferramentas e revisão humana.",
    en: "Hermes Agentes is JE4NDEV's internal agent-operations lab: scoped profiles, a Kanban dispatcher, tool permissions and human review. Not a client deployment.",
  },
  archscene: {
    pt: "O ArchScene é um beta público para escritórios de arquitetura: cenas do SketchUp viram renders em lote, com custo em créditos visível antes de cada ação de IA.",
    en: "ArchScene is a public beta for architecture studios: SketchUp scenes become batch renders, with credit cost visible before each AI action and private galleries.",
  },
  "arremata-radar": {
    pt: "O Arremata Radar reúne mais de 23 mil imóveis da Caixa, Banco do Brasil, PGFN Comprei e PNCP em mapa satélite com fotos oficiais, Street View e teto de lance.",
    en: "Arremata Radar unifies 23,000+ Caixa, Banco do Brasil, PGFN Comprei and PNCP properties on a satellite price map with official photos and a bid calculator.",
  },
  "openclaw-gateway": {
    pt: "O OpenClaw Gateway é um gateway privado multi-modelo instalado na infraestrutura do cliente, com endpoint compatível com OpenAI, ferramentas MCP e memória.",
    en: "OpenClaw Gateway is a private multi-model AI gateway deployed to client-owned infrastructure, with an OpenAI-compatible endpoint, MCP tools and memory.",
  },
  elozi: {
    pt: "A Elozi reúne o WhatsApp da empresa e a equipe numa caixa de atendimento compartilhada, com agentes próprios conectados por MCP e permissões por workspace.",
    en: "Elozi brings the company WhatsApp and the support team into a single shared inbox, with your own agents connected over MCP and permissions per workspace.",
  },
  mepchat: {
    pt: "O MepChat é um MVP de 2024: chatbot de WhatsApp com IA para consultas rotineiras e painel de gestão CNPJ, validado como protótipo, não como produto em operação.",
    en: "MepChat is a 2024 MVP: an AI WhatsApp chatbot for routine inquiries with a CNPJ management dashboard, validated as a prototype rather than a running product.",
  },
  familypoints: {
    pt: "O FamilyPoints separa o espaço pessoal privado do espaço compartilhado da casa, para organizar projetos, mercado, tarefas, contas e metas com quem mora junto.",
    en: "FamilyPoints keeps a private personal space apart from the shared household space, to organize projects, groceries, tasks, bills and goals together at home.",
  },
  fullcommerce360: {
    pt: "O FullCommerce360 organiza a rotina do seller no Mercado Livre: pesquisa de margem, preparo do anúncio, aprovação humana para publicar, pedidos e estoque.",
    en: "FullCommerce360 organizes Mercado Livre seller work: compare margins, prepare listings, require human approval to publish, then track orders and stock levels.",
  },
  urlpivot: {
    pt: "O URLPivot mantém link e QR impresso funcionando: mude o destino de um link gerenciado, reúna links em Pages de campanha e acompanhe visualizações e cliques.",
    en: "URLPivot keeps a shared link and printed QR working: change a managed link's destination, group links on campaign Pages, and review its views and clicks.",
  },
  hypefc: {
    pt: "O HypeFC é um case arquivado de dashboard de futebol em tempo real alimentado pela API-Football; o deploy está pausado, então o case aparece sem demo ao vivo.",
    en: "HypeFC is an archived case study of a realtime football dashboard fed by API-Football; its deployment is paused, so the case is shown without a live demo.",
  },
  stopultimate: {
    pt: "O Stop Ultimate é um case arquivado de jogo multiplayer de palavras em português com julgamento por IA; o deploy está pausado, então não há demo ao vivo.",
    en: "Stop Ultimate is an archived case study of a multiplayer Portuguese word game judged by AI; its deployment is paused and no live demo is offered for the game.",
  },
  "alchemix-auditor": {
    pt: "O Alchemix Auditor é um case arquivado de interface de auditoria Solidity construída com Foundry e Echidna; o deploy está pausado e não há demo ao vivo.",
    en: "Alchemix Auditor is an archived case study of a Solidity audit interface built with Foundry and Echidna; its deployment is paused and no live demo is offered.",
  },
  "ethena-scanner": {
    pt: "O Ethena Scanner é um case arquivado de interface de monitoramento de stablecoin e oráculos com alertas; o deploy está pausado e não há demo ao vivo hoje.",
    en: "Ethena Scanner is an archived case study of a stablecoin and oracle monitoring interface with alerts; its deployment is paused, so no live demo is offered.",
  },
  "bounty-hunter-mvp": {
    pt: "O Bounty Hunter é um MVP interno que agrega programas da Immunefi, Code4rena e Sherlock por semana e ranqueia por stack, payout e severidade para nossa rede.",
    en: "Bounty Hunter is an internal MVP that aggregates Immunefi, Code4rena and Sherlock programs weekly and ranks them by stack, payout and severity for our auditors.",
  },
  "modelo-de-site-para-imobiliaria": {
    pt: "Explore o site modelo de imobiliária Vértice Imóveis (marca fictícia): 16 imóveis, filtros de venda/aluguel, tipo, bairro e preço, ficha e painel /admin.",
    en: "Explore Vértice Imóveis, a fictitious-brand real-estate demo website: 16 sample listings, buy/rent, area and price filters, detail pages and /admin panel.",
  },
  "modelo-de-site-para-clinica-odontologica": {
    pt: "Navegue pelo site modelo de clínica odontológica Claritá Odontologia (marca fictícia): 14 tratamentos, antes e depois, equipe, agendamento e painel /admin.",
    en: "Test Claritá Odontologia, a fictitious-brand dental clinic demo site: 14 dedicated treatment pages, before-and-after, team, online booking and /admin panel.",
  },
  "modelo-de-site-para-pizzaria": {
    pt: "Teste o site modelo de pizzaria Forno Nobre (marca fictícia): cardápio, meio a meio, carrinho, entrega por bairro, pedido WhatsApp/PIX, /admin e cozinha.",
    en: "Test Forno Nobre, a fictitious-brand pizzeria demo site: categorized menu, half-and-half builder, cart, delivery fees, WhatsApp/PIX, /admin and kitchen UI.",
  },
  "modelo-de-site-para-reformas": {
    pt: "Conheça o site modelo para reformas Prumo Reformas & Construção (marca fictícia): 14 obras com antes e depois, serviços, orçamento público e painel /admin.",
    en: "Explore Prumo Reformas & Construção, a fictitious-brand renovation demo site: 14 before-and-after projects, services, public quote form and an /admin panel.",
  },
  "modelo-de-site-para-mecanica": {
    pt: "Teste o site modelo para oficina mecânica Box 44 Centro Automotivo (marca fictícia): 8 serviços, agendamento online, consulta de OS por código e /admin.",
    en: "Test Box 44 Centro Automotivo, a fictitious-brand auto repair demo website: 8 automotive services, online booking, work-order tracking by code and /admin.",
  },
};

function isLocale(value: string): value is ProjectSeoLocale {
  return value === "pt" || value === "en";
}

/**
 * Returns the SEO description for a project slug and locale.
 *
 * Throws when the slug is absent from the catalog or the locale entry is
 * empty: a missing key must surface as a hard failure instead of degrading to
 * the short card copy.
 */
export function getProjectSeoDescription(slug: string, locale: ProjectSeoLocale): string {
  if (typeof slug !== "string" || slug.length === 0) {
    throw new Error("getProjectSeoDescription: slug is required");
  }
  if (!isLocale(locale)) {
    throw new Error(`getProjectSeoDescription: unsupported locale "${String(locale)}"`);
  }
  const entry = PROJECT_SEO_DESCRIPTIONS[slug];
  if (!entry) {
    throw new Error(
      `getProjectSeoDescription: no SEO description registered for slug "${slug}"`,
    );
  }
  const description = entry[locale];
  if (typeof description !== "string" || description.trim().length === 0) {
    throw new Error(
      `getProjectSeoDescription: empty "${locale}" SEO description for slug "${slug}"`,
    );
  }
  return description;
}
