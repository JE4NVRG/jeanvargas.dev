import type { Project } from "@/types/project";

/**
 * FamilyPoints is a live public product with its own landing, positioning,
 * pricing and demo. It was missing from the catalogue entirely.
 */
export const familyPointsProject: Project = {
  slug: "familypoints",
  title: "FamilyPoints",
  description: {
    en: "Private personal space plus a shared household space.",
    pt: "Espaço pessoal privado e um espaço compartilhado da casa.",
  },
  shortDescription: {
    en: "A personal space that stays private by default plus a shared household space for groceries, tasks, bills and goals. Free, no card, Google or email sign-in.",
    pt: "Um espaço pessoal privado por padrão e um espaço compartilhado para mercado, tarefas, contas e metas. Grátis, sem cartão, com Google ou e-mail.",
  },
  longDescription: {
    en: "FamilyPoints separates a private personal space from a shared household space. Projects and wishes stay visible only to their owner by default; groceries, tasks, bills and goals are managed together with the people who live in the same house. Visibility is chosen per item, dependents are managed by the adults responsible for them, and the optional points scoreboard can be switched off. The public site publishes positioning, pricing, an FAQ and a demonstration.",
    pt: "O FamilyPoints separa um espaço pessoal privado de um espaço compartilhado da casa. Projetos e desejos ficam visíveis só para o dono por padrão; mercado, tarefas, contas e metas são administrados junto com quem mora na mesma casa. A visibilidade é escolhida por item, dependentes são gerenciados pelos adultos responsáveis e o placar de pontos opcional pode ser desligado. O site público publica posicionamento, preço, FAQ e demonstração.",
  },
  status: "live",
  role: "own-product",
  audience: ["familias", "casais", "organizacao-pessoal"],
  proofLevel: "public-demo",
  visualKind: "product-screenshot",
  scope: { en: "Own product · Personal and household organization", pt: "Produto próprio · Organização pessoal e da casa" },
  dateRange: { en: "2026 - Present", pt: "Desde 2026" },
  category: "Consumer App",
  tags: ["familia", "organizacao", "privacidade", "saas"],
  technologies: ["Next.js", "TypeScript", "PostgreSQL"],
  problem: {
    en: "Household routine spreads across chat threads, paper notes and someone's memory. Shared lists end up exposing things that should have stayed personal.",
    pt: "A rotina da casa se espalha entre conversas, papéis e a memória de alguém. Listas compartilhadas acabam expondo o que deveria continuar pessoal.",
  },
  solution: {
    en: "Two spaces with different defaults: private for what belongs to one person, shared for what the household runs together, with visibility chosen per item.",
    pt: "Dois espaços com padrões diferentes: privado para o que é de uma pessoa, compartilhado para o que a casa administra junto, com visibilidade escolhida por item.",
  },
  deliveryRecord: {
    responsibility: {
      en: "A public consumer product for personal and household organization with explicit visibility per item.",
      pt: "Um produto de consumo público para organização pessoal e da casa, com visibilidade explícita por item.",
    },
    architecture: {
      en: "The public product separates a personal space from a shared household space, manages dependents through responsible adults and keeps gamification optional.",
      pt: "O produto público separa um espaço pessoal de um espaço compartilhado da casa, gerencia dependentes por adultos responsáveis e mantém a gamificação opcional.",
    },
    currentState: {
      en: "The public site at familypoints.je4ndev.com presents positioning, pricing, an FAQ, a sign-up flow and an illustrative product demonstration.",
      pt: "O site público em familypoints.je4ndev.com apresenta posicionamento, preço, FAQ, fluxo de cadastro e uma demonstração ilustrativa do produto.",
    },
    limitations: {
      en: "The demonstration is illustrative and labelled as such on the page; it is not real household data. The public pages do not establish subscriber volume or revenue.",
      pt: "A demonstração é ilustrativa e está rotulada assim na página; não são dados reais de uma casa. As páginas públicas não comprovam número de assinantes nem faturamento.",
    },
  },
  metrics: [
    { value: "2", label: { en: "Separate spaces, private and shared", pt: "Espaços separados, privado e compartilhado" }, color: "purple", verified: true },
    { value: "Per item", label: { en: "Visibility control", pt: "Controle de visibilidade" }, color: "cyan", verified: true },
    { value: "Free", label: { en: "No card required", pt: "Sem cartão" }, color: "green", verified: true },
  ],
  links: {
    live: "https://familypoints.je4ndev.com",
  },
  primaryCta: "live",
  casePriority: 12,
  image: "/projects/captures/familypoints-home-latest.png",
  assetReview: {
    status: "approved",
    sourceUrl: "https://familypoints.je4ndev.com",
    reviewedAt: "2026-11-28",
    note: {
      en: "Public landing page captured at 1600x1000 on 2026-11-28. The product mockups on it are explicitly labelled as illustrative examples.",
      pt: "Landing page pública capturada em 1600x1000 em 28/11/2026. Os mockups da página estão rotulados explicitamente como exemplos ilustrativos.",
    },
  },
  gradient: "from-violet-900 to-fuchsia-900",
  featured: false,
};
