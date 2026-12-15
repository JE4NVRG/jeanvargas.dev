export const BLUEPRINT_ARCHETYPES = [
  "niche-saas",
  "spreadsheet-system",
  "code-first-ai",
  "high-clarity-web",
] as const;

export type BlueprintArchetypeId = (typeof BLUEPRINT_ARCHETYPES)[number];

export const BLUEPRINT_CONSTRAINTS = [
  "roles-rls",
  "integrations",
  "sensitive-data",
] as const;

export type BlueprintConstraintId = (typeof BLUEPRINT_CONSTRAINTS)[number];

export type BlueprintLocale = "en" | "pt";

export const HERO_ARCHETYPE_EVENT = "je4ndev:select-archetype";
export const BLUEPRINT_SITE_ORIGIN = "https://je4ndev.com";

export interface BlueprintOption<T extends string> {
  id: T;
  label: string;
  shortLabel: string;
  hint: string;
}

export interface BlueprintDiagramNode {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  title: string;
  subtitle: string;
  tone: "base" | "accent" | "constraint" | "gate";
  active: boolean;
}

export interface BlueprintDiagramEdge {
  from: string;
  to: string;
  label?: string;
  dashed?: boolean;
  active: boolean;
}

export interface AnalogousProof {
  slug: string;
  title: string;
  liveUrl: string;
  casePath: string;
  imageSrc: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
  caption: string;
  whyAnalogous: string;
}

export interface MilestoneBlueprint {
  archetype: BlueprintArchetypeId;
  constraints: BlueprintConstraintId[];
  locale: BlueprintLocale;
  archetypeLabel: string;
  shortChipLabel: string;
  headline: string;
  summary: string;
  paperPrompt: string;
  paperPillars: readonly [string, string, string];
  engineeringCall: {
    mode: string;
    rationale: string;
  };
  inScope: string[];
  outOfScope: string[];
  technicalQuestions: readonly [string, string, string, string, string];
  analogousProof: AnalogousProof;
  diagram: {
    nodes: BlueprintDiagramNode[];
    edges: BlueprintDiagramEdge[];
  };
  canonicalPath: string;
}

type LocalizedText = Record<BlueprintLocale, string>;

interface ArchetypeSeed {
  id: BlueprintArchetypeId;
  label: LocalizedText;
  shortLabel: LocalizedText;
  hint: LocalizedText;
  headline: LocalizedText;
  summary: LocalizedText;
  paperPrompt: LocalizedText;
  paperPillars: Record<BlueprintLocale, readonly [string, string, string]>;
  engineeringCall: {
    mode: LocalizedText;
    rationale: LocalizedText;
  };
  baseInScope: Record<BlueprintLocale, readonly string[]>;
  baseOutOfScope: Record<BlueprintLocale, readonly string[]>;
  technicalQuestions: Record<BlueprintLocale, readonly [string, string, string, string, string]>;
  proof: {
    slug: string;
    title: string;
    liveUrl: string;
    imageSrc: (locale: BlueprintLocale) => string;
    imageWidth: number;
    imageHeight: number;
    imageAlt: LocalizedText;
    caption: LocalizedText;
    whyAnalogous: LocalizedText;
  };
  coreNodes: {
    entryTitle: LocalizedText;
    entrySubtitle: LocalizedText;
    engineTitle: LocalizedText;
    engineSubtitle: LocalizedText;
    dataTitle: LocalizedText;
    dataSubtitle: LocalizedText;
    deliveryTitle: LocalizedText;
    deliverySubtitle: LocalizedText;
  };
}

const ARCHETYPE_SEEDS: Record<BlueprintArchetypeId, ArchetypeSeed> = {
  "niche-saas": {
    id: "niche-saas",
    label: {
      en: "Domain Expertise -> Own SaaS",
      pt: "Conhecimento de Nicho -> SaaS Próprio",
    },
    shortLabel: {
      en: "Niche -> SaaS",
      pt: "Nicho -> SaaS",
    },
    hint: {
      en: "Turn a proven service or workflow into a recurring software product.",
      pt: "Transformar um método ou serviço validado em produto recorrente.",
    },
    headline: {
      en: "First testable SaaS slice built for early paying users",
      pt: "Primeiro slice de SaaS testável para os primeiros usuários pagantes",
    },
    summary: {
      en: "Cut the idea down to one complete core workflow, clean account boundaries, and real preview deploys so you validate demand before funding a heavy v2.",
      pt: "Recortamos a ideia até um único fluxo principal completo, fronteiras limpas de conta e previews reais no ar para validar demanda antes de investir em uma v2 pesada.",
    },
    paperPrompt: {
      en: "I solve this manually for clients today; I want one clean product workflow they can use directly.",
      pt: "Hoje resolvo isso no manual para clientes; quero um fluxo de produto limpo que eles mesmos operem.",
    },
    paperPillars: {
      en: ["Core workflow / 1 path", "Accounts / usage ledger", "Preview / real deploys"],
      pt: ["Fluxo central / 1 trilha", "Contas / controle de uso", "Preview / deploys reais"],
    },
    engineeringCall: {
      mode: {
        en: "Deterministic core + targeted AI only where it saves real user effort",
        pt: "Núcleo determinístico + IA pontual só onde poupa esforço real do usuário",
      },
      rationale: {
        en: "Billing, permissions, state transitions, and history stay in typed application code and PostgreSQL. Any AI step runs behind explicit cost/credit visibility and predictable fallbacks.",
        pt: "Cobrança, permissões, transições de estado e histórico ficam em código tipado e PostgreSQL. Qualquer etapa de IA roda com visibilidade explícita de custo/crédito e fallback previsível.",
      },
    },
    baseInScope: {
      en: [
        "Authentication, workspace model, and onboarding for the primary user persona",
        "One end-to-end core workflow from input to saved output and review history",
        "Usage or credit accounting plus transactional notifications ready for real trials",
        "Live staging preview URL, automated tests on core rules, and full repository ownership",
      ],
      pt: [
        "Autenticação, modelo de workspace e onboarding para o perfil principal de uso",
        "Um fluxo principal ponta a ponta, da entrada ao resultado salvo com histórico revisável",
        "Controle de uso ou créditos e notificações transacionais prontos para testes reais",
        "URL de preview no ar, testes automatizados nas regras críticas e código 100% seu",
      ],
    },
    baseOutOfScope: {
      en: [
        "Enterprise SSO, white-label theming, and complex affiliate trees before first retention",
        "Native mobile apps while responsive web validates the core habit faster",
        "Multi-tier analytics dashboards before real usage generates meaningful events",
      ],
      pt: [
        "SSO corporativo, white-label completo e programa de afiliados antes da primeira retenção",
        "Apps nativos iOS/Android enquanto a web responsiva valida o hábito mais cedo",
        "Painéis analíticos complexos antes de o uso real gerar eventos suficientes",
      ],
    },
    technicalQuestions: {
      en: [
        "What single input-to-output job must work flawlessly on day one for a user to pay?",
        "How will usage be metered or billed (flat subscription, seats, or action credits)?",
        "Which data belongs strictly to one account vs. shared across team members?",
        "Does the output need a human review/approval step before leaving the platform?",
        "What existing files, templates, or domain rules must be imported at launch?",
      ],
      pt: [
        "Qual única tarefa (entrada -> saída) precisa funcionar perfeitamente no dia 1 para o usuário pagar?",
        "Como o uso será cobrado ou medido (assinatura fixa, assentos ou créditos por ação)?",
        "Quais dados pertencem apenas a uma conta vs. compartilhados dentro de uma equipe?",
        "O resultado exige uma etapa de revisão/aprovação antes de ser entregue ou publicado?",
        "Quais arquivos, modelos ou regras de negócio já existentes precisam entrar no lançamento?",
      ],
    },
    proof: {
      slug: "archscene",
      title: "ArchScene",
      liveUrl: "https://archscene.com",
      imageSrc: (locale) => `/projects/presentation/archscene-kitchen-cover-${locale}.webp`,
      imageWidth: 1600,
      imageHeight: 1000,
      imageAlt: {
        en: "ArchScene composition showing the technical project input and real matching architectural render",
        pt: "Composição do ArchScene com o projeto técnico original e o render arquitetônico real correspondente",
      },
      caption: {
        en: "Analogous live product · ArchScene (credit ledger, async jobs, private review galleries)",
        pt: "Produto real análogo · ArchScene (ledger de créditos, fila assíncrona, galerias privadas)",
      },
      whyAnalogous: {
        en: "Proves how JE4NDEV packages a niche studio workflow into a live SaaS with visible credits, review history, and billing.",
        pt: "Prova como a JE4NDEV transforma uma dor real de nicho em SaaS no ar com créditos visíveis, histórico de revisão e cobrança.",
      },
    },
    coreNodes: {
      entryTitle: { en: "Web App (Next.js)", pt: "App Web (Next.js)" },
      entrySubtitle: { en: "Onboarding + core flow", pt: "Onboarding + fluxo central" },
      engineTitle: { en: "Typed Domain API", pt: "API Tipada de Domínio" },
      engineSubtitle: { en: "Rules, jobs & metering", pt: "Regras, jobs e créditos" },
      dataTitle: { en: "PostgreSQL / Auth", pt: "PostgreSQL / Auth" },
      dataSubtitle: { en: "Workspaces & history", pt: "Workspaces e histórico" },
      deliveryTitle: { en: "Transactional & Ops", pt: "Transacional e Ops" },
      deliverySubtitle: { en: "MepMail · preview loop", pt: "MepMail · preview vivo" },
    },
  },
  "spreadsheet-system": {
    id: "spreadsheet-system",
    label: {
      en: "Spreadsheets -> Custom System",
      pt: "Planilhas -> Sistema Sob Medida",
    },
    shortLabel: {
      en: "Sheet -> System",
      pt: "Planilha -> Sistema",
    },
    hint: {
      en: "Replace fragile tabs, copy-paste errors, and scattered WhatsApp handoffs.",
      pt: "Trocar planilhas frágeis, retrabalho e repasses perdidos no WhatsApp por controle real.",
    },
    headline: {
      en: "Operational backbone replacing scattered spreadsheets without halting the team",
      pt: "Sistema operacional substituindo planilhas espalhadas sem parar a equipe",
    },
    summary: {
      en: "Model the real operational entities first — orders, stock, approvals, cash flow — so your team migrates one bottleneck at a time with full traceability.",
      pt: "Modelamos as entidades reais da operação primeiro — pedidos, estoque, aprovações e caixa — para o time migrar um gargalo por vez com rastreabilidade total.",
    },
    paperPrompt: {
      en: "Our operation lives in 6 spreadsheets and chat threads; one wrong edit breaks the whole week.",
      pt: "Nossa operação roda em 6 planilhas e mensagens soltas; um erro manual quebra a semana inteira.",
    },
    paperPillars: {
      en: ["Single DB / validated", "Approvals / audit log", "CSV import / clean sync"],
      pt: ["Base única / validada", "Aprovações / histórico", "Import CSV / migração"],
    },
    engineeringCall: {
      mode: {
        en: "100% deterministic code first — zero brittle drag-and-drop glue",
        pt: "100% código determinístico primeiro — zero remendos visuais frágeis",
      },
      rationale: {
        en: "Operational math, stock counts, margins, and status transitions must never hallucinate. We build typed validations, transactional writes, and explicit human approval gates.",
        pt: "Cálculos operacionais, estoque, margens e mudanças de status não podem alucinar. Construímos validações tipadas, gravações transacionais e gates explícitos de aprovação humana.",
      },
    },
    baseInScope: {
      en: [
        "Normalized relational schema replacing the highest-friction spreadsheet tab",
        "Operational dashboard with filters, status pipeline, and CSV import/export",
        "Action log recording who changed critical records and when",
        "Guided transition checklist so the team validates real data before retiring the sheet",
      ],
      pt: [
        "Banco relacional normalizado substituindo a aba de planilha de maior atrito",
        "Painel operacional com filtros, funil de status e importação/exportação CSV",
        "Log de ações registrando quem alterou registros críticos e quando",
        "Checklist assistido de virada para a equipe validar com dados reais antes de aposentar a planilha",
      ],
    },
    baseOutOfScope: {
      en: [
        "Full ERP replacement across accounting, payroll, and HR in Milestone 01",
        "Custom BI report builder before the core operational data is clean",
        "Unattended external publishing or billing writes without human sign-off",
      ],
      pt: [
        "Substituição completa de ERP (contábil, folha e RH) já no Marco 01",
        "Construtor livre de BI antes de a base operacional estar limpa e confiável",
        "Publicações ou cobranças externas automáticas sem confirmação humana",
      ],
    },
    technicalQuestions: {
      en: [
        "Which single spreadsheet or manual handoff causes the most costly errors today?",
        "How many people edit records concurrently, and who approves sensitive changes?",
        "Which external platform (marketplace, ERP, payment, or shipping) is the source of truth?",
        "What historical rows must be imported cleanly on day one vs. archived?",
        "Which daily alerts or status reports does management actually check?",
      ],
      pt: [
        "Qual planilha ou passagem de bastão manual gera mais erro caro hoje?",
        "Quantas pessoas editam dados ao mesmo tempo e quem aprova mudanças sensíveis?",
        "Qual plataforma externa (marketplace, ERP, pagamento ou frete) é a fonte da verdade?",
        "Qual histórico precisa ser importado limpo no dia 1 vs. mantido em arquivo?",
        "Quais alertas diários ou relatórios a gestão realmente acompanha?",
      ],
    },
    proof: {
      slug: "fullcommerce360",
      title: "FullCommerce360",
      liveUrl: "https://fullcommerce360.com",
      imageSrc: (locale) => `/projects/presentation/fullcommerce-operation-cover-${locale}.webp`,
      imageWidth: 1600,
      imageHeight: 1000,
      imageAlt: {
        en: "FullCommerce360 operations and product management interface with labeled demonstration data",
        pt: "Interface operacional do FullCommerce360 com gestão de produtos e dados de demonstração identificados",
      },
      caption: {
        en: "Analogous live product · FullCommerce360 (account-scoped ops, margin rules, human approval gates)",
        pt: "Produto real análogo · FullCommerce360 (operação por conta, regras de margem, aprovação humana)",
      },
      whyAnalogous: {
        en: "Shows real marketplace operations unified with strict account boundaries and human gates before publishing.",
        pt: "Mostra operação real de marketplace unificada com isolamento por conta e aprovação humana antes de publicar.",
      },
    },
    coreNodes: {
      entryTitle: { en: "Ops Console", pt: "Painel Operacional" },
      entrySubtitle: { en: "Queues, forms & CSV", pt: "Filas, formulários e CSV" },
      engineTitle: { en: "Validation & Rules", pt: "Validação e Regras" },
      engineSubtitle: { en: "Deterministic checks", pt: "Regras determinísticas" },
      dataTitle: { en: "Relational DB + Log", pt: "Banco Relacional + Log" },
      dataSubtitle: { en: "Single source of truth", pt: "Fonte única da verdade" },
      deliveryTitle: { en: "Sync & Alerts", pt: "Sync e Alertas" },
      deliverySubtitle: { en: "Webhooks & email logs", pt: "Webhooks e logs de e-mail" },
    },
  },
  "code-first-ai": {
    id: "code-first-ai",
    label: {
      en: "Business AI Agent & Private Assistant",
      pt: "Agente de IA para Empresa e Assistente Privado",
    },
    shortLabel: {
      en: "Business AI Agent",
      pt: "Agente de IA",
    },
    hint: {
      en: "Custom AI agents for your company: WhatsApp, email, CRM & docs over MCP with human approval gates.",
      pt: "Agentes de IA para sua empresa: WhatsApp, e-mail, CRM e docs via MCP com controle humano.",
    },
    headline: {
      en: "Custom business AI agent with MCP tools, strict permissions, audit logs and human takeover",
      pt: "Agente de IA para sua empresa com ferramentas MCP, permissões reais, logs e controle humano",
    },
    summary: {
      en: "Build reliable business AI agents in versioned code and MCP tools — never brittle black-box chains — so your team stays in control of customer replies, emails and sensitive actions.",
      pt: "Construímos agentes de IA confiáveis para empresas em código versionado e ferramentas MCP — nunca caixas-pretas frágeis — mantendo sua equipe no controle do atendimento, e-mails e ações sensíveis.",
    },
    paperPrompt: {
      en: "We want an AI assistant that reads our real docs and helps the team without going off-script.",
      pt: "Queremos um assistente de IA que consulte nossos dados reais e ajude a equipe sem sair do roteiro.",
    },
    paperPillars: {
      en: ["Scoped tools / MCP", "Human gate / handoff", "Audit trail / logs"],
      pt: ["Tools com escopo / MCP", "Gate humano / handoff", "Auditoria / logs reais"],
    },
    engineeringCall: {
      mode: {
        en: "Hybrid: deterministic routing & guardrails in code + scoped LLM/MCP reasoning",
        pt: "Híbrido: roteamento e travas determinísticas em código + raciocínio LLM/MCP com escopo",
      },
      rationale: {
        en: "The model only interprets language and proposes structured tool calls. Application code enforces permissions, rate limits, PII rules, and mandatory human escalation.",
        pt: "O modelo apenas interpreta linguagem e sugere chamadas estruturadas. O código da aplicação impõe permissões, limites, proteção de dados e escalonamento humano obrigatório.",
      },
    },
    baseInScope: {
      en: [
        "Scoped knowledge intake (approved docs/endpoints) with explicit citation boundaries",
        "Typed tool or MCP actions with least-privilege permissions per workspace",
        "Human-in-the-loop handoff queue so your team can take over any conversation instantly",
        "Full execution log of prompts, tool calls, fallbacks, and model latency/cost",
      ],
      pt: [
        "Ingestão controlada de conhecimento (documentos/APIs aprovados) com limites claros de resposta",
        "Ações tipadas ou ferramentas MCP com permissão mínima por workspace",
        "Fila de handoff humano para sua equipe assumir qualquer conversa instantaneamente",
        "Log completo de execução com chamadas de ferramentas, fallbacks e custo/latência",
      ],
    },
    baseOutOfScope: {
      en: [
        "Autonomous financial transfers, contract signing, or unreviewed outbound blasts",
        "Custom model fine-tuning when grounded retrieval and typed tools solve it cleaner",
        "Replacing your human support or operations team — the assistant accelerates them",
      ],
      pt: [
        "Transferências financeiras autônomas, assinatura de contratos ou disparos em massa sem revisão",
        "Fine-tuning de modelo próprio quando busca aterrada e ferramentas tipadas resolvem melhor",
        "Substituir sua equipe humana — o assistente acelera o time mantendo você no controle",
      ],
    },
    technicalQuestions: {
      en: [
        "Which exact channel does the assistant serve first (webchat, WhatsApp, or internal tool)?",
        "Which actions are strictly read-only vs. allowed to write only after human confirmation?",
        "Where does the authoritative knowledge live today, and how often does it change?",
        "What triggers an immediate handoff to a human operator?",
        "Do you have model-provider, hosting, or data-residency requirements?",
      ],
      pt: [
        "Qual canal exato o assistente vai atender primeiro (webchat, WhatsApp ou ferramenta interna)?",
        "Quais ações são estritamente de leitura vs. escrita apenas após confirmação humana?",
        "Onde vive o conhecimento oficial hoje e com que frequência ele muda?",
        "O que dispara transferência imediata para um atendente humano?",
        "Existe exigência específica de provedor de modelo, hospedagem ou residência de dados?",
      ],
    },
    proof: {
      slug: "elozi",
      title: "Elozi",
      liveUrl: "https://elozi.je4ndev.com",
      imageSrc: () => "/projects/captures/elozi-home-latest.png",
      imageWidth: 1600,
      imageHeight: 1000,
      imageAlt: {
        en: "Elozi live public product page showing shared inbox for human teams and MCP-connected AI agents",
        pt: "Página pública ao vivo da Elozi mostrando caixa compartilhada para equipes humanas e agentes conectados via MCP",
      },
      caption: {
        en: "Analogous live product · Elozi (shared WhatsApp/webchat inbox + workspace-scoped MCP agents)",
        pt: "Produto real análogo · Elozi (caixa compartilhada WhatsApp/webchat + agentes MCP por workspace)",
      },
      whyAnalogous: {
        en: "Demonstrates JE4NDEV's own production architecture where humans and MCP agents collaborate with workspace permissions.",
        pt: "Demonstra a própria arquitetura em produção da JE4NDEV onde pessoas e agentes MCP trabalham juntos com permissões por workspace.",
      },
    },
    coreNodes: {
      entryTitle: { en: "Channel / Inbox", pt: "Canal / Caixa Única" },
      entrySubtitle: { en: "Webchat, WA or app", pt: "Webchat, WA ou app" },
      engineTitle: { en: "Guardrailed Orchestrator", pt: "Orquestrador com Travas" },
      engineSubtitle: { en: "Code routing + LLM", pt: "Roteamento em código + LLM" },
      dataTitle: { en: "Scoped Tools / MCP", pt: "Tools / MCP Restrito" },
      dataSubtitle: { en: "Approved docs & APIs", pt: "Docs e APIs aprovados" },
      deliveryTitle: { en: "Human Handoff", pt: "Handoff Humano" },
      deliverySubtitle: { en: "Elozi inbox + audit log", pt: "Caixa Elozi + auditoria" },
    },
  },
  "high-clarity-web": {
    id: "high-clarity-web",
    label: {
      en: "High-Clarity Web & Product Infra",
      pt: "Site de Alta Clareza e Infra Web",
    },
    shortLabel: {
      en: "Product Web",
      pt: "Site & Infra",
    },
    hint: {
      en: "Fast Next.js product site, docs, bilingual SEO/GEO, and real transactional capture.",
      pt: "Site rápido em Next.js, documentação, SEO/GEO bilíngue e captura transacional real.",
    },
    headline: {
      en: "Editorial-grade web presence wired to real lead capture, email, and analytics",
      pt: "Presença web de nível editorial ligada a captura real, e-mail transacional e métricas",
    },
    summary: {
      en: "Move past slow templates and generic brochure pages with a custom Next.js architecture engineered for speed, AI-era search discovery, and verifiable conversion paths.",
      pt: "Saia de templates lentos e páginas institucionais genéricas com uma arquitetura própria em Next.js feita para velocidade, busca na era de IA e caminhos claros de conversão.",
    },
    paperPrompt: {
      en: "Our product is strong, but our current site feels generic and leaks qualified leads before contact.",
      pt: "Nosso produto é forte, mas o site atual parece genérico e perde clientes qualificados antes do contato.",
    },
    paperPillars: {
      en: ["Next.js / 60fps mobile", "SEO + GEO / structured", "MepMail / real capture"],
      pt: ["Next.js / mobile 390px", "SEO + GEO / estruturado", "MepMail / captura real"],
    },
    engineeringCall: {
      mode: {
        en: "Deterministic Next.js App Router + first-party capture & transactional email",
        pt: "Next.js App Router determinístico + captura própria e e-mail transacional",
      },
      rationale: {
        en: "Critical copy renders immediately in SSR without blocking animations. Forms run behind CSRF/anti-bot validation and deliver reliable transactional emails from your own domain.",
        pt: "Conteúdo essencial renderiza imediato em SSR sem depender de animação. Formulários rodam com proteção CSRF/anti-bot e entregam e-mails transacionais confiáveis no seu próprio domínio.",
      },
    },
    baseInScope: {
      en: [
        "Bespoke responsive layout (desktop 1440px + 390px mobile) with clear offer hierarchy",
        "Technical SEO, OpenGraph, structured JSON-LD, and AI-discovery endpoints (/llms.txt)",
        "Protected lead capture wired to domain-verified transactional email and clean analytics",
        "Performance, accessibility, and reduced-motion checks verified before launch",
      ],
      pt: [
        "Layout autoral responsivo (desktop 1440px + mobile 390px) com hierarquia clara de oferta",
        "SEO técnico, OpenGraph, JSON-LD estruturado e arquivos de descoberta por IA (/llms.txt)",
        "Captura protegida ligada a e-mail transacional no seu domínio e analytics próprio",
        "Validação de performance, acessibilidade e reduced-motion antes da publicação",
      ],
    },
    baseOutOfScope: {
      en: [
        "Bloated headless CMS setup when clean versioned content ships faster and safer",
        "Heavy WebGL/3D scenes that hurt mobile battery and delay first contentful paint",
        "Ad-campaign management or guaranteed traffic/conversion promises",
      ],
      pt: [
        "CMS pesado e complexo quando conteúdo versionado entrega mais velocidade e segurança",
        "Cenas 3D/WebGL pesadas que degradam mobile e atrasam o carregamento inicial",
        "Gestão de tráfego pago ou promessas irreais de taxa de conversão",
      ],
    },
    technicalQuestions: {
      en: [
        "Who is the highest-value buyer landing on the site, and what proof convinces them?",
        "What is the single action a qualified visitor should take (form, booking, live chat, or trial)?",
        "Do you need bilingual routes (EN/PT) or region-specific contact channels?",
        "Which domain, transactional email provider, and analytics stack do you already own?",
        "Which real product screenshots, docs, or case facts are ready to publish honestly?",
      ],
      pt: [
        "Quem é o comprador de maior valor que cai no site e qual prova real o convence?",
        "Qual é a única ação principal esperada (formulário, WhatsApp, chat ao vivo ou cadastro)?",
        "Precisa de rotas bilíngues (PT/EN) ou canais de contato diferentes por público?",
        "Qual domínio, provedor de e-mail transacional e analytics você já possui?",
        "Quais capturas reais, documentação ou entregas concretas já podem ser publicadas?",
      ],
    },
    proof: {
      slug: "mepmail",
      title: "MepMail",
      liveUrl: "https://mepmail.dev",
      imageSrc: () => "/projects/presentation/mepmail-public-product.webp",
      imageWidth: 1600,
      imageHeight: 1100,
      imageAlt: {
        en: "MepMail public product surface presenting domain-verified transactional email, templates, and API/MCP docs",
        pt: "Página pública do MepMail apresentando e-mail transacional verificado, templates e documentação API/MCP",
      },
      caption: {
        en: "Analogous live product · MepMail (product surface, public docs, domain-verified transactional delivery)",
        pt: "Produto real análogo · MepMail (superfície de produto, documentação pública e envio transacional)",
      },
      whyAnalogous: {
        en: "Built and operated by JE4NDEV — combines high-clarity product presentation with real domain-authenticated email delivery.",
        pt: "Construído e operado pela JE4NDEV — une apresentação de alta clareza com infraestrutura real de envio autenticado.",
      },
    },
    coreNodes: {
      entryTitle: { en: "SSR Editorial Web", pt: "Web Editorial SSR" },
      entrySubtitle: { en: "EN/PT · 390px + 1440px", pt: "PT/EN · 390px + 1440px" },
      engineTitle: { en: "SEO / GEO Graph", pt: "Grafo SEO / GEO" },
      engineSubtitle: { en: "JSON-LD & /llms.txt", pt: "JSON-LD e /llms.txt" },
      dataTitle: { en: "Protected Capture", pt: "Captura Protegida" },
      dataSubtitle: { en: "CSRF + rate limits", pt: "CSRF + rate limits" },
      deliveryTitle: { en: "Domain Delivery", pt: "Entrega no Domínio" },
      deliverySubtitle: { en: "MepMail + Elozi", pt: "MepMail + Elozi" },
    },
  },
};

interface ConstraintSeed {
  id: BlueprintConstraintId;
  label: LocalizedText;
  shortLabel: LocalizedText;
  hint: LocalizedText;
  inScopeAddition: LocalizedText;
  nodeTitle: LocalizedText;
  nodeSubtitle: LocalizedText;
}

const CONSTRAINT_SEEDS: Record<BlueprintConstraintId, ConstraintSeed> = {
  "roles-rls": {
    id: "roles-rls",
    label: {
      en: "Multi-user roles & tenant isolation",
      pt: "Perfis de acesso e isolamento por conta",
    },
    shortLabel: {
      en: "Roles & RLS",
      pt: "Perfis & RLS",
    },
    hint: {
      en: "Admin vs. operator/client permissions enforced at the database layer.",
      pt: "Permissões de admin vs. operador/cliente aplicadas no banco de dados.",
    },
    inScopeAddition: {
      en: "Database-level tenant isolation (RLS) with explicit admin, operator, and client roles",
      pt: "Isolamento por tenant no banco (RLS) com papéis explícitos de admin, operador e cliente",
    },
    nodeTitle: {
      en: "Auth & RLS Boundary",
      pt: "Auth e Isolamento RLS",
    },
    nodeSubtitle: {
      en: "Per-tenant row policies",
      pt: "Políticas por tenant",
    },
  },
  integrations: {
    id: "integrations",
    label: {
      en: "External APIs, webhooks & MCP",
      pt: "APIs externas, webhooks e MCP",
    },
    shortLabel: {
      en: "APIs & MCP",
      pt: "APIs & MCP",
    },
    hint: {
      en: "Idempotent retries, webhook verification, and workspace-scoped MCP tools.",
      pt: "Retries idempotentes, validação de webhooks e ferramentas MCP por workspace.",
    },
    inScopeAddition: {
      en: "Idempotent webhook/API bridge with durable queue and workspace-scoped MCP endpoints",
      pt: "Ponte de APIs/webhooks idempotente com fila durável e endpoints MCP por workspace",
    },
    nodeTitle: {
      en: "API / Webhook / MCP",
      pt: "API / Webhook / MCP",
    },
    nodeSubtitle: {
      en: "Idempotent retries",
      pt: "Retries idempotentes",
    },
  },
  "sensitive-data": {
    id: "sensitive-data",
    label: {
      en: "Sensitive data, audit trail & human gates",
      pt: "Dados sensíveis, auditoria e aprovação humana",
    },
    shortLabel: {
      en: "Audit & Gates",
      pt: "Auditoria & Gates",
    },
    hint: {
      en: "Immutable action history and mandatory human approval before critical writes.",
      pt: "Histórico imutável de ações e aprovação humana obrigatória antes de ações críticas.",
    },
    inScopeAddition: {
      en: "Explicit human approval gate + append-only audit log for sensitive records and exports",
      pt: "Gate explícito de aprovação humana + log auditável para dados sensíveis e exportações",
    },
    nodeTitle: {
      en: "Audit & Human Gate",
      pt: "Auditoria e Gate Humano",
    },
    nodeSubtitle: {
      en: "Approval before writes",
      pt: "Aprovação antes de gravar",
    },
  },
};

export function isBlueprintArchetype(value: unknown): value is BlueprintArchetypeId {
  return typeof value === "string" && (BLUEPRINT_ARCHETYPES as readonly string[]).includes(value);
}

export function isBlueprintConstraint(value: unknown): value is BlueprintConstraintId {
  return typeof value === "string" && (BLUEPRINT_CONSTRAINTS as readonly string[]).includes(value);
}

export function normalizeConstraints(
  constraints: readonly string[],
): BlueprintConstraintId[] {
  const active = new Set(constraints.filter(isBlueprintConstraint));
  return BLUEPRINT_CONSTRAINTS.filter((id) => active.has(id));
}

export function getArchetypeOptions(locale: BlueprintLocale): BlueprintOption<BlueprintArchetypeId>[] {
  return BLUEPRINT_ARCHETYPES.map((id) => {
    const seed = ARCHETYPE_SEEDS[id];
    return {
      id,
      label: seed.label[locale],
      shortLabel: seed.shortLabel[locale],
      hint: seed.hint[locale],
    };
  });
}

export function getConstraintOptions(locale: BlueprintLocale): BlueprintOption<BlueprintConstraintId>[] {
  return BLUEPRINT_CONSTRAINTS.map((id) => {
    const seed = CONSTRAINT_SEEDS[id];
    return {
      id,
      label: seed.label[locale],
      shortLabel: seed.shortLabel[locale],
      hint: seed.hint[locale],
    };
  });
}

export function encodeBlueprintQuery(
  archetype: BlueprintArchetypeId,
  constraints: readonly BlueprintConstraintId[],
): string {
  const safeArchetype = isBlueprintArchetype(archetype) ? archetype : "niche-saas";
  const safeConstraints = normalizeConstraints(constraints);
  const params = new URLSearchParams();
  params.set("a", safeArchetype);
  if (safeConstraints.length > 0) {
    params.set("c", safeConstraints.join(","));
  }
  return params.toString();
}

export function decodeBlueprintQuery(
  input: URLSearchParams | Record<string, string | string[] | undefined> | string,
): { archetype: BlueprintArchetypeId; constraints: BlueprintConstraintId[] } {
  let rawArchetype: string | undefined;
  let rawConstraints: string | undefined;

  if (typeof input === "string") {
    const params = new URLSearchParams(input.startsWith("?") ? input.slice(1) : input);
    rawArchetype = params.get("a") ?? undefined;
    rawConstraints = params.get("c") ?? undefined;
  } else if (input instanceof URLSearchParams) {
    rawArchetype = input.get("a") ?? undefined;
    rawConstraints = input.get("c") ?? undefined;
  } else {
    const a = input.a;
    const c = input.c;
    rawArchetype = Array.isArray(a) ? a[0] : a;
    rawConstraints = Array.isArray(c) ? c.join(",") : c;
  }

  const archetype: BlueprintArchetypeId = isBlueprintArchetype(rawArchetype)
    ? rawArchetype
    : "niche-saas";
  const constraints = rawConstraints
    ? normalizeConstraints(rawConstraints.split(",").map((item) => item.trim()))
    : [];

  return { archetype, constraints };
}

export function buildBlueprintPath(
  locale: BlueprintLocale,
  archetype: BlueprintArchetypeId,
  constraints: readonly BlueprintConstraintId[],
): string {
  return `/${locale}/blueprint?${encodeBlueprintQuery(archetype, constraints)}`;
}

export function buildMilestoneBlueprint(
  archetype: BlueprintArchetypeId,
  constraints: readonly BlueprintConstraintId[],
  locale: BlueprintLocale,
): MilestoneBlueprint {
  const safeArchetype = isBlueprintArchetype(archetype) ? archetype : "niche-saas";
  const normalizedConstraints = normalizeConstraints(constraints);
  const seed = ARCHETYPE_SEEDS[safeArchetype];

  const inScope = [
    ...seed.baseInScope[locale],
    ...normalizedConstraints.map((id) => CONSTRAINT_SEEDS[id].inScopeAddition[locale]),
  ];

  const hasRoles = normalizedConstraints.includes("roles-rls");
  const hasIntegrations = normalizedConstraints.includes("integrations");
  const hasSensitive = normalizedConstraints.includes("sensitive-data");

  const nodes: BlueprintDiagramNode[] = [
    {
      id: "entry",
      x: 24,
      y: 34,
      width: 176,
      height: 76,
      title: seed.coreNodes.entryTitle[locale],
      subtitle: seed.coreNodes.entrySubtitle[locale],
      tone: "base",
      active: true,
    },
    {
      id: "engine",
      x: 252,
      y: 34,
      width: 176,
      height: 76,
      title: seed.coreNodes.engineTitle[locale],
      subtitle: seed.coreNodes.engineSubtitle[locale],
      tone: "accent",
      active: true,
    },
    {
      id: "data",
      x: 480,
      y: 34,
      width: 176,
      height: 76,
      title: seed.coreNodes.dataTitle[locale],
      subtitle: seed.coreNodes.dataSubtitle[locale],
      tone: "base",
      active: true,
    },
    {
      id: "roles-rls",
      x: 24,
      y: 214,
      width: 176,
      height: 76,
      title: CONSTRAINT_SEEDS["roles-rls"].nodeTitle[locale],
      subtitle: CONSTRAINT_SEEDS["roles-rls"].nodeSubtitle[locale],
      tone: "constraint",
      active: hasRoles,
    },
    {
      id: "integrations",
      x: 252,
      y: 214,
      width: 176,
      height: 76,
      title: CONSTRAINT_SEEDS.integrations.nodeTitle[locale],
      subtitle: CONSTRAINT_SEEDS.integrations.nodeSubtitle[locale],
      tone: "constraint",
      active: hasIntegrations,
    },
    {
      id: "sensitive-data",
      x: 480,
      y: 214,
      width: 176,
      height: 76,
      title: hasSensitive
        ? CONSTRAINT_SEEDS["sensitive-data"].nodeTitle[locale]
        : seed.coreNodes.deliveryTitle[locale],
      subtitle: hasSensitive
        ? CONSTRAINT_SEEDS["sensitive-data"].nodeSubtitle[locale]
        : seed.coreNodes.deliverySubtitle[locale],
      tone: hasSensitive ? "gate" : "base",
      active: true,
    },
  ];

  const edges: BlueprintDiagramEdge[] = [
    { from: "entry", to: "engine", label: "HTTPS", active: true },
    { from: "engine", to: "data", label: "SQL / TX", active: true },
    {
      from: "entry",
      to: "roles-rls",
      label: hasRoles ? "RLS" : "opt",
      dashed: !hasRoles,
      active: hasRoles,
    },
    {
      from: "engine",
      to: "integrations",
      label: hasIntegrations ? "MCP / API" : "opt",
      dashed: !hasIntegrations,
      active: hasIntegrations,
    },
    {
      from: "data",
      to: "sensitive-data",
      label: hasSensitive ? "GATE" : "OPS",
      active: true,
    },
  ];

  return {
    archetype: safeArchetype,
    constraints: normalizedConstraints,
    locale,
    archetypeLabel: seed.label[locale],
    shortChipLabel: seed.shortLabel[locale],
    headline: seed.headline[locale],
    summary: seed.summary[locale],
    paperPrompt: seed.paperPrompt[locale],
    paperPillars: seed.paperPillars[locale],
    engineeringCall: {
      mode: seed.engineeringCall.mode[locale],
      rationale: seed.engineeringCall.rationale[locale],
    },
    inScope,
    outOfScope: [...seed.baseOutOfScope[locale]],
    technicalQuestions: seed.technicalQuestions[locale],
    analogousProof: {
      slug: seed.proof.slug,
      title: seed.proof.title,
      liveUrl: seed.proof.liveUrl,
      casePath: `/${locale}/projects/${seed.proof.slug}`,
      imageSrc: seed.proof.imageSrc(locale),
      imageWidth: seed.proof.imageWidth,
      imageHeight: seed.proof.imageHeight,
      imageAlt: seed.proof.imageAlt[locale],
      caption: seed.proof.caption[locale],
      whyAnalogous: seed.proof.whyAnalogous[locale],
    },
    diagram: { nodes, edges },
    canonicalPath: buildBlueprintPath(locale, safeArchetype, normalizedConstraints),
  };
}

export function buildBlueprintBrief(
  blueprint: MilestoneBlueprint,
  origin = BLUEPRINT_SITE_ORIGIN,
): string {
  const pt = blueprint.locale === "pt";
  const activeConstraintLabels = blueprint.constraints.map(
    (id) => CONSTRAINT_SEEDS[id].shortLabel[blueprint.locale],
  );
  const fullUrl = `${origin.replace(/\/$/, "")}${blueprint.canonicalPath}`;
  const lines = pt
    ? [
        `Blueprint Marco 01 (JE4NDEV): ${blueprint.archetypeLabel}`,
        `Restrições: ${activeConstraintLabels.length ? activeConstraintLabels.join(", ") : "Escopo enxuto padrão"}`,
        `Decisão técnica: ${blueprint.engineeringCall.mode}`,
        `Referência real: ${blueprint.analogousProof.title} (${blueprint.analogousProof.liveUrl})`,
        `Link do blueprint: ${fullUrl}`,
        `Contexto do meu projeto: `,
      ]
    : [
        `Milestone 01 Blueprint (JE4NDEV): ${blueprint.archetypeLabel}`,
        `Constraints: ${activeConstraintLabels.length ? activeConstraintLabels.join(", ") : "Lean default scope"}`,
        `Engineering call: ${blueprint.engineeringCall.mode}`,
        `Analogous live product: ${blueprint.analogousProof.title} (${blueprint.analogousProof.liveUrl})`,
        `Blueprint link: ${fullUrl}`,
        `My project context: `,
      ];

  return lines.join("\n").slice(0, 1400);
}

export function buildBlueprintMarkdown(
  blueprint: MilestoneBlueprint,
  origin = BLUEPRINT_SITE_ORIGIN,
): string {
  const pt = blueprint.locale === "pt";
  const fullUrl = `${origin.replace(/\/$/, "")}${blueprint.canonicalPath}`;
  const constraintNames = blueprint.constraints.map(
    (id) => CONSTRAINT_SEEDS[id].label[blueprint.locale],
  );

  return [
    `# ${pt ? "Blueprint de Primeiro Marco" : "First-Milestone Blueprint"} — ${blueprint.archetypeLabel}`,
    "",
    `${blueprint.summary}`,
    "",
    `**${pt ? "Decisão de engenharia" : "Engineering call"}:** ${blueprint.engineeringCall.mode}`,
    `${blueprint.engineeringCall.rationale}`,
    "",
    `**${pt ? "Restrições ativas" : "Active constraints"}:** ${
      constraintNames.length
        ? constraintNames.join("; ")
        : pt
          ? "Nenhuma extra (núcleo enxuto)"
          : "None extra (lean core)"
    }`,
    "",
    `## ${pt ? "Entra no Marco 01" : "Included in Milestone 01"}`,
    ...blueprint.inScope.map((item) => `- ${item}`),
    "",
    `## ${pt ? "Cortado fora para proteger caixa" : "Explicitly cut to protect budget"}`,
    ...blueprint.outOfScope.map((item) => `- ${item}`),
    "",
    `## ${pt ? "5 perguntas técnicas para destravar orçamento honesto" : "5 technical questions that unlock an honest quote"}`,
    ...blueprint.technicalQuestions.map((question, index) => `${index + 1}. ${question}`),
    "",
    `**${pt ? "Prova real análoga" : "Analogous live product"}:** ${blueprint.analogousProof.title} (${blueprint.analogousProof.liveUrl})`,
    `**${pt ? "Link compartilhável" : "Shareable link"}:** ${fullUrl}`,
  ].join("\n");
}
