export type ServiceLocale = "pt" | "en";

type LocalizedText = Record<ServiceLocale, string>;

export interface ServiceOffer {
  id: "saas" | "automation" | "agents" | "mobile-apps" | "websites" | "landing-pages";
  slugs: Record<ServiceLocale, string>;
  label: LocalizedText;
  title: LocalizedText;
  metaTitle: LocalizedText;
  metaDescription: LocalizedText;
  hero: LocalizedText;
  intro: LocalizedText;
  buyerFit: LocalizedText[];
  deliverables: LocalizedText[];
  process: Array<{
    title: LocalizedText;
    description: LocalizedText;
  }>;
  faq: Array<{
    question: LocalizedText;
    answer: LocalizedText;
  }>;
  relatedProjectSlugs: string[];
  relatedProjectReasons: Record<string, LocalizedText>;
  whatsappPrompt: LocalizedText;
}

export const serviceOffers: ServiceOffer[] = [
  {
    id: "saas",
    slugs: { pt: "desenvolvimento-saas", en: "saas-development" },
    label: { pt: "Engenharia de produto", en: "Product engineering" },
    title: {
      pt: "Desenvolvimento de SaaS e sistemas sob medida",
      en: "Custom software and SaaS MVP development",
    },
    metaTitle: {
      pt: "Desenvolvimento de SaaS e MVP Sob Medida | JE4NDEV",
      en: "Custom SaaS MVP & Software Engineering Studio | JE4NDEV",
    },
    metaDescription: {
      pt: "Transforme conhecimento de setor em um MVP SaaS ou sistema sob medida. Operamos 8 produtos no ar e entregamos o Marco 1 em código próprio, sem lock-in.",
      en: "Turn domain knowledge into a live SaaS MVP or custom system. We run 8 own products and ship a fixed-scope Milestone 1 in your repo — zero lock-in.",
    },
    hero: {
      pt: "Transforme seu conhecimento de setor em software próprio — começando pelo menor fluxo testável, sólido para escalar.",
      en: "Turn the workflow you know into software people rely on. Cut the idea to a focused first slice you can test early and scale cleanly.",
    },
    intro: {
      pt: "Para fundadores e especialistas que conhecem um setor por dentro, têm acesso a usuários reais e querem transformar um problema recorrente em produto próprio ou substituir planilhas por um sistema sob medida. Cortamos sua ideia até o primeiro MVP verificável — com hipóteses claras, regras de negócio reais e código seu desde o início. Hospedagem, serviços de terceiros e evolução contínua ficam transparentes na proposta.",
      en: "For founders with domain knowledge and teams outgrowing spreadsheets. We narrow your idea into a verifiable first MVP around real users, clear hypotheses, and clean production architecture — directly with the engineer building it. Ownership, hosting, third-party services, and ongoing evolution are laid out clearly in the proposal.",
    },
    buyerFit: [
      {
        pt: "A operação depende de planilhas, mensagens e retrabalho para manter dados sincronizados.",
        en: "The operation depends on spreadsheets, messages and rework to keep data synchronized.",
      },
      {
        pt: "Existe uma ideia validada, mas falta transformar o fluxo em um MVP com arquitetura evolutiva.",
        en: "There is a validated idea, but the workflow still needs to become an MVP with an evolvable architecture.",
      },
      {
        pt: "Um produto existente precisa de autenticação, permissões, billing, painel administrativo ou resgate técnico.",
        en: "An existing product needs authentication, permissions, billing, an admin panel or technical recovery.",
      },
    ],
    deliverables: [
      { pt: "Fluxo atual, usuários e critério de aceite", en: "Current workflow, users and acceptance criteria" },
      { pt: "Arquitetura e recorte do primeiro marco", en: "Architecture and first milestone slice" },
      { pt: "Interface responsiva e estados reais", en: "Responsive interface and real states" },
      { pt: "Backend, banco, autenticação e permissões", en: "Backend, database, authentication and permissions" },
      { pt: "Integrações e billing quando fazem parte do escopo", en: "Integrations and billing when included in scope" },
      { pt: "Preview, QA, documentação e handoff", en: "Preview, QA, documentation and handoff" },
    ],
    process: [
      {
        title: { pt: "Diagnóstico", en: "Diagnosis" },
        description: {
          pt: "Partimos do seu conhecimento do setor, do problema recorrente, dos usuários a que você tem acesso e das hipóteses que precisam ser testadas.",
          en: "We start with your industry knowledge, the recurring problem, the users you can reach and the hypotheses to test.",
        },
      },
      {
        title: { pt: "Primeiro marco", en: "First milestone" },
        description: {
          pt: "Fechamos entregáveis, exclusões, aceite, prazo e investimento antes do build.",
          en: "We define deliverables, exclusions, acceptance, timeline and investment before the build.",
        },
      },
      {
        title: { pt: "Preview navegável", en: "Navigable preview" },
        description: {
          pt: "Você abre, testa e valida o fluxo antes do próximo marco.",
          en: "You open, test and validate the workflow before the next milestone.",
        },
      },
      {
        title: { pt: "Aceite e produção", en: "Acceptance and production" },
        description: {
          pt: "Rodamos os gates definidos e fazemos deploy ou handoff conforme o contrato.",
          en: "We run the agreed gates and deploy or hand off according to the engagement.",
        },
      },
    ],
    faq: [
      {
        question: { pt: "Você trabalha apenas com MVP?", en: "Do you only build MVPs?" },
        answer: {
          pt: "Não. Posso construir o primeiro marco de um produto novo, evoluir um sistema em produção ou recuperar uma base existente. O recorte depende do risco e do resultado esperado.",
          en: "No. I can build the first milestone of a new product, evolve a production system or recover an existing codebase. The slice depends on risk and expected outcome.",
        },
      },
      {
        question: { pt: "O código e os dados ficam comigo?", en: "Do I keep the code and data?" },
        answer: {
          pt: "A propriedade, o repositório, os acessos e o handoff são definidos na proposta. A arquitetura evita dependência forçada da JE4NDEV.",
          en: "Ownership, repository access, credentials and handoff are defined in the proposal. The architecture avoids forced dependency on JE4NDEV.",
        },
      },
      {
        question: { pt: "Quanto tempo leva?", en: "How long does it take?" },
        answer: {
          pt: "O prazo final só é definido depois de mapear integrações, dados, risco e critério de aceite. A proposta sempre começa por um primeiro marco verificável.",
          en: "The final timeline is defined only after mapping integrations, data, risk and acceptance criteria. The proposal always starts with a verifiable first milestone.",
        },
      },
      {
        question: { pt: "Preciso chegar com a ideia validada?", en: "Do I need a validated idea?" },
        answer: {
          pt: "Não precisa chegar com respostas prontas. Ajuda trazer seu conhecimento do setor, o problema que observa e acesso a pessoas que o enfrentam. Juntos definimos uma hipótese e o que um primeiro recorte pode testar; isso reduz incerteza, mas não garante product-market fit, receita ou adoção.",
          en: "You do not need all the answers up front. It helps to bring your industry knowledge, the problem you see and access to people who experience it. Together we define a hypothesis and what a first slice can test; that can reduce uncertainty, but it does not guarantee product-market fit, revenue or adoption.",
        },
      },
    ],
    relatedProjectSlugs: ["archscene", "fullcommerce360", "nexpanel"],
    relatedProjectReasons: {
      archscene: { pt: "Exemplo de produto SaaS com fluxo de render, créditos e revisão de resultados.", en: "A SaaS product example with rendering, credits and result-review workflows." },
      fullcommerce360: { pt: "Exemplo de produto operacional com integrações e etapas de revisão.", en: "An operational product example with integrations and review steps." },
      nexpanel: { pt: "Produto operacional público com módulos, permissões e fluxo por conta.", en: "A public operational product with modules, permissions and account-scoped workflows." },
    },
    whatsappPrompt: {
      pt: "Olá! Quero avaliar um SaaS ou sistema sob medida. Meu gargalo hoje é: ",
      en: "Hi! I want to evaluate a custom SaaS or internal system. My current bottleneck is: ",
    },
  },
  {
    id: "automation",
    slugs: { pt: "automacoes-ia", en: "ai-automation" },
    label: { pt: "Automação operacional", en: "Operational automation" },
    title: {
      pt: "Automações com IA e integrações para operações reais",
      en: "AI workflow automation and API integrations",
    },
    metaTitle: {
      pt: "Automação em Código, APIs e IA para Operações | JE4NDEV",
      en: "Code-First AI Automation & API Integrations | JE4NDEV",
    },
    metaDescription: {
      pt: "Integre APIs, ERP, CRM e WhatsApp em código auditável com logs, retry e aprovação humana — sem depender de fluxos frágeis. Escopo fechado por marcos.",
      en: "Connect APIs, CRMs and spreadsheets with auditable code, retries and human review — no fragile no-code glue. Fixed-scope Milestone 1 in EN and PT.",
    },
    hero: {
      pt: "Automatize o trabalho repetitivo com código auditável — mantendo logs, tratamento de exceções e decisão humana no controle.",
      en: "Connect your tools with auditable code. Automate repeatable steps while keeping logs, retries, and human review firmly in control.",
    },
    intro: {
      pt: "Para operações que perdem horas movendo dados entre planilhas, WhatsApp, CRM, ERP e gateways. Projetamos integrações em código próprio com validação, logs e tratamento de exceções — usando IA apenas onde interpretação ou geração realmente traz ganho. Hermes, OpenClaw ou outra ferramenta entram apenas quando fizerem sentido técnico e constarem na proposta, com contas externas e manutenção acordadas com transparência.",
      en: "For teams copying the same data across spreadsheets, inboxes, and business tools. We connect your APIs with auditable code, retries, and clear human fallback — adding AI where interpretation or generation genuinely helps. Third-party usage, accounts, and ongoing maintenance are defined upfront in the proposal.",
    },
    buyerFit: [
      {
        pt: "O time copia dados entre WhatsApp, CRM, ERP, marketplace, pagamento e planilhas.",
        en: "The team copies data across WhatsApp, CRM, ERP, marketplaces, payments and spreadsheets.",
      },
      {
        pt: "Tarefas repetitivas consomem horas, mas algumas decisões ainda precisam de aprovação humana.",
        en: "Repetitive tasks consume hours, while some decisions still require human approval.",
      },
      {
        pt: "A empresa já tentou automatizar, mas não tem logs, fallback, segurança ou dono do processo.",
        en: "The company tried to automate, but lacks logs, fallback, security or process ownership.",
      },
    ],
    deliverables: [
      { pt: "Mapa do processo atual e dos sistemas envolvidos", en: "Map of the current process and connected systems" },
      { pt: "Critério de automação, exceções e aprovação humana", en: "Automation rules, exceptions and human approvals" },
      { pt: "Integrações via API, webhook ou conectores adequados", en: "Integrations through APIs, webhooks or suitable connectors" },
      { pt: "Logs, idempotência, retry e alertas conforme o risco", en: "Logs, idempotency, retries and alerts according to risk" },
      { pt: "Painel ou relatório para acompanhar o resultado", en: "Dashboard or report to track the outcome" },
      { pt: "Documentação e rotina de operação", en: "Documentation and operating routine" },
    ],
    process: [
      {
        title: { pt: "Observe", en: "Observe" },
        description: { pt: "Medimos frequência, custo, erro e decisão no fluxo atual.", en: "We measure frequency, cost, errors and decisions in the current flow." },
      },
      {
        title: { pt: "Recorte", en: "Scope" },
        description: { pt: "Escolhemos o trecho com valor e risco controlável.", en: "We select the slice with useful value and controllable risk." },
      },
      {
        title: { pt: "Integre", en: "Integrate" },
        description: { pt: "Conectamos sistemas com logs, fallback e permissões.", en: "We connect systems with logs, fallback and permissions." },
      },
      {
        title: { pt: "Meça", en: "Measure" },
        description: { pt: "Validamos tempo poupado, erros evitados e exceções restantes.", en: "We validate time saved, avoided errors and remaining exceptions." },
      },
    ],
    faq: [
      {
        question: { pt: "Toda automação precisa usar IA?", en: "Does every automation need AI?" },
        answer: {
          pt: "Não. Regras determinísticas são preferíveis quando resolvem o problema com menor custo e risco. IA entra quando interpretação, classificação ou geração realmente agrega valor.",
          en: "No. Deterministic rules are preferable when they solve the problem with lower cost and risk. AI is used when interpretation, classification or generation adds real value.",
        },
      },
      {
        question: { pt: "Vocês usam n8n?", en: "Do you use n8n?" },
        answer: {
          pt: "A implementação é escolhida conforme controle, volume, manutenção e ambiente. A JE4NDEV prioriza código e integrações auditáveis quando o fluxo é crítico.",
          en: "Implementation is chosen according to control, volume, maintenance and environment. JE4NDEV prioritizes code and auditable integrations for critical workflows.",
        },
      },
      {
        question: { pt: "Dá para combinar o sistema com um bot ou agente?", en: "Can the system work with a bot or agent?" },
        answer: {
          pt: "Pode fazer sentido integrar APIs e bots, inclusive avaliar Hermes ou OpenClaw para tarefas delimitadas, permissões e operação. A ferramenta depende do processo, do ambiente e dos acessos; isso não significa que qualquer agente seja adequado nem implica vínculo ou certificação oficial. O que será configurado fica descrito na proposta.",
          en: "It can make sense to connect APIs and bots, including evaluating Hermes or OpenClaw for bounded tasks, permissions and operation. Tool choice depends on the workflow, runtime and access; this does not mean every agent is suitable or imply official affiliation or certification. The configuration is specified in the proposal.",
        },
      },
      {
        question: { pt: "Como evitam ações erradas?", en: "How do you prevent incorrect actions?" },
        answer: {
          pt: "O desenho pode incluir validação, idempotência, limites, dry-run, aprovação humana, rollback e trilha de auditoria, proporcionalmente ao risco.",
          en: "The design can include validation, idempotency, limits, dry runs, human approval, rollback and audit trails in proportion to risk.",
        },
      },
    ],
    relatedProjectSlugs: ["nora", "fullcommerce360", "urlpivot", "nexpanel"],
    relatedProjectReasons: {
      nora: { pt: "Assistente em produção no site, com briefing de projeto, contato autorizado e retorno humano.", en: "A live website assistant with a project brief, consent-based contact capture and human follow-up." },
      fullcommerce360: { pt: "Mostra integração entre pesquisa, revisão de anúncio e operação de marketplace.", en: "Shows connected research, listing review and marketplace operations." },
      urlpivot: { pt: "Demonstra regras automatizadas para links, QR Codes e páginas de campanha.", en: "Demonstrates automated rules for links, QR codes and campaign pages." },
      nexpanel: { pt: "Exemplo de fluxos operacionais, permissões e registro de atividades.", en: "An example of operational workflows, permissions and activity records." },
    },
    whatsappPrompt: {
      pt: "Olá! Quero avaliar uma automação. O processo repetitivo hoje é: ",
      en: "Hi! I want to evaluate an automation. The repetitive process today is: ",
    },
  },
  {
    id: "agents",
    slugs: { pt: "agentes-ia-privados", en: "private-ai-agents" },
    label: { pt: "Agentes de IA para empresas e uso privado", en: "Custom business AI agents & private assistants" },
    title: {
      pt: "Agentes de IA sob medida para sua empresa ou rotina",
      en: "Custom AI agents for your business, website or daily workflow",
    },
    metaTitle: {
      pt: "Agentes de IA Sob Medida para Sua Empresa (Código & MCP) | JE4NDEV",
      en: "Custom Business AI Agents & Private Assistants (MCP) | JE4NDEV",
    },
    metaDescription: {
      pt: "Crie agentes de IA sob medida para sua empresa: WhatsApp, e-mail, CRM e documentos internos em código próprio com MCP, permissões, custos claros e gate humano.",
      en: "Build custom AI agents for your business: WhatsApp, email, CRM and internal docs in versioned code with MCP tools, permissions, clear costs and human handoff.",
    },
    hero: {
      pt: "Crie agentes de IA para sua empresa em código próprio e MCP — conectados ao WhatsApp, e-mail, CRM e documentos reais, com permissões explícitas e controle humano.",
      en: "Build custom AI agents for your business in versioned code and MCP — wired to WhatsApp, email, CRM and real docs with explicit permissions and human takeover.",
    },
    intro: {
      pt: "Para empresas, profissionais autônomos e pessoas físicas que querem um agente de IA útil de verdade — conectado ao atendimento no WhatsApp/webchat (como na Elozi), envio e triagem de e-mails (MepMail), CRM ou documentos internos, nunca um chatbot genérico nem fluxo frágil em no-code. Definimos a tarefa exata, política de memória, integrações, ferramentas MCP e permissões antes do build; Hermes ou OpenClaw podem ser avaliados quando adequados ao ambiente. Custos de provedor externo e manutenção ficam claros na proposta.",
      en: "For companies, independent professionals and individuals who need a grounded business AI agent — wired to WhatsApp/webchat support (like Elozi), transactional email workflows (MepMail), CRM or internal docs, never a generic chatbot or brittle no-code chain. We define the exact task, memory policy, MCP tools, integrations and human handoff before building, evaluating Hermes or OpenClaw when fit for the runtime. Provider usage and ongoing maintenance are agreed upfront.",
    },
    buyerFit: [
      {
        pt: "Sua empresa quer um agente de IA no atendimento (WhatsApp/webchat), qualificação comercial ou suporte nível 1 com transferência imediata para a equipe humana.",
        en: "Your business wants an AI agent for WhatsApp/webchat support, lead qualification or tier-1 triage with instant handoff to your human team.",
      },
      {
        pt: "Sua operação precisa de agentes que consultem documentos, ERP, CRM ou e-mail com ferramentas MCP autorizadas, logs de auditoria e aprovação humana antes de agir.",
        en: "Your operations need agents that read internal docs, ERP, CRM or email via authorized MCP tools, with audit logs and human approval before acting.",
      },
      {
        pt: "Você trabalha por conta própria ou quer um assistente privado para organizar tarefas, estudos, pesquisa e consulta segura aos seus próprios arquivos.",
        en: "You work independently or want a private assistant to organize tasks, study, research and consult your own documents securely.",
      },
    ],
    deliverables: [
      { pt: "Mapeamento da tarefa-alvo, departamentos/usuários e critério objetivo de aceite", en: "Target task mapping, business roles/users and objective acceptance criteria" },
      { pt: "Arquitetura do agente em código versionado: identidade, contexto aterrado e política de memória", en: "Versioned-code agent architecture: identity, grounded context and memory policy" },
      { pt: "Ferramentas autorizadas, servidores MCP e permissões por perfil; Hermes ou OpenClaw podem ser avaliados quando adequados ao caso", en: "Permitted tools, MCP servers and role-based access; Hermes or OpenClaw can be evaluated when suitable for the use case" },
      { pt: "Travas de segurança, logs de auditoria, controle de custos/latência, fallback e gates humanos", en: "Safety guardrails, audit logs, cost/latency controls, fallbacks and human gates" },
      { pt: "Instalação em VPS do cliente ou ambiente definido na proposta (sem lock-in)", en: "Deployment to a client VPS or environment agreed in the proposal (zero lock-in)" },
      { pt: "Documentação operacional, runbook de manutenção e transferência integral de acessos", en: "Operational documentation, maintenance runbook and full access transfer" },
    ],
    process: [
      {
        title: { pt: "Tarefa concreta", en: "Concrete task" },
        description: { pt: "Começamos pelo trabalho e pela decisão, não por um agente genérico.", en: "We start from the work and decision, not a generic agent." },
      },
      {
        title: { pt: "Permissões", en: "Permissions" },
        description: { pt: "Definimos dados, ferramentas, limites e ações bloqueadas.", en: "We define data, tools, limits and blocked actions." },
      },
      {
        title: { pt: "Execução observável", en: "Observable execution" },
        description: { pt: "Cada etapa relevante gera contexto e evidência para revisão.", en: "Each relevant step creates context and evidence for review." },
      },
      {
        title: { pt: "Gate humano", en: "Human gate" },
        description: { pt: "Ações de risco param para aprovação e ficam auditáveis.", en: "Risky actions stop for approval and remain auditable." },
      },
    ],
    faq: [
      {
        question: { pt: "Preciso ter uma empresa para contratar?", en: "Do I need a business to hire you?" },
        answer: {
          pt: "Não. Atendemos pessoas físicas e jurídicas e podemos criar um assistente de IA personalizado para uso pessoal ou profissional. Organização de tarefas, apoio a estudos, pesquisa e consulta aos seus documentos são exemplos. As funções, ferramentas conectadas, permissões e custos são combinados conforme sua necessidade.",
          en: "No. We work with individuals and businesses and can create a personalized AI assistant for personal or professional use. Task organization, study support, research and consulting your documents are examples. Functions, connected tools, permissions and costs are agreed around your needs.",
        },
      },
      {
        question: { pt: "É um chatbot?", en: "Is this a chatbot?" },
        answer: {
          pt: "Pode ter interface conversacional, mas o foco é executar uma tarefa operacional com contexto, ferramentas, memória e controles definidos.",
          en: "It may have a conversational interface, but the focus is executing an operational task with defined context, tools, memory and controls.",
        },
      },
      {
        question: { pt: "Que integrações e implantação estão incluídas?", en: "Which integrations and deployment are included?" },
        answer: {
          pt: "O primeiro passo é definir a tarefa, os sistemas e as APIs acessíveis, permissões, ambiente de execução e critério de aceite. A proposta lista cada integração e se a implantação será em VPS do cliente ou outro ambiente acordado. Licenças, contas, infraestrutura e conectores de terceiros não são presumidos como incluídos.",
          en: "We first define the task, accessible systems and APIs, permissions, runtime and acceptance criteria. The proposal lists each integration and whether deployment is to a client-owned VPS or another agreed environment. Third-party licenses, accounts, infrastructure and connectors are not assumed to be included.",
        },
      },
      {
        question: { pt: "Meus dados vão para treino?", en: "Will my data be used for training?" },
        answer: {
          pt: "A hospedagem do agente e o provedor de modelo são decisões diferentes. Antes do trabalho, combinamos quais dados podem sair do ambiente, qual provedor externo ou modelo local será usado, as configurações de retenção e uso para treinamento disponíveis no provedor e os custos. Não presumo que dados enviados a um serviço externo sejam privados ou excluídos de treinamento; isso depende dos termos e configurações vigentes desse provedor. Hospedagem privada não significa que todo modelo rode localmente.",
          en: "Agent hosting and model provider are separate choices. Before work begins, we agree what data may leave the environment, which external provider or local model will be used, the provider's available retention and training settings, and usage costs. I do not assume data sent to an external service is private or excluded from training; that depends on the provider's current terms and settings. Private hosting does not mean every model runs locally.",
        },
      },
      {
        question: { pt: "O agente pode publicar ou gastar sozinho?", en: "Can the agent publish or spend autonomously?" },
        answer: {
          pt: "Ações externas, gastos, produção e dados sensíveis devem ter permissões explícitas e gates proporcionais ao risco. Autonomia não significa ausência de controle.",
          en: "External actions, spending, production and sensitive data require explicit permissions and risk-proportionate gates. Autonomy does not mean lack of control.",
        },
      },
      {
        question: { pt: "Como ficam os acessos e a manutenção?", en: "What happens to access and maintenance?" },
        answer: {
          pt: "A proposta registra ferramentas autorizadas, integrações, ambiente, entregáveis, exclusões, aceite e eventual período de suporte. Ao encerrar, o handoff inclui documentação e transferência de acessos conforme o combinado; esses acessos podem ser revogados pelo responsável pela infraestrutura. Hospedagem, consumo de modelos, suporte recorrente e manutenção contínua são itens separados, salvo previsão expressa na proposta. Segurança, privacidade ou conformidade regulatória dependem do ambiente e das obrigações aplicáveis e não são garantidas apenas pela instalação.",
          en: "The proposal records permitted tools, integrations, runtime, deliverables, exclusions, acceptance and any support period. At close, handoff includes documentation and access transfer as agreed; access can be revoked by the infrastructure owner. Hosting, model usage, recurring support and ongoing maintenance are separate unless expressly included in the proposal. Security, privacy or regulatory compliance depend on the environment and applicable obligations and are not guaranteed by installation alone.",
        },
      },
      {
        question: { pt: "Hermes ou OpenClaw são obrigatórios ou oficiais?", en: "Are Hermes or OpenClaw required or official?" },
        answer: {
          pt: "Não. Podemos avaliar Hermes ou OpenClaw como opções de configuração e integração para uma tarefa definida, considerando permissões e operação. A ferramenta é escolhida conforme o ambiente e o caso; este serviço não declara vínculo ou certificação oficial e não promete compatibilidade universal.",
          en: "No. Hermes or OpenClaw may be evaluated as configuration and integration options for a defined task, including permissions and operation. Tool choice depends on the runtime and use case; this service claims no official affiliation or certification and does not promise universal compatibility.",
        },
      },
    ],
    relatedProjectSlugs: ["elozi", "mepmail", "nora", "hermes-agentes", "openclaw-gateway"],
    relatedProjectReasons: {
      elozi: { pt: "Caixa compartilhada de WhatsApp e webchat em produção onde humanos e agentes MCP trabalham juntos.", en: "Live shared WhatsApp and webchat inbox where human teams and MCP agents collaborate under workspace permissions." },
      mepmail: { pt: "Infraestrutura de e-mail transacional com servidor MCP pronto para agentes enviarem e monitorarem notificações.", en: "Transactional email infrastructure exposing an MCP server so authorized agents can send and track operational mail." },
      nora: { pt: "Assistente em produção no site, com briefing de projeto, contato autorizado e retorno humano.", en: "A live website assistant with a project brief, consent-based contact capture and human follow-up." },
      "hermes-agentes": { pt: "Laboratório próprio que demonstra configuração de perfis, ferramentas e revisão; não é case de cliente.", en: "An in-house lab demonstrating profile, tool and review configuration; not a client case." },
      "openclaw-gateway": { pt: "Demonstra infraestrutura privada para conectar modelos e ferramentas; demonstração restrita.", en: "Demonstrates private infrastructure connecting models and tools; restricted demo." },
    },
    whatsappPrompt: {
      pt: "Olá! Quero avaliar um agente de IA privado. A tarefa que ele precisa executar é: ",
      en: "Hi! I want to evaluate a private AI agent. The task it needs to execute is: ",
    },
  },
  {
    id: "mobile-apps",
    slugs: { pt: "criacao-de-aplicativos", en: "mobile-app-development" },
    label: { pt: "Aplicativos & Google Play Store", en: "Mobile apps & Google Play Store" },
    title: {
      pt: "Criação de aplicativos Android e publicação na Google Play Store",
      en: "Custom Android & mobile app development and Google Play publishing",
    },
    metaTitle: {
      pt: "Criação de Aplicativos Android e Google Play Store | JE4NDEV",
      en: "Custom Android & Mobile App Development + Play Store | JE4NDEV",
    },
    metaDescription: {
      pt: "Desenvolva seu aplicativo sob medida com backend próprio, QA em aparelho Android real e publicação na Google Play Store — código seu, sem lock-in.",
      en: "Build a custom Android or cross-platform mobile app with its own backend, real-device QA and Google Play Store publishing — full repo ownership.",
    },
    hero: {
      pt: "Do primeiro fluxo validado ao aplicativo publicado na Google Play Store — com backend próprio, testes em aparelho real e conformidade de loja.",
      en: "From a scoped first milestone to a published Google Play Store release — engineered with your own backend, real Android device QA and store compliance.",
    },
    intro: {
      pt: "Para fundadores, empresas e donos de SaaS que precisam colocar um aplicativo real no bolso do usuário — seja um app Android/multiplataforma novo (React Native/Expo ou PWA instalável) ou o companion mobile de um sistema web já existente. Cuidamos da arquitetura, autenticação, notificações, testes em dispositivo Android físico, política de privacidade, ficha Data Safety e preparação da publicação na Google Play Console, com escopo e contas de loja definidos antes do início.",
      en: "For founders, businesses and SaaS teams that need a real mobile app in users' hands — either a new Android/cross-platform build (React Native/Expo or installable PWA) or a mobile companion for an existing web product. We engineer the app, backend, authentication, real Android device QA, privacy/Data Safety disclosures and Google Play Console release workflow, with scope and store account responsibilities agreed upfront.",
    },
    buyerFit: [
      {
        pt: "Você já tem um SaaS, comunidade ou operação web e precisa de um aplicativo mobile conectado ao mesmo banco e regras de negócio.",
        en: "You already run a SaaS, community or web operation and need a mobile app connected to the same database and business rules.",
      },
      {
        pt: "Você quer lançar um aplicativo Android sob medida na Google Play Store sem travar em reprovações de política, Data Safety ou testes fechados.",
        en: "You want to launch a custom Android app on Google Play without getting stuck in policy rejections, Data Safety errors or closed-testing bottlenecks.",
      },
      {
        pt: "Você precisa recuperar, atualizar API level/SDK ou profissionalizar um aplicativo existente com código limpo e repositório sob seu controle.",
        en: "You need to recover, upgrade target API levels/SDKs or stabilize an existing app with clean code and full repository ownership.",
      },
    ],
    deliverables: [
      { pt: "Recorte do Marco 1 mobile: telas principais, navegação, estados offline/erro e critério de aceite", en: "Milestone 1 mobile slice: core screens, navigation, offline/error states and acceptance criteria" },
      { pt: "App Android/multiplataforma em código próprio integrado ao backend, autenticação e banco", en: "Android/cross-platform app in your repo wired to backend, authentication and database" },
      { pt: "QA funcional em dispositivo Android físico real (instalação, permissões, performance e telas pequenas)", en: "Functional QA on a real physical Android device (install, permissions, performance and small viewports)" },
      { pt: "Preparação completa para Google Play Console: AAB assinado, Data Safety, classificação, screenshots e política de privacidade", en: "Complete Google Play Console readiness: signed AAB, Data Safety form, ratings, screenshots and privacy policy" },
      { pt: "Trilha de teste fechado/interno e acompanhamento da submissão inicial à revisão da loja", en: "Internal/closed testing track setup and support through initial store review submission" },
      { pt: "Documentação de build, keystore/signing sob controle do cliente e handoff completo", en: "Build documentation, client-controlled signing/keystore guidance and full handoff" },
    ],
    process: [
      {
        title: { pt: "Escopo mobile e loja", en: "Mobile & store scope" },
        description: {
          pt: "Definimos se o melhor caminho é app nativo/Expo ou PWA, mapeamos permissões sensíveis e validamos os requisitos da Google Play antes de escrever código.",
          en: "We decide whether Expo/React Native or PWA fits best, audit sensitive permissions and check Google Play policy requirements before writing code.",
        },
      },
      {
        title: { pt: "Build + QA real", en: "Build & real-device QA" },
        description: {
          pt: "Construímos o primeiro marco com backend e testamos em aparelho Android físico para validar login, formulários, rede instável e layout real.",
          en: "We build the first milestone with its backend and verify login, forms, unstable networks and real layouts on a physical Android device.",
        },
      },
      {
        title: { pt: "Publicação na Play Store", en: "Play Store submission" },
        description: {
          pt: "Empacotamos o AAB assinado, revisamos ficha Data Safety, metadados e assets de loja, e conduzimos os testes internos/fechados até a submissão.",
          en: "We package the signed AAB, review Data Safety disclosures, store metadata and screenshots, and guide internal/closed testing through submission.",
        },
      },
    ],
    faq: [
      {
        question: { pt: "O aplicativo fica publicado na minha conta da Google Play?", en: "Is the app published under my own Google Play account?" },
        answer: {
          pt: "Sim, o recomendado é publicar na conta Google Play Console da sua empresa/organização para que você mantenha controle total do app, marca, assinatura e receita. A taxa única de registro de desenvolvedor e a aprovação da conta são responsabilidades do cliente junto ao Google.",
          en: "Yes — publishing under your own Google Play Console account is strongly recommended so you keep full ownership of the app, brand, signing and revenue. Google's one-time developer registration fee and account verification stay with the client.",
        },
      },
      {
        question: { pt: "Vocês garantem aprovação imediata na Google Play Store ou número de downloads?", en: "Do you guarantee instant Google Play approval or download volume?" },
        answer: {
          pt: "Não. Entregamos o app em conformidade técnica, com QA em aparelho real, AAB assinado e ficha Data Safety revisada, o que reduz retrabalho e reprovações comuns. Porém, prazo de revisão, aprovação final da loja, posicionamento ASO e volume de downloads dependem exclusivamente das políticas do Google e da distribuição/demanda do produto.",
          en: "No. We deliver a technically compliant build with real-device QA, signed AAB and reviewed Data Safety forms, reducing avoidable rejections. Final review timing, store approval, ASO rankings and download volume depend on Google's policies and your product distribution.",
        },
      },
      {
        question: { pt: "Preciso fazer Android e iOS ao mesmo tempo logo no Marco 1?", en: "Do I need both Android and iOS in Milestone 1?" },
        answer: {
          pt: "Na maioria dos projetos, começar validando o fluxo principal com base multiplataforma (React Native/Expo) e publicar primeiro na Google Play reduz custo e acelera o aprendizado real com usuários, deixando a publicação na Apple App Store como marco seguinte quando o fluxo estiver provado.",
          en: "In most engagements, building on a cross-platform codebase (React Native/Expo) and shipping on Google Play first lowers upfront risk and validates real usage faster, with Apple App Store release scheduled cleanly as a follow-up milestone.",
        },
      },
      {
        question: { pt: "E a exigência de testes fechados da Google Play para contas pessoais?", en: "What about Google Play's closed-testing requirement for personal accounts?" },
        answer: {
          pt: "Contas pessoais recentes exigem teste fechado com testadores opt-in por 14 dias antes de liberar produção; contas de organização verificadas (com D-U-N-S) seguem trilha diferente. Mapeamos isso já no diagnóstico para não surpreender seu cronograma.",
          en: "New personal developer accounts require a 14-day closed test with opted-in testers before production release, while verified organization accounts follow a separate track. We map this during diagnosis so your launch schedule has zero surprises.",
        },
      },
    ],
    relatedProjectSlugs: ["familypoints", "arremata-radar", "fullcommerce360"],
    relatedProjectReasons: {
      familypoints: { pt: "Produto mobile-first de rotinas diárias com autenticação, espaço privado/compartilhado e experiência de app.", en: "Mobile-first consumer routines product with auth, private/shared spaces and app-grade UX." },
      "arremata-radar": { pt: "Plataforma instalável (PWA/manifest) com mapa satélite, filtros rápidos e ficha móvel para decisão em campo.", en: "Installable mobile-ready platform (PWA/manifest) with satellite map, fast filters and field-ready property cards." },
      fullcommerce360: { pt: "Sistema operacional com backend, autenticação e fluxo estruturado pronto para extensão mobile.", en: "Operational system with backend, auth and structured workflows ready for mobile companion clients." },
    },
    whatsappPrompt: {
      pt: "Olá! Quero avaliar a criação de um aplicativo Android / publicação na Google Play Store. O que o app precisa fazer é: ",
      en: "Hi! I want to discuss building a custom Android / mobile app and publishing it on Google Play. What the app needs to do is: ",
    },
  },
  {
    id: "websites",
    slugs: { pt: "criacao-de-sites", en: "business-websites" },
    label: { pt: "Sites profissionais", en: "Professional websites" },
    title: {
      pt: "Criação de sites para profissionais e empresas",
      en: "Custom website design and development",
    },
    metaTitle: {
      pt: "Empresa de Criação de Sites Profissionais Sob Medida | JE4NDEV",
      en: "Custom Business Websites Built for Clarity & Speed | JE4NDEV",
    },
    metaDescription: {
      pt: "Criação de sites profissionais sob medida em Next.js, rápidos no celular e focados em leads — sem templates genéricos. Veja 8 produtos no ar e peça escopo.",
      en: "Custom Next.js websites built for speed, clear messaging and qualified leads — no bloated templates. Inspect our 8 live products and scope Milestone 1.",
    },
    hero: {
      pt: "Um site rápido e direto ao ponto que explica seu valor em segundos e conduz o visitante certo ao contato.",
      en: "A fast, high-clarity website that explains what you do in seconds and moves the right visitor straight to action.",
    },
    intro: {
      pt: "Para empresas, founders e profissionais autônomos que precisam de uma presença digital autoral — rápida no celular, clara na proposta de valor e estruturada para gerar conversas qualificadas. Alinhamos páginas, identidade visual, formulários e integrações antes de construir, deixando redação, fotografia, domínio, hospedagem e manutenção definidos com clareza na proposta.",
      en: "For companies, founders, and independent professionals who need a sharp product or service website. We align on audience, page structure, visual identity, and contact flow, then ship a fast, responsive site you can review live. Bilingual EN/PT setup, technical SEO, and live chat can be included cleanly in scope alongside transparent hosting and support terms.",
    },
    buyerFit: [
      { pt: "Você depende de redes sociais ou indicações, mas ainda não tem um lugar próprio para apresentar seu trabalho ou sua oferta.", en: "You rely on social media or referrals but lack a dedicated place to showcase your work or offer." },
      { pt: "O site atual está desatualizado, difícil de usar no celular ou não deixa claro como entrar em contato.", en: "Your current site is outdated, hard to use on mobile or unclear about how to get in touch." },
      { pt: "Você precisa apresentar serviços, equipe, localização ou informações institucionais em páginas organizadas.", en: "You need organized pages for services, team, location or company information." },
    ],
    deliverables: [
      { pt: "Mapa de páginas, navegação e conteúdo fornecido pelo cliente", en: "Page map, navigation and client-provided content" },
      { pt: "Interface responsiva alinhada à sua identidade e às necessidades do projeto", en: "Responsive interface aligned with your identity and project needs" },
      { pt: "Páginas e componentes acordados, com estados de formulário quando aplicável", en: "Agreed pages and components, with form states where applicable" },
      { pt: "Configuração técnica e integrações explicitamente incluídas no escopo", en: "Technical setup and integrations explicitly included in scope" },
      { pt: "Revisão de conteúdo recebido, QA e instruções de handoff", en: "Review of supplied content, QA and handoff instructions" },
    ],
    process: [
      { title: { pt: "Entender a oferta", en: "Understand the offer" }, description: { pt: "Alinhamos público, objetivo do site, páginas necessárias e materiais existentes.", en: "We align on audience, website goals, required pages and available materials." } },
      { title: { pt: "Definir o escopo", en: "Define the scope" }, description: { pt: "Registramos conteúdo, design, funcionalidades, exclusões e critérios de aceite.", en: "We document content, design, functionality, exclusions and acceptance criteria." } },
      { title: { pt: "Construir e revisar", en: "Build and review" }, description: { pt: "Você revisa uma versão navegável e os itens acordados antes do handoff ou publicação.", en: "You review a navigable version and the agreed items before handoff or publication." } },
    ],
    faq: [
      { question: { pt: "Vocês também escrevem os textos?", en: "Do you also write the copy?" }, answer: { pt: "Podemos organizar e implementar o conteúdo fornecido. Pesquisa, entrevistas, redação profissional, tradução e produção de fotos precisam ser combinadas separadamente e incluídas expressamente no escopo.", en: "We can organize and implement the content you provide. Research, interviews, professional copywriting, translation and photography need separate agreement and must be expressly included in scope." } },
      { question: { pt: "O site inclui domínio e hospedagem?", en: "Are domain and hosting included?" }, answer: { pt: "Domínio, hospedagem, licenças e serviços de terceiros são contas e condições separadas, salvo se a proposta disser explicitamente o contrário. As opções e responsabilidades ficam claras antes do início.", en: "Domain, hosting, licenses and third-party services have separate accounts and terms unless the proposal explicitly says otherwise. Options and responsibilities are clarified before work starts." } },
      { question: { pt: "O site vai aparecer no topo do Google?", en: "Will the site rank at the top of Google?" }, answer: { pt: "Não há garantia de posição ou tráfego. A entrega pode incluir estrutura técnica acessível e metadados acordados, mas conteúdo, concorrência, indexação e resultados orgânicos dependem de vários fatores fora do controle do desenvolvimento.", en: "No ranking or traffic position can be guaranteed. Delivery can include agreed technical structure and metadata, but content, competition, indexing and organic results depend on factors beyond the development work." } },
    ],
    relatedProjectSlugs: ["nora", "nexpanel", "vultrix-3d", "archscene"],
    relatedProjectReasons: {
      nora: { pt: "Assistente em produção no site, com briefing de projeto, contato autorizado e retorno humano.", en: "A live website assistant with a project brief, consent-based contact capture and human follow-up." },
      nexpanel: { pt: "Presença comercial pública ligada a um produto SaaS operacional.", en: "A public business-facing site connected to an operational SaaS product." },
      "vultrix-3d": { pt: "Produto público com páginas de apresentação e acesso à ferramenta.", en: "A public product presence with presentation pages and a path to its tool." },
      archscene: { pt: "Produto visual com experiência pública para explicar o serviço e iniciar o fluxo.", en: "A visual product with a public experience that explains the service and starts its workflow." },
    },
    whatsappPrompt: {
      pt: "Olá! Quero conversar sobre um site. O que quero apresentar e meu objetivo principal são: ",
      en: "Hi! I would like to discuss a website. What I want to showcase and my main goal are: ",
    },
  },
  {
    id: "landing-pages",
    slugs: { pt: "criacao-de-landing-pages", en: "landing-page-development" },
    label: { pt: "Landing pages", en: "Landing pages" },
    title: {
      pt: "Criação de landing pages para campanhas e ofertas",
      en: "Landing page development for campaigns and offers",
    },
    metaTitle: {
      pt: "Criação de Landing Pages Rápidas para Campanhas | JE4NDEV",
      en: "High-Speed Landing Page Development for Launches | JE4NDEV",
    },
    metaDescription: {
      pt: "Landing pages sob medida em código limpo para campanhas e lançamentos: carregamento rápido no celular, mensagem clara e captura integrada sob escopo.",
      en: "Custom landing pages engineered for fast mobile loads, sharp offer messaging and clean lead capture — built from real product code, scoped upfront.",
    },
    hero: {
      pt: "Uma página focada em uma única oferta, com prova verificável e um próximo passo sem atrito.",
      en: "Give one offer a sharp narrative, real proof, and one frictionless next step — engineered for speed on desktop and mobile.",
    },
    intro: {
      pt: "Para lançar um produto, serviço ou campanha que precisa de uma página dedicada em vez de diluir a atenção em vários links. Estruturamos público, argumento verificável, fluxo de captura e integrações sob medida para a sua oferta — com escopo claro do que entra no desenvolvimento e o que fica a cargo de mídia ou conteúdo.",
      en: "For a product launch, offer, or campaign that needs a dedicated destination instead of splitting attention across generic pages. We structure the audience narrative, verifiable proof, responsive layout, and capture flow around your available assets, keeping development deliverables distinct from media buying or ongoing campaign operations.",
    },
    buyerFit: [
      { pt: "Uma campanha precisa de uma página de destino com uma oferta e ação principais bem definidas.", en: "A campaign needs a destination page with one clearly defined offer and primary action." },
      { pt: "O conteúdo atual está espalhado e dificulta entender benefícios, condições ou próximos passos.", en: "Current content is scattered, making benefits, terms or next steps hard to understand." },
      { pt: "Você quer apresentar um produto, evento ou captação sem refazer todo o site institucional.", en: "You want to present a product, event or lead form without rebuilding the full company website." },
    ],
    deliverables: [
      { pt: "Hierarquia de conteúdo para a oferta e o público definidos", en: "Content hierarchy for the agreed offer and audience" },
      { pt: "Página responsiva com seções e chamada para ação acordadas", en: "Responsive page with agreed sections and call to action" },
      { pt: "Formulário ou link de contato, se especificado no escopo", en: "Form or contact link, if specified in scope" },
      { pt: "Metadados e compartilhamento social básicos quando acordados", en: "Basic metadata and social sharing setup when agreed" },
      { pt: "QA dos links e formulários incluídos e orientações de publicação", en: "QA of included links and forms plus publishing guidance" },
    ],
    process: [
      { title: { pt: "Oferta e público", en: "Offer and audience" }, description: { pt: "Alinhamos quem a página atende, a ação desejada e as evidências disponíveis.", en: "We align on who the page serves, the intended action and available evidence." } },
      { title: { pt: "Mensagem e estrutura", en: "Message and structure" }, description: { pt: "Organizamos conteúdo, objeções, prova e CTA sem prometer resultados não comprovados.", en: "We organize content, objections, evidence and CTA without promising unsubstantiated results." } },
      { title: { pt: "Implementar e conferir", en: "Implement and check" }, description: { pt: "Revisamos a página em telas diferentes e testamos somente as integrações contratadas.", en: "We review the page across screen sizes and test only the integrations included in scope." } },
    ],
    faq: [
      { question: { pt: "A landing page garante mais conversões?", en: "Will the landing page guarantee more conversions?" }, answer: { pt: "Não. Uma página bem estruturada pode tornar a oferta e a ação mais claras, mas conversão depende também de público, proposta, tráfego, preço e contexto. Não prometemos taxa de conversão nem resultado de campanha.", en: "No. A well-structured page can make an offer and action clearer, but conversion also depends on audience, offer, traffic, pricing and context. We do not promise conversion rates or campaign results." } },
      { question: { pt: "Vocês cuidam dos anúncios e da campanha?", en: "Do you manage ads and the campaign?" }, answer: { pt: "O serviço é a página e os itens de implementação acordados. Compra de mídia, gestão de anúncios, estratégia de campanha, analytics e ferramentas de terceiros são serviços separados e só entram se descritos na proposta.", en: "The service covers the page and agreed implementation items. Media buying, ad management, campaign strategy, analytics and third-party tools are separate and included only if listed in the proposal." } },
      { question: { pt: "Preciso entregar os textos e imagens?", en: "Do I need to provide copy and images?" }, answer: { pt: "O escopo define quais materiais você fornece e quais tarefas de conteúdo são contratadas. Redação, pesquisa, identidade visual, fotos, vídeos ou licenças não devem ser presumidos; qualquer produção adicional é combinada antes.", en: "Scope defines which materials you provide and which content tasks are commissioned. Copywriting, research, visual identity, photography, video or licenses should not be assumed; additional production is agreed upfront." } },
    ],
    relatedProjectSlugs: ["urlpivot", "vultrix-3d", "nexpanel"],
    relatedProjectReasons: {
      urlpivot: { pt: "Produto de links e páginas de campanha, relacionado à apresentação de destinos e ações.", en: "A link and campaign-page product related to presenting destinations and actions." },
      "vultrix-3d": { pt: "Produto público com páginas de apresentação e acesso à ferramenta.", en: "A public product presence with presentation pages and a path to its tool." },
      nexpanel: { pt: "Página comercial pública de um produto com chamada para conhecer e iniciar o uso.", en: "A public product page with calls to learn about and start using the product." },
    },
    whatsappPrompt: {
      pt: "Olá! Quero conversar sobre uma landing page. A oferta, público e ação que quero apresentar são: ",
      en: "Hi! I would like to discuss a landing page. The offer, audience and action I want to present are: ",
    },
  },
];

export function getServiceOffer(locale: ServiceLocale, slug: string) {
  return serviceOffers.find((offer) => offer.slugs[locale] === slug);
}
