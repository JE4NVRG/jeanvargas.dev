import type { Locale } from "@/i18n";
import type { Project } from "@/types/project";

export const DEMO_WEBSITE_MODEL_SLUGS = [
  "modelo-de-site-para-imobiliaria",
  "modelo-de-site-para-clinica-odontologica",
  "modelo-de-site-para-pizzaria",
  "modelo-de-site-para-reformas",
  "modelo-de-site-para-mecanica",
] as const;

export type DemoWebsiteModelSlug = (typeof DEMO_WEBSITE_MODEL_SLUGS)[number];

export const DEMO_WEBSITE_MODEL_SLUG_SET = new Set<string>(DEMO_WEBSITE_MODEL_SLUGS);

export interface DemoWebsiteModelMeta {
  slug: DemoWebsiteModelSlug;
  segment: Record<Locale, string>;
  brandName: string;
  city: string;
  liveUrl: string;
  adminUrl: string;
  image: string;
  cardSummary: Record<Locale, string>;
  highlights: Record<Locale, readonly string[]>;
  gradient: string;
}

export const DEMO_WEBSITE_MODELS_SECTION_COPY: Record<
  Locale,
  {
    eyebrow: string;
    heading: string;
    subtitle: string;
    disclaimer: string;
    badge: string;
    visitSiteLabel: string;
    openAdminLabel: string;
    adminHint: string;
    viewDetailsLabel: string;
    serviceCtaLabel: string;
    serviceHref: string;
  }
> = {
  pt: {
    eyebrow: "Sites modelo por segmento · Demonstrações públicas",
    heading: "Sites modelo por segmento para navegar e testar o painel",
    subtitle:
      "Cinco demonstrações interativas criadas pela JE4NDEV para negócios locais. Cada modelo usa marca fictícia e dados ilustrativos — não são trabalhos de clientes reais — e traz painel em /admin com o botão \"Entrar como demonstração\".",
    disclaimer:
      "Aviso de transparência: todas as marcas, endereços, números e depoimentos exibidos dentro das demonstrações são fictícios e servem apenas para mostrar a estrutura navegável e o painel administrativo.",
    badge: "Modelo demonstrativo · Marca fictícia",
    visitSiteLabel: "Ver site modelo",
    openAdminLabel: "Testar painel (/admin)",
    adminHint: "No painel, clique em \"Entrar como demonstração\".",
    viewDetailsLabel: "Ver detalhes do modelo",
    serviceCtaLabel: "Quero um site sob medida para o meu negócio",
    serviceHref: "/pt/services/criacao-de-sites",
  },
  en: {
    eyebrow: "Demo website models by industry · Public sandboxes",
    heading: "Demo websites by segment with a live admin panel",
    subtitle:
      "Five interactive website templates engineered by JE4NDEV for local businesses. Each demo uses a fictitious brand and illustrative seed data — not real client work — and includes an /admin panel with a one-click \"Entrar como demonstração\" demo button.",
    disclaimer:
      "Transparency note: all brands, addresses, illustrative metrics and testimonials shown inside these demos are fictitious and exist solely so prospects can test the public experience and admin panel.",
    badge: "Demo template · Fictitious brand",
    visitSiteLabel: "Open live demo",
    openAdminLabel: "Try admin panel (/admin)",
    adminHint: "Inside /admin, click \"Entrar como demonstração\".",
    viewDetailsLabel: "Inspect model details",
    serviceCtaLabel: "Build a custom website for my business",
    serviceHref: "/en/services/business-websites",
  },
};

export const DEMO_WEBSITE_MODELS: readonly DemoWebsiteModelMeta[] = [
  {
    slug: "modelo-de-site-para-imobiliaria",
    segment: { pt: "Imobiliária", en: "Real Estate" },
    brandName: "Vértice Imóveis",
    city: "Maringá/PR",
    liveUrl: "https://imobiliaria.je4ndev.com",
    adminUrl: "https://imobiliaria.je4ndev.com/admin",
    image: "/projects/captures/modelo-imobiliaria-home.webp",
    cardSummary: {
      pt: "Modelo demonstrativo (marca fictícia) com 16 imóveis de exemplo, filtros de venda/aluguel, tipo, bairro e preço, ficha individual, seção de depoimentos ilustrativos e painel com imóveis, galeria e leads.",
      en: "Fictitious-brand real-estate demo with 16 sample listings, buy/rent, property type, neighborhood and price filters, individual property pages, illustrative testimonials and an admin panel for listings, gallery and leads.",
    },
    highlights: {
      pt: [
        "16 imóveis de exemplo com ficha individual completa",
        "Filtros por venda/aluguel, tipo, bairro e faixa de preço",
        "Painel /admin com gestão de imóveis, galeria e leads",
      ],
      en: [
        "16 sample listings with individual property sheets",
        "Buy/rent, property type, neighborhood and price filters",
        "/admin panel managing listings, photo gallery and leads",
      ],
    },
    gradient: "from-emerald-950 via-zinc-900 to-teal-950",
  },
  {
    slug: "modelo-de-site-para-clinica-odontologica",
    segment: { pt: "Clínica odontológica", en: "Dental Clinic" },
    brandName: "Claritá Odontologia",
    city: "Maringá/PR",
    liveUrl: "https://clinica.je4ndev.com",
    adminUrl: "https://clinica.je4ndev.com/admin",
    image: "/projects/captures/modelo-clinica-odontologica-home.webp",
    cardSummary: {
      pt: "Modelo demonstrativo (marca fictícia) com 14 tratamentos com página própria, comparativo antes e depois, apresentação da equipe, agendamento online e painel com tratamentos, agendas e leads.",
      en: "Fictitious-brand dental clinic demo featuring 14 treatment pages, before-and-after showcase, team section, online booking and an admin panel covering treatments, schedules and leads.",
    },
    highlights: {
      pt: [
        "14 tratamentos com página individual dedicada",
        "Comparativo antes e depois, equipe e agendamento online",
        "Painel /admin com tratamentos, agendas e leads",
      ],
      en: [
        "14 dedicated individual treatment pages",
        "Before-and-after comparisons, team and online booking",
        "/admin panel with treatments, schedules and leads",
      ],
    },
    gradient: "from-teal-950 via-zinc-900 to-emerald-950",
  },
  {
    slug: "modelo-de-site-para-pizzaria",
    segment: { pt: "Pizzaria", en: "Pizzeria & Delivery" },
    brandName: "Forno Nobre",
    city: "Paranavaí/PR",
    liveUrl: "https://pizzaria.je4ndev.com",
    adminUrl: "https://pizzaria.je4ndev.com/admin",
    image: "/projects/captures/modelo-pizzaria-home.webp",
    cardSummary: {
      pt: "Modelo demonstrativo (marca fictícia) com cardápio por categoria, montagem meio a meio, carrinho, entrega por bairro, pedido por WhatsApp/PIX, acompanhamento do pedido, painel e tela de cozinha.",
      en: "Fictitious-brand pizzeria demo with categorized menu, half-and-half pizza builder, cart, neighborhood delivery fees, WhatsApp/PIX checkout, live order tracking, admin panel and kitchen screen.",
    },
    highlights: {
      pt: [
        "Cardápio por categoria, montagem meio a meio e carrinho",
        "Taxa de entrega por bairro, pedido via WhatsApp/PIX e rastreio",
        "Painel /admin e tela operacional de cozinha",
      ],
      en: [
        "Categorized menu, half-and-half builder and cart",
        "Neighborhood delivery rates, WhatsApp/PIX checkout and tracking",
        "/admin dashboard and live kitchen display screen",
      ],
    },
    gradient: "from-orange-950 via-zinc-900 to-amber-950",
  },
  {
    slug: "modelo-de-site-para-reformas",
    segment: { pt: "Reformas", en: "Renovations & Construction" },
    brandName: "Prumo Reformas & Construção",
    city: "Paranavaí/PR",
    liveUrl: "https://reformas.je4ndev.com",
    adminUrl: "https://reformas.je4ndev.com/admin",
    image: "/projects/captures/modelo-reformas-home.webp",
    cardSummary: {
      pt: "Modelo demonstrativo (marca fictícia) com 14 obras ilustradas com antes e depois, catálogo de serviços, solicitação de orçamento público e painel administrativo de demonstração.",
      en: "Fictitious-brand renovation and construction demo showcasing 14 before-and-after sample projects, services catalog, public quote request form and interactive admin panel.",
    },
    highlights: {
      pt: [
        "14 obras de exemplo com comparativo antes e depois",
        "Página de serviços e formulário de orçamento público",
        "Painel /admin demonstrativo pronto para testar",
      ],
      en: [
        "14 sample projects with before-and-after comparisons",
        "Services overview and public quote request flow",
        "Interactive /admin demo panel ready to explore",
      ],
    },
    gradient: "from-stone-900 via-zinc-900 to-amber-950",
  },
  {
    slug: "modelo-de-site-para-mecanica",
    segment: { pt: "Mecânica", en: "Auto Repair Shop" },
    brandName: "Box 44 Centro Automotivo",
    city: "Paranavaí/PR",
    liveUrl: "https://mecanica.je4ndev.com",
    adminUrl: "https://mecanica.je4ndev.com/admin",
    image: "/projects/captures/modelo-mecanica-home.webp",
    cardSummary: {
      pt: "Modelo demonstrativo (marca fictícia) com 8 serviços automotivos, agendamento online, acompanhamento de ordem de serviço (OS) por código e painel administrativo demonstrativo.",
      en: "Fictitious-brand auto repair shop demo featuring 8 automotive services, online scheduling, work-order (OS) tracking by code and an interactive demo admin panel.",
    },
    highlights: {
      pt: [
        "8 serviços automotivos estruturados com foco em clareza",
        "Agendamento online e acompanhamento de OS por código",
        "Painel /admin demonstrativo para gerenciar a oficina",
      ],
      en: [
        "8 structured automotive service offerings",
        "Online appointment booking and work-order tracking by code",
        "Interactive /admin panel to manage shop workflow",
      ],
    },
    gradient: "from-zinc-900 via-slate-900 to-orange-950",
  },
];

export function isDemoWebsiteModel(slug: string): boolean {
  return DEMO_WEBSITE_MODEL_SLUG_SET.has(slug);
}

export function getDemoWebsiteModelBySlug(slug: string): DemoWebsiteModelMeta | undefined {
  return DEMO_WEBSITE_MODELS.find((model) => model.slug === slug);
}

export const demoWebsiteModelProjects: Project[] = [
  {
    slug: "modelo-de-site-para-imobiliaria",
    title: "Vértice Imóveis",
    description: {
      pt: "Modelo demonstrativo de site para imobiliária (marca fictícia em Maringá/PR) com 16 imóveis, filtros, ficha individual e painel /admin testável.",
      en: "Demonstrative real-estate website model (fictitious brand in Maringá/PR) with 16 sample listings, filters, detail sheets and a live /admin demo panel.",
    },
    shortDescription: {
      pt: "Modelo demonstrativo com marca fictícia (não é cliente real): 16 imóveis, filtros por venda/aluguel, tipo, bairro e preço, ficha individual, depoimentos ilustrativos e painel /admin com imóveis, galeria e leads.",
      en: "Fictitious-brand demonstrative model (not a real client): 16 sample listings, buy/rent, type, neighborhood and price filters, individual listing sheets, illustrative testimonials and an /admin panel for listings, gallery and leads.",
    },
    longDescription: {
      pt: "A Vértice Imóveis (Maringá/PR) é um site modelo demonstrativo criado pela JE4NDEV com marca fictícia e dados ilustrativos — não representa um cliente real nem carteira comercial verdadeira. Foi desenvolvido para que imobiliárias e corretores naveguem em um exemplo funcional antes de contratar: catálogo com 16 imóveis de exemplo, filtros combinados por venda ou aluguel, tipo, bairro e faixa de preço, ficha individual de cada imóvel, seção de depoimentos ilustrativos e painel em /admin com imóveis, galeria e leads liberado pelo botão \"Entrar como demonstração\".",
      en: "Vértice Imóveis (Maringá/PR) is a demonstrative website model engineered by JE4NDEV with a fictitious brand and illustrative seed data — it is not a real client deployment. It lets real-estate agencies inspect a working website before commissioning their own: 16 sample listings, combined buy/rent, property type, neighborhood and price filters, individual property pages, illustrative testimonials and an /admin dashboard for listings, photo galleries and leads accessible via the \"Entrar como demonstração\" button.",
    },
    status: "demo",
    role: "agency-platform",
    audience: ["imobiliarias", "corretores-de-imoveis", "negocios-locais"],
    proofLevel: "public-demo",
    visualKind: "product-screenshot",
    scope: {
      pt: "Site modelo demonstrativo · Marca fictícia · Imobiliária",
      en: "Demonstrative website model · Fictitious brand · Real estate",
    },
    dateRange: { pt: "Modelo demonstrativo · 2026", en: "Demo template · 2026" },
    category: "Website Demo",
    tags: ["website-demo", "real-estate", "local-business", "admin-panel", "seo"],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Responsive UI", "Admin Panel"],
    problem: {
      pt: "Muitas imobiliárias ainda dependem de portais terceiros ou sites lentos no celular que dificultam filtrar por bairro, tipo e faixa de preço — e não conseguem atualizar imóveis, galerias e leads sem travar.",
      en: "Many real-estate agencies rely solely on third-party portals or sluggish mobile sites that make filtering by neighborhood, property type and budget frustrating, with no clean panel to update listings and leads.",
    },
    solution: {
      pt: "Montamos este modelo demonstrativo completo para apresentar a experiência navegável ponta a ponta: busca rápida com filtros de venda/aluguel, tipo, bairro e preço, 16 imóveis de exemplo com ficha individual e painel em /admin com gestão de imóveis, galeria e leads.",
      en: "We built this interactive demo model so agencies can test the full experience live: fast search across buy/rent, type, neighborhood and price filters, 16 sample listings with dedicated sheets and an /admin panel managing listings, gallery and leads.",
    },
    deliveryRecord: {
      responsibility: {
        pt: "Design, desenvolvimento full-stack e publicação do modelo demonstrativo pela JE4NDEV para apresentar a estrutura de um site imobiliário sob medida.",
        en: "Design, full-stack development and public demo hosting by JE4NDEV to demonstrate a tailored real-estate website architecture.",
      },
      architecture: {
        pt: "Site público responsivo com catálogo filtrável, fichas individuais de imóveis, captação de leads e painel administrativo em /admin com acesso demonstrativo de um clique.",
        en: "Responsive public storefront with filterable catalog, individual property pages, lead capture and an /admin dashboard with one-click demo access.",
      },
      currentState: {
        pt: "No ar em imobiliaria.je4ndev.com e painel aberto para testes em imobiliaria.je4ndev.com/admin usando o botão \"Entrar como demonstração\".",
        en: "Live at imobiliaria.je4ndev.com with an open sandbox admin panel at imobiliaria.je4ndev.com/admin via the \"Entrar como demonstração\" button.",
      },
      limitations: {
        pt: "Marca fictícia (Vértice Imóveis, Maringá/PR) criada apenas para demonstração. Os 16 imóveis, depoimentos e indicadores exibidos na interface são ilustrativos e não representam clientes reais, imóveis à venda ou resultados comerciais.",
        en: "Fictitious brand (Vértice Imóveis, Maringá/PR) created solely for demonstration. All 16 listings, testimonials and figures shown inside the demo UI are illustrative and do not represent real clients, properties for sale or commercial metrics.",
      },
    },
    metrics: [
      { value: "Demo", label: { pt: "Marca fictícia · não é cliente", en: "Fictitious brand · not a client" }, color: "cyan", verified: true },
      { value: "16", label: { pt: "Imóveis de exemplo no catálogo", en: "Sample listings in catalog" }, color: "green", verified: true },
      { value: "Filtros", label: { pt: "Venda/aluguel, tipo, bairro e preço", en: "Buy/rent, type, area & price" }, color: "purple", verified: true },
      { value: "/admin", label: { pt: "Painel com imóveis, galeria e leads", en: "Panel for listings, gallery & leads" }, color: "pink", verified: true },
    ],
    links: {
      live: "https://imobiliaria.je4ndev.com",
    },
    primaryCta: "live",
    image: "/projects/captures/modelo-imobiliaria-home.webp",
    assetReview: {
      status: "approved",
      sourceUrl: "https://imobiliaria.je4ndev.com",
      reviewedAt: "2026-12-31",
      note: {
        pt: "Captura revisada em 1440×900 do site modelo demonstrativo Vértice Imóveis (marca fictícia, dados ilustrativos — não é trabalho de cliente real).",
        en: "Reviewed 1440×900 capture of the Vértice Imóveis demonstrative website model (fictitious brand, illustrative seed data — not real client work).",
      },
    },
    gradient: "from-emerald-950 via-zinc-900 to-teal-950",
    featured: false,
    casePriority: 21,
  },
  {
    slug: "modelo-de-site-para-clinica-odontologica",
    title: "Claritá Odontologia",
    description: {
      pt: "Modelo demonstrativo de site para clínica odontológica (marca fictícia em Maringá/PR) com 14 tratamentos, antes e depois, agendamento e painel /admin.",
      en: "Demonstrative dental clinic website model (fictitious brand in Maringá/PR) with 14 treatments, before-and-after, booking and a live /admin panel.",
    },
    shortDescription: {
      pt: "Modelo demonstrativo com marca fictícia (não é cliente real): 14 tratamentos com página própria, antes e depois, equipe, agendamento e painel /admin com tratamentos, agendas e leads.",
      en: "Fictitious-brand demonstrative model (not a real client): 14 dedicated treatment pages, before-and-after gallery, team section, appointment booking and an /admin panel with treatments, schedules and leads.",
    },
    longDescription: {
      pt: "A Claritá Odontologia (Maringá/PR) é um site modelo demonstrativo desenvolvido pela JE4NDEV com marca fictícia e conteúdo ilustrativo — não é uma clínica real nem um trabalho de cliente. Serve para apresentar a clínicas odontológicas uma estrutura pronta para personalizar: 14 tratamentos com página individual otimizada para busca, comparativo antes e depois, seção de equipe, fluxo de agendamento online e painel em /admin com gestão de tratamentos, agendas e leads acessível pelo botão \"Entrar como demonstração\".",
      en: "Claritá Odontologia (Maringá/PR) is a demonstrative website model built by JE4NDEV with a fictitious brand and illustrative content — it is neither a real clinic nor client work. It shows dental clinics a customizable structure they can test live: 14 individual treatment pages built for search clarity, before-and-after comparisons, team showcase, online appointment booking and an /admin dashboard for treatments, schedules and leads unlocked via \"Entrar como demonstração\".",
    },
    status: "demo",
    role: "agency-platform",
    audience: ["clinicas-odontologicas", "dentistas", "clinicas-de-saude"],
    proofLevel: "public-demo",
    visualKind: "product-screenshot",
    scope: {
      pt: "Site modelo demonstrativo · Marca fictícia · Clínica odontológica",
      en: "Demonstrative website model · Fictitious brand · Dental clinic",
    },
    dateRange: { pt: "Modelo demonstrativo · 2026", en: "Demo template · 2026" },
    category: "Website Demo",
    tags: ["website-demo", "dental-clinic", "healthcare", "local-business", "admin-panel", "seo"],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Responsive UI", "Admin Panel"],
    problem: {
      pt: "Clínicas odontológicas costumam perder pacientes que pesquisam tratamentos específicos no Google quando têm apenas um perfil em rede social ou uma página única sem detalhes, agenda ou painel organizado.",
      en: "Dental clinics lose patients searching for specific treatments on Google when they rely only on social profiles or a single generic page without dedicated treatment explanations, booking or lead organization.",
    },
    solution: {
      pt: "Criamos este modelo demonstrativo navegável com 14 tratamentos em páginas próprias, seção antes e depois, equipe, agendamento online e painel em /admin para organizar tratamentos, agendas e leads.",
      en: "We built this live demonstrative model with 14 standalone treatment pages, before-and-after showcase, team section, online booking and an /admin panel organizing treatments, schedules and leads.",
    },
    deliveryRecord: {
      responsibility: {
        pt: "Design, arquitetura de páginas por tratamento e painel administrativo demonstrativo desenvolvidos pela JE4NDEV.",
        en: "Design, treatment-page architecture and interactive demo admin panel built and hosted by JE4NDEV.",
      },
      architecture: {
        pt: "Site institucional e de captação com rotas por tratamento, galeria antes/depois, formulário de agendamento e painel /admin com login demonstrativo.",
        en: "Patient-acquisition website with per-treatment routes, before/after gallery, appointment booking form and one-click demo /admin dashboard.",
      },
      currentState: {
        pt: "No ar em clinica.je4ndev.com e painel aberto para teste em clinica.je4ndev.com/admin com o botão \"Entrar como demonstração\".",
        en: "Live at clinica.je4ndev.com with sandbox admin access at clinica.je4ndev.com/admin via the \"Entrar como demonstração\" button.",
      },
      limitations: {
        pt: "Marca fictícia (Claritá Odontologia, Maringá/PR) sem vínculo com clínica real, pacientes verdadeiros ou registros profissionais (CRO). Todos os perfis, imagens de exemplo e números exibidos na demo são estritamente ilustrativos.",
        en: "Fictitious brand (Claritá Odontologia, Maringá/PR) with no real clinic, real patients or professional dental registrations. All team profiles, sample visuals and counters shown in the demo are strictly illustrative.",
      },
    },
    metrics: [
      { value: "Demo", label: { pt: "Marca fictícia · não é cliente", en: "Fictitious brand · not a client" }, color: "cyan", verified: true },
      { value: "14", label: { pt: "Tratamentos com página própria", en: "Dedicated treatment pages" }, color: "green", verified: true },
      { value: "Agenda", label: { pt: "Antes/depois, equipe e agendamento", en: "Before/after, team & booking" }, color: "purple", verified: true },
      { value: "/admin", label: { pt: "Painel com tratamentos, agendas e leads", en: "Panel for treatments, schedules & leads" }, color: "pink", verified: true },
    ],
    links: {
      live: "https://clinica.je4ndev.com",
    },
    primaryCta: "live",
    image: "/projects/captures/modelo-clinica-odontologica-home.webp",
    assetReview: {
      status: "approved",
      sourceUrl: "https://clinica.je4ndev.com",
      reviewedAt: "2026-12-31",
      note: {
        pt: "Captura revisada em 1440×900 do site modelo demonstrativo Claritá Odontologia (marca fictícia, dados ilustrativos — não é trabalho de cliente real).",
        en: "Reviewed 1440×900 capture of the Claritá Odontologia demonstrative website model (fictitious brand, illustrative seed data — not real client work).",
      },
    },
    gradient: "from-teal-950 via-zinc-900 to-emerald-950",
    featured: false,
    casePriority: 22,
  },
  {
    slug: "modelo-de-site-para-pizzaria",
    title: "Forno Nobre",
    description: {
      pt: "Modelo demonstrativo de site para pizzaria (marca fictícia em Paranavaí/PR) com cardápio, meio a meio, carrinho, entrega por bairro, WhatsApp/PIX e cozinha.",
      en: "Demonstrative pizzeria website model (fictitious brand in Paranavaí/PR) with menu, half-and-half builder, cart, delivery fees, WhatsApp/PIX and kitchen view.",
    },
    shortDescription: {
      pt: "Modelo demonstrativo com marca fictícia (não é cliente real): cardápio por categoria, meio a meio, carrinho, entrega por bairro, pedido por WhatsApp/PIX, acompanhamento do pedido, painel /admin e tela de cozinha.",
      en: "Fictitious-brand demonstrative model (not a real client): categorized menu, half-and-half builder, cart, neighborhood delivery fees, WhatsApp/PIX ordering, order tracking, /admin panel and kitchen screen.",
    },
    longDescription: {
      pt: "A Forno Nobre (Paranavaí/PR) é um site modelo demonstrativo criado pela JE4NDEV com marca fictícia e cardápio ilustrativo — não é uma pizzaria real nem projeto de cliente. Demonstra na prática como um restaurante ou pizzaria pode receber pedidos diretos no próprio domínio: cardápio organizado por categoria, montagem de pizza meio a meio, carrinho com cálculo de entrega por bairro, envio do pedido por WhatsApp/PIX, acompanhamento do status do pedido pelo cliente, painel administrativo em /admin e tela de cozinha liberados pelo botão \"Entrar como demonstração\".",
      en: "Forno Nobre (Paranavaí/PR) is a demonstrative website model built by JE4NDEV with a fictitious brand and illustrative menu — it is not a real pizzeria or client engagement. It demonstrates how a pizzeria or local restaurant can take direct online orders on its own domain: categorized menu, half-and-half pizza builder, shopping cart with neighborhood delivery fees, WhatsApp/PIX order submission, customer order tracking, an /admin dashboard and a kitchen display view accessible via \"Entrar como demonstração\".",
    },
    status: "demo",
    role: "agency-platform",
    audience: ["pizzarias", "restaurantes", "lanchonetes", "delivery-local"],
    proofLevel: "public-demo",
    visualKind: "product-screenshot",
    scope: {
      pt: "Site modelo demonstrativo · Marca fictícia · Pizzaria e delivery",
      en: "Demonstrative website model · Fictitious brand · Pizzeria & delivery",
    },
    dateRange: { pt: "Modelo demonstrativo · 2026", en: "Demo template · 2026" },
    category: "Website Demo",
    tags: ["website-demo", "pizzeria", "delivery", "local-business", "admin-panel", "seo"],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Cart & Checkout", "Kitchen Display"],
    problem: {
      pt: "Pizzarias e lanchonetes perdem margem com comissões de aplicativos ou travam no atendimento manual por mensagem quando precisam calcular pizza meio a meio, taxa por bairro e status do preparo.",
      en: "Pizzerias and local eateries lose margin to marketplace fees or get bogged down in manual chat messages whenever customers combine half-and-half flavors, neighborhood delivery rates and status updates.",
    },
    solution: {
      pt: "Construímos este modelo demonstrativo ponta a ponta com cardápio por categoria, montagem meio a meio, carrinho, entrega por bairro, pedido por WhatsApp/PIX, acompanhamento do pedido, painel em /admin e tela de cozinha.",
      en: "We engineered this end-to-end demo model with a categorized menu, half-and-half pizza builder, cart, neighborhood delivery rules, WhatsApp/PIX ordering, order status tracking, an /admin panel and a kitchen screen.",
    },
    deliveryRecord: {
      responsibility: {
        pt: "Design, fluxo completo de pedido direto, painel administrativo e tela de cozinha demonstrativos construídos pela JE4NDEV.",
        en: "Design, direct-order checkout workflow, admin dashboard and kitchen screen demo built and hosted by JE4NDEV.",
      },
      architecture: {
        pt: "Aplicação web responsiva com catálogo de sabores, configurador meio a meio, tabela de bairros, acompanhamento de pedido por código, painel /admin e tela de cozinha.",
        en: "Responsive web app with flavor catalog, half-and-half builder, neighborhood delivery table, code-based order tracking, /admin panel and kitchen display.",
      },
      currentState: {
        pt: "No ar em pizzaria.je4ndev.com com painel e tela de cozinha liberados em pizzaria.je4ndev.com/admin pelo botão \"Entrar como demonstração\".",
        en: "Live at pizzaria.je4ndev.com with admin and kitchen views open at pizzaria.je4ndev.com/admin via the \"Entrar como demonstração\" button.",
      },
      limitations: {
        pt: "Marca fictícia (Forno Nobre, Paranavaí/PR) para demonstração. Os itens de cardápio, valores, cupons e pedidos simulados são fictícios e não realizam vendas nem entregas reais.",
        en: "Fictitious brand (Forno Nobre, Paranavaí/PR) for demonstration only. Menu items, prices, coupons and simulated orders are illustrative and do not process real sales or deliveries.",
      },
    },
    metrics: [
      { value: "Demo", label: { pt: "Marca fictícia · não é cliente", en: "Fictitious brand · not a client" }, color: "cyan", verified: true },
      { value: "Meio a meio", label: { pt: "Cardápio, carrinho e entrega por bairro", en: "Menu, cart & neighborhood fees" }, color: "green", verified: true },
      { value: "WhatsApp/PIX", label: { pt: "Pedido direto e acompanhamento", en: "Direct order & live tracking" }, color: "purple", verified: true },
      { value: "Cozinha", label: { pt: "Painel /admin e tela de cozinha", en: "/admin panel & kitchen display" }, color: "pink", verified: true },
    ],
    links: {
      live: "https://pizzaria.je4ndev.com",
    },
    primaryCta: "live",
    image: "/projects/captures/modelo-pizzaria-home.webp",
    assetReview: {
      status: "approved",
      sourceUrl: "https://pizzaria.je4ndev.com",
      reviewedAt: "2026-12-31",
      note: {
        pt: "Captura revisada em 1440×900 do site modelo demonstrativo Forno Nobre (marca fictícia, dados ilustrativos — não é trabalho de cliente real).",
        en: "Reviewed 1440×900 capture of the Forno Nobre demonstrative website model (fictitious brand, illustrative seed data — not real client work).",
      },
    },
    gradient: "from-orange-950 via-zinc-900 to-amber-950",
    featured: false,
    casePriority: 23,
  },
  {
    slug: "modelo-de-site-para-reformas",
    title: "Prumo Reformas & Construção",
    description: {
      pt: "Modelo demonstrativo de site para reformas e construção (marca fictícia em Paranavaí/PR) com 14 obras antes e depois, serviços, orçamento e painel /admin.",
      en: "Demonstrative renovation and construction website model (fictitious brand in Paranavaí/PR) with 14 before-and-after works, services, quote form and /admin.",
    },
    shortDescription: {
      pt: "Modelo demonstrativo com marca fictícia (não é cliente real): 14 obras com comparativo antes e depois, serviços, formulário de orçamento público e painel administrativo em /admin.",
      en: "Fictitious-brand demonstrative model (not a real client): 14 before-and-after renovation projects, services catalog, public quote request flow and an /admin dashboard.",
    },
    longDescription: {
      pt: "A Prumo Reformas & Construção (Paranavaí/PR) é um site modelo demonstrativo criado pela JE4NDEV com marca fictícia e portfólio ilustrativo — não é uma empreiteira real nem projeto de cliente. Mostra na prática como empresas de reformas e construção podem apresentar prova visual organizada e receber pedidos de orçamento qualificados: 14 obras de exemplo com comparativo antes e depois, lista de serviços, formulário público de orçamento e painel em /admin pronto para teste com o botão \"Entrar como demonstração\".",
      en: "Prumo Reformas & Construção (Paranavaí/PR) is a demonstrative website model engineered by JE4NDEV with a fictitious brand and illustrative portfolio — it is not a real construction company or client deployment. It demonstrates how renovation businesses can showcase structured visual proof and capture qualified quote requests: 14 sample projects with before-and-after comparisons, services overview, public quote form and an /admin dashboard unlocked via \"Entrar como demonstração\".",
    },
    status: "demo",
    role: "agency-platform",
    audience: ["empresas-de-reformas", "construtoras", "empreiteiros", "engenharia-civil"],
    proofLevel: "public-demo",
    visualKind: "product-screenshot",
    scope: {
      pt: "Site modelo demonstrativo · Marca fictícia · Reformas e construção",
      en: "Demonstrative website model · Fictitious brand · Renovations",
    },
    dateRange: { pt: "Modelo demonstrativo · 2026", en: "Demo template · 2026" },
    category: "Website Demo",
    tags: ["website-demo", "renovation", "construction", "local-business", "admin-panel", "seo"],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Before/After Gallery", "Admin Panel"],
    problem: {
      pt: "Empresas de reforma e construção dependem de fotos espalhadas no WhatsApp e redes sociais para conquistar confiança, sem uma vitrine clara de obras antes e depois nem um fluxo organizado de orçamentos.",
      en: "Renovation and construction firms often rely on scattered chat photos to build trust, lacking an organized before-and-after portfolio and a structured quote intake workflow.",
    },
    solution: {
      pt: "Desenvolvemos este site modelo demonstrativo com 14 obras de exemplo em formato antes e depois, páginas de serviços, orçamento público direto e painel em /admin para gerenciar obras e contatos.",
      en: "We built this demonstrative website model with 14 sample before-and-after projects, service descriptions, a public quote request form and an /admin panel to manage projects and inquiries.",
    },
    deliveryRecord: {
      responsibility: {
        pt: "Design, estrutura de portfólio antes e depois, captação de orçamentos e painel demonstrativo criados pela JE4NDEV.",
        en: "Design, before-and-after portfolio structure, quote intake and interactive demo panel engineered by JE4NDEV.",
      },
      architecture: {
        pt: "Site responsivo com galeria de obras comparativas, detalhamento de serviços, orçamento público e painel administrativo em /admin com entrada demonstrativa.",
        en: "Responsive website with comparative project gallery, service breakdowns, public quote form and one-click demo /admin dashboard.",
      },
      currentState: {
        pt: "No ar em reformas.je4ndev.com com painel aberto para teste em reformas.je4ndev.com/admin usando \"Entrar como demonstração\".",
        en: "Live at reformas.je4ndev.com with sandbox admin access at reformas.je4ndev.com/admin via \"Entrar como demonstração\".",
      },
      limitations: {
        pt: "Marca fictícia (Prumo Reformas & Construção, Paranavaí/PR) usada apenas para demonstração. Obras, garantias e indicadores exibidos dentro da demo são ilustrativos e não representam clientes ou entregas reais de construção.",
        en: "Fictitious brand (Prumo Reformas & Construção, Paranavaí/PR) used purely for demonstration. Sample projects, warranty badges and figures shown inside the demo are illustrative and do not represent real construction clients or jobs.",
      },
    },
    metrics: [
      { value: "Demo", label: { pt: "Marca fictícia · não é cliente", en: "Fictitious brand · not a client" }, color: "cyan", verified: true },
      { value: "14 obras", label: { pt: "Portfólio ilustrativo antes e depois", en: "Sample before & after projects" }, color: "green", verified: true },
      { value: "Orçamento", label: { pt: "Serviços e pedido público online", en: "Services & public quote intake" }, color: "purple", verified: true },
      { value: "/admin", label: { pt: "Painel demonstrativo completo", en: "Interactive demo admin panel" }, color: "pink", verified: true },
    ],
    links: {
      live: "https://reformas.je4ndev.com",
    },
    primaryCta: "live",
    image: "/projects/captures/modelo-reformas-home.webp",
    assetReview: {
      status: "approved",
      sourceUrl: "https://reformas.je4ndev.com",
      reviewedAt: "2026-12-31",
      note: {
        pt: "Captura revisada em 1440×900 do site modelo demonstrativo Prumo Reformas & Construção (marca fictícia, dados ilustrativos — não é trabalho de cliente real).",
        en: "Reviewed 1440×900 capture of the Prumo Reformas & Construção demonstrative website model (fictitious brand, illustrative seed data — not real client work).",
      },
    },
    gradient: "from-stone-900 via-zinc-900 to-amber-950",
    featured: false,
    casePriority: 24,
  },
  {
    slug: "modelo-de-site-para-mecanica",
    title: "Box 44 Centro Automotivo",
    description: {
      pt: "Modelo demonstrativo de site para oficina mecânica (marca fictícia em Paranavaí/PR) com 8 serviços, agendamento, acompanhamento de OS por código e painel /admin.",
      en: "Demonstrative auto repair shop website model (fictitious brand in Paranavaí/PR) with 8 services, booking, work-order tracking by code and an /admin panel.",
    },
    shortDescription: {
      pt: "Modelo demonstrativo com marca fictícia (não é cliente real): 8 serviços automotivos, agendamento online, acompanhamento de ordem de serviço (OS) por código e painel em /admin.",
      en: "Fictitious-brand demonstrative model (not a real client): 8 automotive services, online appointment booking, work-order (OS) status tracking by code and an /admin dashboard.",
    },
    longDescription: {
      pt: "A Box 44 Centro Automotivo (Paranavaí/PR) é um site modelo demonstrativo desenvolvido pela JE4NDEV com marca fictícia e dados ilustrativos — não é uma oficina real nem projeto de cliente. Permite que donos de centros automotivos e oficinas testem na prática um site pensado para reduzir ligações repetitivas e gerar agendamentos: catálogo com 8 serviços, agendamento online, consulta de acompanhamento de OS por código e painel em /admin acessível com o botão \"Entrar como demonstração\".",
      en: "Box 44 Centro Automotivo (Paranavaí/PR) is a demonstrative website model engineered by JE4NDEV with a fictitious brand and illustrative seed data — it is not a real auto shop or client engagement. It lets automotive service shops test a live site built to streamline bookings and cut repetitive status calls: 8 structured services, online scheduling, code-based work-order (OS) tracking and an /admin dashboard unlocked via \"Entrar como demonstração\".",
    },
    status: "demo",
    role: "agency-platform",
    audience: ["oficinas-mecanicas", "centros-automotivos", "auto-eletricas"],
    proofLevel: "public-demo",
    visualKind: "product-screenshot",
    scope: {
      pt: "Site modelo demonstrativo · Marca fictícia · Oficina mecânica",
      en: "Demonstrative website model · Fictitious brand · Auto repair shop",
    },
    dateRange: { pt: "Modelo demonstrativo · 2026", en: "Demo template · 2026" },
    category: "Website Demo",
    tags: ["website-demo", "auto-repair", "local-business", "work-orders", "admin-panel", "seo"],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "OS Tracking", "Admin Panel"],
    problem: {
      pt: "Oficinas mecânicas gastam tempo respondendo no telefone se o carro já ficou pronto e muitas vezes não têm um site claro para explicar serviços e receber agendamentos pelo celular.",
      en: "Auto repair shops spend hours answering status phone calls and often lack a fast mobile site that clearly explains services and accepts online appointment requests.",
    },
    solution: {
      pt: "Montamos este site modelo demonstrativo com 8 serviços automotivos, agendamento online, acompanhamento de ordem de serviço (OS) por código e painel em /admin para atualizar status e atendimentos.",
      en: "We created this demonstrative website model with 8 automotive services, online appointment booking, code-based work-order (OS) tracking and an /admin panel to manage appointments and status updates.",
    },
    deliveryRecord: {
      responsibility: {
        pt: "Design, experiência de agendamento, consulta de OS por código e painel administrativo demonstrativo feitos pela JE4NDEV.",
        en: "Design, online booking experience, code-based work-order lookup and interactive demo admin panel built by JE4NDEV.",
      },
      architecture: {
        pt: "Site responsivo focado em serviços automotivos, formulário de agendamento, consulta pública de OS por código e painel /admin com entrada demonstrativa.",
        en: "Responsive automotive service site with appointment booking, public work-order code lookup and one-click demo /admin panel.",
      },
      currentState: {
        pt: "No ar em mecanica.je4ndev.com e painel aberto para teste em mecanica.je4ndev.com/admin com o botão \"Entrar como demonstração\".",
        en: "Live at mecanica.je4ndev.com with sandbox admin access at mecanica.je4ndev.com/admin via \"Entrar como demonstração\".",
      },
      limitations: {
        pt: "Marca fictícia (Box 44 Centro Automotivo, Paranavaí/PR) criada apenas para demonstração. Os serviços, ordens de serviço de exemplo, endereço e números exibidos na interface são ilustrativos e não correspondem a uma oficina real.",
        en: "Fictitious brand (Box 44 Centro Automotivo, Paranavaí/PR) built purely for demonstration. Sample services, work orders, address and metrics displayed inside the UI are illustrative and do not belong to a real repair shop.",
      },
    },
    metrics: [
      { value: "Demo", label: { pt: "Marca fictícia · não é cliente", en: "Fictitious brand · not a client" }, color: "cyan", verified: true },
      { value: "8 serviços", label: { pt: "Catálogo automotivo estruturado", en: "Structured automotive services" }, color: "green", verified: true },
      { value: "OS por código", label: { pt: "Agendamento e consulta online", en: "Booking & online status lookup" }, color: "purple", verified: true },
      { value: "/admin", label: { pt: "Painel demonstrativo completo", en: "Interactive demo admin panel" }, color: "pink", verified: true },
    ],
    links: {
      live: "https://mecanica.je4ndev.com",
    },
    primaryCta: "live",
    image: "/projects/captures/modelo-mecanica-home.webp",
    assetReview: {
      status: "approved",
      sourceUrl: "https://mecanica.je4ndev.com",
      reviewedAt: "2026-12-31",
      note: {
        pt: "Captura revisada em 1440×900 do site modelo demonstrativo Box 44 Centro Automotivo (marca fictícia, dados ilustrativos — não é trabalho de cliente real).",
        en: "Reviewed 1440×900 capture of the Box 44 Centro Automotivo demonstrative website model (fictitious brand, illustrative seed data — not real client work).",
      },
    },
    gradient: "from-zinc-900 via-slate-900 to-orange-950",
    featured: false,
    casePriority: 25,
  },
];
