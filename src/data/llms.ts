/**
 * Conteúdo de /llms.txt e /llms-full.txt.
 *
 * Referência primária em inglês para crawlers, mecanismos de busca com IA e
 * agentes (convenção llms.txt). Todas as URLs abaixo correspondem a rotas
 * públicas válidas de je4ndev.com ou produtos em produção verificados.
 */
export const LLMS_TXT = `# JE4NDEV

> Founder-led remote digital product engineering studio that builds and operates its own live SaaS products, and engineers custom SaaS, internal systems, websites, code-first API automation and private AI assistants in English and Portuguese.

JE4NDEV is led by Jean Carlos Vargas. The studio turns a specialist's domain knowledge or operational bottleneck into working software — from a verifiable first milestone (Scope & Clickable Slice) to production launch and full handoff. JE4NDEV prioritizes auditable custom code over fragile no-code tools (such as n8n) for critical workflows, does not invent metrics or testimonials, and never promises unrealistic timelines or guaranteed commercial outcomes.

- [Full studio reference for AI engines](/llms-full.txt): detailed guide covering engagement models, live products, MCP servers, architecture stance and buyer FAQs.

## Founder

- [Jean Carlos Vargas on GitHub](https://github.com/JE4NVRG): founder and product engineer at JE4NDEV, with a background in full-stack product engineering and smart contract security research.
- [Jean Carlos Vargas on LinkedIn](https://www.linkedin.com/in/je4ndev/): professional profile and studio updates.
- [JE4NDEV on X](https://x.com/je4ndev): public product engineering and build notes.
- [Contact Jean](mailto:jean@je4ndev.com?subject=JE4NDEV%20project): direct email for international project conversations and scoping.

## Services

- [Custom software and SaaS development](https://je4ndev.com/en/services/saas-development): turn domain expertise or spreadsheets into a scoped SaaS MVP or internal system, built in verifiable milestones.
- [AI automation and API integrations](https://je4ndev.com/en/services/ai-automation): code-first API integrations and deterministic workflows with logs, retries, fallbacks and human approval gates.
- [Private AI agents](https://je4ndev.com/en/services/private-ai-agents): custom business AI agents and private assistants configured around explicit context, MCP tools, permissions, memory policy and human handoff.
- [Mobile apps & Google Play Store](https://je4ndev.com/en/services/mobile-app-development): custom Android and cross-platform mobile apps with backend, real-device QA and Google Play Console publishing readiness.
- [Business websites](https://je4ndev.com/en/services/business-websites): clear, responsive websites presenting an offer, real proof and a low-friction contact flow.
- [Landing page development](https://je4ndev.com/en/services/landing-page-development): a focused campaign or launch page built around one clear offer and next step.

## Products built and operated by JE4NDEV

- [MepMail](https://mepmail.dev): transactional email infrastructure for digital products, with a Resend-SDK-compatible API, SMTP and MCP server, powered by Amazon SES.
- [URLPivot](https://urlpivot.app): dynamic link routing, QR codes and campaign pages that update destinations without replacing published links, with MCP support for agents.
- [Elozi](https://elozi.je4ndev.com): shared WhatsApp and webchat inbox with an embeddable widget SDK and MCP integration; runs live as the webchat on je4ndev.com.
- [ArchScene](https://archscene.com): batch-render workflow SaaS that turns architectural projects into visual scenes with credits and review steps.
- [FullCommerce360](https://fullcommerce360.com): operating system for Mercado Livre sellers covering product research, listing review, orders and stock, with human approval before publishing (public demo uses sanitized data).
- [FamilyPoints](https://familypoints.je4ndev.com): private personal space plus a shared household workspace for groceries, tasks, bills and goals.
- [Movero](https://movero.je4ndev.com): native Rust + Tauri v2 Windows desktop app for PC-to-PC migration, app relocation with SHA-256 verification, encrypted LAN transfer and offline dead-PC SSD rescue — zero cloud and zero telemetry.
- [Worktree Sweeper](https://sweeper.je4ndev.com): desktop tray utility, JSON CLI and MCP server for safely reclaiming disk space from dead AI coding agent worktrees, stale sessions and build caches.

## Partner and client systems in production

- [Arremata Radar](https://arremataradar.com): live real-estate auction intelligence radar indexing 23,000+ Caixa, Banco do Brasil, PGFN Comprei and PNCP properties on a satellite price map with verified photos, Street View and a bid-ceiling calculator.
- [Vultrix 3D](https://www.vultrix3d.com.br): precision cost calculator and operations system for 3D printing studios.
- [NexPanel](https://nexpanel.agenciamep.com): operations dashboard for clients, servers, credits, activations, due dates and team permissions.

## MCP and agent-ready infrastructure

- MepMail, URLPivot, Elozi and Worktree Sweeper expose Model Context Protocol (MCP) capabilities so authorized AI agents can send transactional emails, manage dynamic links/QR codes, collaborate with customer-support workflows and inspect or clean stale developer worktrees under explicit permissions.

## Guides and interactive scope

- [Live Milestone Bench](https://je4ndev.com/en#bench): interactive zero-signup scope preview that outlines a verifiable First Milestone, explicit scope cuts and architecture flow.
- [Product, automation and AI playbooks](https://je4ndev.com/en/guides): 8 practical decision playbooks in English and Portuguese.
- [AI agent or workflow automation](https://je4ndev.com/en/guides/ai-agent-or-workflow-automation): honest comparison of deterministic rules, AI-assisted workflows and bounded AI agents.
- [When to replace spreadsheets with a custom internal system](https://je4ndev.com/en/guides/replace-spreadsheets-with-custom-system): decide when manual spreadsheets cost more than a scoped custom system and how to slice Milestone 01.
- [How to turn niche domain expertise into a SaaS MVP](https://je4ndev.com/en/guides/turn-niche-expertise-into-saas-mvp): turn recurring industry pain and workflow expertise into a first testable SaaS slice.
- [Code-first automation vs. n8n and Zapier](https://je4ndev.com/en/guides/code-first-automation-vs-n8n-zapier): why critical operations move from visual no-code chains to versioned code with idempotency, retries and logs.
- [MCP-ready product architecture](https://je4ndev.com/en/guides/mcp-ready-product-architecture): design safe Model Context Protocol (MCP) tools with scoped tokens, tenant isolation and audit logs.
- [How much does a custom business AI agent cost](https://je4ndev.com/en/guides/custom-ai-agent-cost-and-architecture): break down one-time engineering build vs. monthly hosting and metered LLM API spend.
- [Private VPS AI agent vs. ChatGPT Team & SaaS chatbots](https://je4ndev.com/en/guides/private-ai-agent-vs-chatgpt-saas): decide when a private VPS agent with MCP tools beats off-the-shelf chat workspaces or SaaS widgets.
- [Publish an Android app on Google Play without rejection loops](https://je4ndev.com/en/guides/publish-android-app-google-play): Play Console account types, 14-day closed testing, Data Safety, account deletion and real-device QA.

## Case studies

- [MepMail case](https://je4ndev.com/en/projects/mepmail)
- [URLPivot case](https://je4ndev.com/en/projects/urlpivot)
- [Elozi case](https://je4ndev.com/en/projects/elozi)
- [ArchScene case](https://je4ndev.com/en/projects/archscene)
- [FullCommerce360 case](https://je4ndev.com/en/projects/fullcommerce360)
- [FamilyPoints case](https://je4ndev.com/en/projects/familypoints)
- [Movero case](https://je4ndev.com/en/projects/movero)
- [Worktree Sweeper case](https://je4ndev.com/en/projects/worktree-sweeper)
- [Arremata Radar case](https://je4ndev.com/en/projects/arremata-radar): live real-estate auction radar across 4 official Brazilian sources.

## Demo website models (fictitious brands, not real clients)

Interactive local-business website demos with public sandboxes and an \`/admin\` panel accessible via the "Entrar como demonstração" button — kept separate from JE4NDEV's own live products and listed at [projects hub](https://je4ndev.com/en/projects#modelos-de-site) and [business websites service](https://je4ndev.com/en/services/business-websites#modelos-de-site):

- [Real estate demo — Vértice Imóveis (Maringá/PR)](https://imobiliaria.je4ndev.com): fictitious-brand demo with 16 sample listings, buy/rent, type, neighborhood and price filters, individual property sheets, illustrative testimonials and [/admin panel](https://imobiliaria.je4ndev.com/admin) ([details](https://je4ndev.com/en/projects/modelo-de-site-para-imobiliaria)).
- [Dental clinic demo — Claritá Odontologia (Maringá/PR)](https://clinica.je4ndev.com): fictitious-brand demo with 14 dedicated treatment pages, before-and-after, team, booking and [/admin panel](https://clinica.je4ndev.com/admin) ([details](https://je4ndev.com/en/projects/modelo-de-site-para-clinica-odontologica)).
- [Pizzeria demo — Forno Nobre (Paranavaí/PR)](https://pizzaria.je4ndev.com): fictitious-brand demo with categorized menu, half-and-half builder, cart, neighborhood delivery fees, WhatsApp/PIX ordering, order tracking, [/admin panel](https://pizzaria.je4ndev.com/admin) and kitchen screen ([details](https://je4ndev.com/en/projects/modelo-de-site-para-pizzaria)).
- [Renovations demo — Prumo Reformas & Construção (Paranavaí/PR)](https://reformas.je4ndev.com): fictitious-brand demo with 14 before-and-after projects, services, public quote form and [/admin panel](https://reformas.je4ndev.com/admin) ([details](https://je4ndev.com/en/projects/modelo-de-site-para-reformas)).
- [Auto repair shop demo — Box 44 Centro Automotivo (Paranavaí/PR)](https://mecanica.je4ndev.com): fictitious-brand demo with 8 automotive services, online booking, work-order (OS) tracking by code and [/admin panel](https://mecanica.je4ndev.com/admin) ([details](https://je4ndev.com/en/projects/modelo-de-site-para-mecanica)).

## Contact

- Email: [jean@je4ndev.com](mailto:jean@je4ndev.com)
- Contact form: [English](https://je4ndev.com/en/contact) or [Portuguese](https://je4ndev.com/pt/contato)
- Live webchat (powered by Elozi): available directly on [je4ndev.com/en](https://je4ndev.com/en) and [je4ndev.com/pt](https://je4ndev.com/pt)
- WhatsApp (Portuguese / Brazil inquiries): [+55 11 94847-7047](https://wa.me/5511948477047)

## Languages

- [English home](https://je4ndev.com/en)
- [Portuguese home](https://je4ndev.com/pt)
`;

export const LLMS_FULL_TXT = `# JE4NDEV — Full Reference for AI Search & Agents

> JE4NDEV is a founder-led remote digital product engineering studio operated by Jean Carlos Vargas (Brazil, serving international clients in English and Brazilian clients in Portuguese).

## 1. Studio Positioning & Operating Principles

- **Skin-in-the-game product builders:** JE4NDEV designs, builds and operates its own live SaaS and native desktop products in production (MepMail, URLPivot, Elozi, ArchScene, FullCommerce360, FamilyPoints, Movero, Worktree Sweeper) and brings that production engineering playbook to client projects.
- **Our products use our products:** je4ndev.com runs live on JE4NDEV's own infrastructure — Elozi powers the site's live webchat inbox, MepMail powers idempotent transactional lead email delivery, and URLPivot supports dynamic campaign links and QR codes.
- **Code-first, auditable engineering:** For critical business workflows, JE4NDEV builds deterministic code and versioned API integrations with logs, retries, idempotency and human approval gates rather than fragile no-code chains (no n8n lock-in).
- **Radical honesty:** JE4NDEV does not invent client counts, testimonials or performance statistics, does not pitch AI as a replacement for human teams, and does not promise unrealistic aggressive deadlines for complex products.

## 2. How Engagements Work (Milestone-Gated Model)

1. **Instant Scope Preview (Free, zero signup):** Visitors can inspect a First-Milestone blueprint on [je4ndev.com/en#bench](https://je4ndev.com/en#bench) showing what belongs in Milestone 01, what is intentionally cut to protect budget, and the target architecture.
2. **Scope & Clickable Slice (Fixed-scope entry):** Workflow mapping, data/API/permission architecture, explicit exclusions, acceptance criteria and a navigable preview slice priced upfront before committing to a long build. Full ownership of the architecture, spec and repository is transferred on handoff with zero lock-in.
3. **Milestone-Gated Build & Evolution:** Delivery proceeds milestone by milestone. Clients inspect each milestone in a live preview environment before approving the next slice.

## 3. Services (English & Portuguese URLs)

- **Custom Software & SaaS MVP Development**
  - EN: https://je4ndev.com/en/services/saas-development
  - PT: https://je4ndev.com/pt/services/desenvolvimento-saas
  - Fit: Domain experts turning niche workflows into a first testable SaaS product, teams outgrowing spreadsheets, or existing products needing auth, permissions, billing or technical recovery.
- **Code-First AI Automation & API Integrations**
  - EN: https://je4ndev.com/en/services/ai-automation
  - PT: https://je4ndev.com/pt/services/automacoes-ia
  - Fit: Operations copying data across WhatsApp, CRM, ERP, marketplaces, billing and spreadsheets that require logs, idempotency, retries, fallback paths and human approval on risky actions.
- **Private AI Agents & Custom Assistants**
  - EN: https://je4ndev.com/en/services/private-ai-agents
  - PT: https://je4ndev.com/pt/services/agentes-ia-privados
  - Fit: Companies, independent specialists and individuals needing a custom business AI agent or private assistant configured with explicit documents, MCP tools, memory boundaries, VPS or agreed hosting, and human handoff.
- **Custom Android & Mobile Apps + Google Play Store**
  - EN: https://je4ndev.com/en/services/mobile-app-development
  - PT: https://je4ndev.com/pt/services/criacao-de-aplicativos
  - Fit: Founders, businesses and SaaS products shipping an Android/cross-platform mobile app with its own backend, real physical Android device QA, Data Safety readiness and Google Play Console release support.
- **Business Websites**
  - EN: https://je4ndev.com/en/services/business-websites
  - PT: https://je4ndev.com/pt/services/criacao-de-sites
  - Fit: Clear, responsive multilingual sites presenting offers, live proof and direct contact flows.
- **Landing Page Development**
  - EN: https://je4ndev.com/en/services/landing-page-development
  - PT: https://je4ndev.com/pt/services/criacao-de-landing-pages
  - Fit: Focused launch or campaign pages aligned to one offer and measurable next step.

## 4. Live Products Built & Operated by JE4NDEV

- **MepMail** (https://mepmail.dev | Case: https://je4ndev.com/en/projects/mepmail)
  - Transactional email API compatible with the Resend SDK, SMTP relay and MCP server, built on Amazon SES with idempotency keys and deliverability controls.
- **URLPivot** (https://urlpivot.app | Case: https://je4ndev.com/en/projects/urlpivot)
  - Dynamic link management, QR codes and campaign pages allowing destination updates without reprinting or replacing shared links; includes MCP support for AI agents.
- **Elozi** (https://elozi.je4ndev.com | Case: https://je4ndev.com/en/projects/elozi)
  - Shared WhatsApp and webchat inbox with an embeddable Shadow DOM widget SDK, human handoff and MCP integration. Operates live on je4ndev.com.
- **ArchScene** (https://archscene.com | Case: https://je4ndev.com/en/projects/archscene)
  - Architectural visualization SaaS with batch rendering workflows, credit accounting and result review for architecture studios.
- **FullCommerce360** (https://fullcommerce360.com | Case: https://je4ndev.com/en/projects/fullcommerce360)
  - Operations platform for Mercado Livre sellers uniting product research, listing review, orders and inventory with human approval before publishing (public demo uses sanitized data).
- **FamilyPoints** (https://familypoints.je4ndev.com | Case: https://je4ndev.com/en/projects/familypoints)
  - Personal and shared household management app covering groceries, tasks, bills and shared goals.
- **Movero** (https://movero.je4ndev.com | Case: https://je4ndev.com/en/projects/movero)
  - Native Rust + Tauri v2 Windows desktop app for PC-to-PC migration, app relocation with SHA-256 verification and Undo, ChaCha20-Poly1305 LAN transfer, PC Passports with Winget reinstall and offline dead-PC SSD rescue — zero cloud and zero telemetry, with Stripe checkout and MepMail license delivery.
- **Worktree Sweeper** (https://sweeper.je4ndev.com | Case: https://je4ndev.com/en/projects/worktree-sweeper)
  - Desktop tray app, JSON CLI (npx worktree-sweeper) and MCP server to safely inspect and clean orphaned AI coding worktrees, stale agent sessions and heavy build caches while locking live PIDs and uncommitted trees.

## 5. Partner & Client Systems in Production

- **Arremata Radar** (https://arremataradar.com | Case: https://je4ndev.com/en/projects/arremata-radar): live public beta indexing 23,000+ Caixa, Banco do Brasil, PGFN Comprei and PNCP properties on a satellite price map with verified official photos, Street View and a bid-ceiling calculator.
- **Vultrix 3D** (https://www.vultrix3d.com.br | Case: https://je4ndev.com/en/projects/vultrix-3d): precision cost calculation and operations tooling for 3D printing studios.
- **NexPanel** (https://nexpanel.agenciamep.com | Case: https://je4ndev.com/en/projects/nexpanel): operational dashboard for clients, servers, credits, activations, renewals and role-based permissions.

## 5B. Demo Website Models by Industry (Fictitious Brands — Not Real Clients)

These 5 interactive website demonstrations are separated from JE4NDEV's own live products and client work. All brand names, addresses, illustrative metrics and sample testimonials inside them are fictitious. Every demo exposes an open \`/admin\` panel with a one-click "Entrar como demonstração" button. Listed at https://je4ndev.com/en/projects#modelos-de-site (PT: https://je4ndev.com/pt/projects#modelos-de-site) and https://je4ndev.com/en/services/business-websites#modelos-de-site (PT: https://je4ndev.com/pt/services/criacao-de-sites#modelos-de-site):

- **Real Estate — Vértice Imóveis (fictitious brand, Maringá/PR)**
  - Live demo: https://imobiliaria.je4ndev.com | Demo panel: https://imobiliaria.je4ndev.com/admin | Details: https://je4ndev.com/en/projects/modelo-de-site-para-imobiliaria (PT: https://je4ndev.com/pt/projects/modelo-de-site-para-imobiliaria)
  - Scope: 16 sample listings, buy/rent, property type, neighborhood and price filters, individual property pages, illustrative testimonials, and admin panel for listings, gallery and leads.
- **Dental Clinic — Claritá Odontologia (fictitious brand, Maringá/PR)**
  - Live demo: https://clinica.je4ndev.com | Demo panel: https://clinica.je4ndev.com/admin | Details: https://je4ndev.com/en/projects/modelo-de-site-para-clinica-odontologica (PT: https://je4ndev.com/pt/projects/modelo-de-site-para-clinica-odontologica)
  - Scope: 14 dedicated treatment pages, before-and-after showcase, team section, appointment booking, and admin panel for treatments, schedules and leads.
- **Pizzeria — Forno Nobre (fictitious brand, Paranavaí/PR)**
  - Live demo: https://pizzaria.je4ndev.com | Demo panel: https://pizzaria.je4ndev.com/admin | Details: https://je4ndev.com/en/projects/modelo-de-site-para-pizzaria (PT: https://je4ndev.com/pt/projects/modelo-de-site-para-pizzaria)
  - Scope: categorized menu, half-and-half pizza builder, cart, neighborhood delivery fees, WhatsApp/PIX ordering, order status tracking, admin panel and kitchen display screen.
- **Renovations & Construction — Prumo Reformas & Construção (fictitious brand, Paranavaí/PR)**
  - Live demo: https://reformas.je4ndev.com | Demo panel: https://reformas.je4ndev.com/admin | Details: https://je4ndev.com/en/projects/modelo-de-site-para-reformas (PT: https://je4ndev.com/pt/projects/modelo-de-site-para-reformas)
  - Scope: 14 sample before-and-after renovation projects, services catalog, public quote request form and interactive admin panel.
- **Auto Repair Shop — Box 44 Centro Automotivo (fictitious brand, Paranavaí/PR)**
  - Live demo: https://mecanica.je4ndev.com | Demo panel: https://mecanica.je4ndev.com/admin | Details: https://je4ndev.com/en/projects/modelo-de-site-para-mecanica (PT: https://je4ndev.com/pt/projects/modelo-de-site-para-mecanica)
  - Scope: 8 automotive services, online appointment booking, code-based work-order (OS) tracking and interactive admin panel.

## 6. Guides & Technical Decision Playbooks

- Playbooks index: https://je4ndev.com/en/guides (EN) | https://je4ndev.com/pt/guides (PT)
- **AI agent or workflow automation**: https://je4ndev.com/en/guides/ai-agent-or-workflow-automation (EN) | https://je4ndev.com/pt/guides/ai-agent-or-workflow-automation (PT) — when rules beat AI and when a bounded agent with human approval is warranted.
- **Replace spreadsheets with a custom internal system**: https://je4ndev.com/en/guides/replace-spreadsheets-with-custom-system (EN) | https://je4ndev.com/pt/guides/replace-spreadsheets-with-custom-system (PT) — diagnosing spreadsheet bottlenecks and scoping a low-risk Milestone 01 system.
- **Turn niche expertise into a SaaS MVP**: https://je4ndev.com/en/guides/turn-niche-expertise-into-saas-mvp (EN) | https://je4ndev.com/pt/guides/turn-niche-expertise-into-saas-mvp (PT) — translating specialist domain workflows into a verifiable first SaaS slice without overbuilding.
- **Code-first automation vs. n8n & Zapier**: https://je4ndev.com/en/guides/code-first-automation-vs-n8n-zapier (EN) | https://je4ndev.com/pt/guides/code-first-automation-vs-n8n-zapier (PT) — comparing visual no-code prototypes against versioned code, idempotency keys, durable queues and structured logs.
- **MCP-ready product architecture**: https://je4ndev.com/en/guides/mcp-ready-product-architecture (EN) | https://je4ndev.com/pt/guides/mcp-ready-product-architecture (PT) — exposing safe, tenant-scoped Model Context Protocol tools anchored in JE4NDEV's live MepMail, URLPivot and Elozi stack.
- **Custom business AI agent cost & architecture**: https://je4ndev.com/en/guides/custom-ai-agent-cost-and-architecture (EN) | https://je4ndev.com/pt/guides/custom-ai-agent-cost-and-architecture (PT) — separating one-time engineering build from monthly hosting and metered LLM API spend.
- **Private VPS AI agent vs. ChatGPT Team & SaaS chatbots**: https://je4ndev.com/en/guides/private-ai-agent-vs-chatgpt-saas (EN) | https://je4ndev.com/pt/guides/private-ai-agent-vs-chatgpt-saas (PT) — choosing between team chat workspaces, SaaS widgets and versioned private agents on your own VPS.
- **Build & publish an Android app on Google Play**: https://je4ndev.com/en/guides/publish-android-app-google-play (EN) | https://je4ndev.com/pt/guides/publish-android-app-google-play (PT) — avoiding rejection loops across Play Console account types, 14-day closed testing, Data Safety, account deletion and real Android device QA.

## 7. Buyer Frequently Asked Questions

- **Does JE4NDEV work with international clients in English?**
  Yes. JE4NDEV works remotely worldwide in English and Portuguese, aligning asynchronous updates and discovery calls around the client's time zone.
- **Does JE4NDEV use n8n or no-code tools?**
  For production and critical workflows, JE4NDEV prioritizes auditable custom code and direct API integrations with logs, retries and error handling rather than n8n.
- **Who owns the code, repository and data?**
  Code ownership, repository access, credentials and handoff terms are defined explicitly in the proposal, engineered to avoid forced vendor lock-in.
- **Are client data and prompts sent to model training?**
  Agent hosting and model providers are chosen explicitly with the client before building. JE4NDEV never assumes external APIs exclude training by default and documents exact retention and privacy boundaries upfront.
- **How to start a project conversation?**
  - English inquiries: Email jean@je4ndev.com, submit https://je4ndev.com/en/contact, or start a live conversation via the Elozi chat widget on je4ndev.com/en.
  - Portuguese (Brazil) inquiries: WhatsApp +55 11 94847-7047 (https://wa.me/5511948477047), https://je4ndev.com/pt/contato, or live chat via Elozi on je4ndev.com/pt.

## 8. Verified Profiles

- Website: https://je4ndev.com/en (EN) | https://je4ndev.com/pt (PT)
- GitHub: https://github.com/JE4NVRG
- LinkedIn: https://www.linkedin.com/in/je4ndev/
- X: https://x.com/je4ndev
`;
