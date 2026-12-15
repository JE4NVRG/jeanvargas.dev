import type { Project } from "@/types/project";

/** Movero is a live native Windows desktop utility built and operated by JE4NDEV. */
export const moveroProject: Project = {
  slug: "movero",
  title: "Movero",
  description: {
    pt: "App desktop nativo em Rust e Tauri v2 para migrar programas, pastas, drivers e ambiente de trabalho entre discos ou PCs Windows — zero nuvem, com SHA-256 e Desfazer.",
    en: "Native Rust and Tauri v2 Windows desktop app for moving installed programs, folders, drivers and setups between drives or PCs — zero cloud, SHA-256 verified and reversible.",
  },
  shortDescription: {
    pt: "Migração nativa de PC e relocação de apps no Windows com análise pré-voo de risco, rede local criptografada e resgate offline de SSD.",
    en: "Native Windows PC migration and app relocation with pre-flight risk analysis, encrypted LAN transfer and offline dead-PC SSD rescue.",
  },
  longDescription: {
    pt: "O Movero é um produto desktop próprio desenvolvido pela JE4NDEV em Rust e Tauri v2 para resolver trocas de PC e discos cheios no Windows sem enviar um único byte para a nuvem. Ele reloca programas instalados entre discos com verificação SHA-256, reescrita de atalhos/configs e Desfazer; transfere ambientes pela rede local com criptografia ChaCha20-Poly1305; gera Passaportes com reinstalação via Winget; oferece packs prontos para Dev, Creator e Gamer; e lê discos de PCs que não ligam offline via nt-hive. O ecossistema inclui site público bilíngue, checkout Stripe, API de licenças Ed25519 em Cloudflare Workers + D1 e entrega automática de licenças via MepMail.",
    en: "Movero is a native desktop product built by JE4NDEV in Rust and Tauri v2 to handle Windows PC migrations and full drives without uploading a single byte to the cloud. It relocates installed programs between drives with SHA-256 verification, config/shortcut rewrites and Undo; transfers setups over LAN with ChaCha20-Poly1305 encryption; exports PC Passports for Winget reinstall; ships Dev, Creator and Gamer packs; and rescues dead-PC drives offline via nt-hive. The product stack includes a bilingual site, Stripe checkout, a Cloudflare Workers + D1 Ed25519 license API and automated license delivery through MepMail.",
  },
  status: "live",
  role: "own-product",
  audience: ["windows-users", "developers", "pc-technicians", "gamers"],
  proofLevel: "public-live",
  visualKind: "product-screenshot",
  scope: {
    pt: "Produto próprio · App nativo Windows (Rust/Tauri), licensing API e checkout.",
    en: "Own product · Native Windows app (Rust/Tauri), licensing API and checkout.",
  },
  dateRange: { pt: "2026 - Presente", en: "2026 - Present" },
  category: "Desktop Utility",
  tags: ["desktop", "rust", "windows", "migration", "privacy", "saas"],
  technologies: ["Rust", "Tauri v2", "TypeScript", "Cloudflare Workers", "D1", "Stripe"],
  problem: {
    pt: "Trocar de PC Windows ou liberar espaço no disco C: costuma exigir horas de reinstalação manual ou ferramentas pesadas que quebram programas e escondem o risco antes de mover.",
    en: "Switching Windows PCs or freeing space on drive C: usually forces hours of manual reinstallation or opaque tools that break apps without explaining risk upfront.",
  },
  solution: {
    pt: "Um motor nativo em Rust que simula antes de gravar, mede risco por programa, verifica cada cópia por SHA-256, mantém histórico com Desfazer e opera 100% local, sem nuvem nem telemetria.",
    en: "A native Rust engine that dry-runs before writing, scores risk per program, verifies every copy with SHA-256, keeps an Undo history and runs 100% locally with zero cloud or telemetry.",
  },
  deliveryRecord: {
    responsibility: {
      pt: "Engenharia ponta a ponta pela JE4NDEV: motor Rust, interface Tauri v2 bilíngue, site público, API de licenças Ed25519, integração Stripe + MepMail e empacotamento Windows.",
      en: "End-to-end engineering by JE4NDEV: Rust core engine, bilingual Tauri v2 UI, public website, Ed25519 licensing API, Stripe + MepMail integration and Windows packaging.",
    },
    architecture: {
      pt: "Workspace Rust + Tauri v2 com relocação verificada por SHA-256, transferência LAN ChaCha20-Poly1305, leitura offline nt-hive, Cloudflare Worker + D1/R2 e entrega de licenças via MepMail.",
      en: "Rust + Tauri v2 workspace with SHA-256 verified relocation, ChaCha20-Poly1305 LAN transfer, offline nt-hive reading, Cloudflare Worker + D1/R2 and MepMail license delivery.",
    },
    currentState: {
      pt: "Produto publicado em movero.je4ndev.com com instalador Windows, checkout Stripe ao vivo, licenciamento Ed25519 e empacotamento submetido para distribuição via Winget e Microsoft Store.",
      en: "Live product at movero.je4ndev.com with Windows installer, live Stripe checkout, Ed25519 licensing and packages submitted for Winget and Microsoft Store distribution.",
    },
    limitations: {
      pt: "Snapshots VSS e reescritas de registro exigem elevação de Administrador no Windows, sinalizada na interface. Este case documenta a arquitetura real sem alegar volume comercial ou faturamento.",
      en: "VSS snapshots and registry-level rewrites require Windows Administrator elevation, flagged in the UI. This case documents the shipped architecture without claiming sales volume or revenue.",
    },
  },
  metrics: [
    { value: "0 bytes", label: { pt: "Enviados para nuvem ou telemetria", en: "Sent to cloud or telemetry" }, color: "green", verified: true },
    { value: "SHA-256", label: { pt: "Verificação + Desfazer", en: "Verification + Undo" }, color: "cyan", verified: true },
    { value: "Rust + Tauri", label: { pt: "Motor desktop nativo Windows", en: "Native Windows desktop engine" }, color: "purple", verified: true },
    { value: "Offline", label: { pt: "Resgate de SSD sem boot", en: "Dead-PC SSD rescue" }, color: "pink", verified: true },
  ],
  links: {
    live: "https://movero.je4ndev.com",
  },
  primaryCta: "live",
  image: "/projects/captures/movero-home-latest.png",
  gallery: [
    {
      src: "/projects/captures/movero-apps-risk.png",
      title: { pt: "Análise pré-voo de risco", en: "Pre-flight risk analysis" },
      description: {
        pt: "Classifica programas antes de mover, sinalizando drivers, serviços e exigência de Administrador.",
        en: "Classifies installed programs before moving, flagging drivers, services and Administrator elevation.",
      },
    },
    {
      src: "/projects/captures/movero-rescue-ssd.png",
      title: { pt: "Resgate de PC morto", en: "Dead-PC SSD rescue" },
      description: {
        pt: "Lê discos antigos ligados via USB/SATA offline em Rust puro (nt-hive) e resgata pastas com SHA-256.",
        en: "Reads old USB/SATA drives offline in pure Rust (nt-hive) and recovers folders with SHA-256 verification.",
      },
    },
  ],
  assetReview: {
    status: "approved",
    sourceUrl: "https://movero.je4ndev.com",
    reviewedAt: "2026-12-15",
    note: {
      pt: "Capturas reais da interface desktop do Movero v0.6 usadas na listagem da Microsoft Store, sem dados privados de terceiros.",
      en: "Real Movero v0.6 desktop UI captures prepared for the Microsoft Store listing, containing no third-party private data.",
    },
  },
  gradient: "from-emerald-600/20 via-teal-600/10 to-cyan-500/20",
  featured: false,
  casePriority: 6,
};
