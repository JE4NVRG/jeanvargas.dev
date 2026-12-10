"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  ExternalLink,
  FileCode2,
  Link2,
  Mail,
  MessageCircle,
  Minus,
} from "lucide-react";
import { BotVerification } from "@/components/concierge/bot-verification";
import { isValidLeadContact } from "@/components/concierge/lead-contract";
import { btnPrimary, btnSecondary } from "@/components/ui/button-classes";
import { COMPANY } from "@/data/company";
import {
  BLUEPRINT_SITE_ORIGIN,
  buildBlueprintBrief,
  buildBlueprintMarkdown,
  buildMilestoneBlueprint,
  decodeBlueprintQuery,
  getArchetypeOptions,
  getConstraintOptions,
  HERO_ARCHETYPE_EVENT,
  isBlueprintArchetype,
  type BlueprintArchetypeId,
  type BlueprintConstraintId,
  type BlueprintLocale,
  type MilestoneBlueprint,
} from "@/data/milestone-blueprint";
import { useTranslation } from "@/i18n";
import { ELOZI_OPEN_CHAT_EVENT } from "@/lib/communication/elozi-widget";
import styles from "./milestone-bench.module.css";

async function copyText(text: string): Promise<boolean> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      return false;
    }
  }
  return false;
}

export function BlueprintArchitectureSvg({
  blueprint,
}: {
  blueprint: MilestoneBlueprint;
}) {
  const nodeMap = new Map(blueprint.diagram.nodes.map((node) => [node.id, node]));
  const pt = blueprint.locale === "pt";

  return (
    <div className={styles.diagramWrap}>
      <svg
        viewBox="0 0 680 324"
        role="img"
        aria-label={
          pt
            ? `Diagrama de arquitetura do Marco 01 para ${blueprint.archetypeLabel}`
            : `Milestone 01 architecture diagram for ${blueprint.archetypeLabel}`
        }
        className={styles.diagramSvg}
      >
        {/* Subtle blueprint grid lines */}
        <g stroke="rgba(255,255,255,0.04)" strokeWidth="1">
          <line x1="226" y1="12" x2="226" y2="312" />
          <line x1="454" y1="12" x2="454" y2="312" />
          <line x1="16" y1="162" x2="664" y2="162" />
        </g>

        {/* Edges */}
        {blueprint.diagram.edges.map((edge) => {
          const from = nodeMap.get(edge.from);
          const to = nodeMap.get(edge.to);
          if (!from || !to) return null;

          const sameRow = from.y === to.y;
          const x1 = sameRow ? from.x + from.width : from.x + from.width / 2;
          const y1 = sameRow ? from.y + from.height / 2 : from.y + from.height;
          const x2 = sameRow ? to.x : to.x + to.width / 2;
          const y2 = sameRow ? to.y + to.height / 2 : to.y;
          const midX = (x1 + x2) / 2;
          const midY = (y1 + y2) / 2;

          const stroke = !edge.active
            ? "rgba(255,255,255,0.16)"
            : edge.label === "GATE"
              ? "#10B981"
              : edge.label === "RLS" || edge.label === "MCP / API"
                ? "#E1CDA8"
                : "#5EEAD4";

          return (
            <g key={`${edge.from}-${edge.to}`}>
              <line
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={stroke}
                strokeWidth="1.25"
                strokeDasharray={edge.dashed ? "4 4" : undefined}
              />
              <circle cx={x2} cy={y2} r="3" fill={stroke} />
              {edge.label ? (
                <g transform={`translate(${midX}, ${midY})`}>
                  <rect
                    x="-28"
                    y="-10"
                    width="56"
                    height="18"
                    rx="9"
                    fill="#050608"
                    stroke={stroke}
                    strokeWidth="0.75"
                  />
                  <text
                    x="0"
                    y="2.5"
                    textAnchor="middle"
                    fill={edge.active ? "#F4F4F5" : "#71717A"}
                    fontSize="8.5"
                    fontFamily="var(--font-geist-mono), monospace"
                    letterSpacing="0.08em"
                  >
                    {edge.label}
                  </text>
                </g>
              ) : null}
            </g>
          );
        })}

        {/* Nodes */}
        {blueprint.diagram.nodes.map((node) => {
          const stroke = !node.active
            ? "rgba(255,255,255,0.12)"
            : node.tone === "accent"
              ? "#5EEAD4"
              : node.tone === "constraint"
                ? "#E1CDA8"
                : node.tone === "gate"
                  ? "#10B981"
                  : "rgba(255,255,255,0.28)";
          const fill = !node.active
            ? "rgba(255,255,255,0.015)"
            : node.tone === "accent"
              ? "rgba(94,234,212,0.08)"
              : node.tone === "constraint"
                ? "rgba(225,205,168,0.08)"
                : node.tone === "gate"
                  ? "rgba(16,185,129,0.1)"
                  : "rgba(255,255,255,0.035)";
          const badgeColor = !node.active
            ? "#52525B"
            : node.tone === "gate"
              ? "#10B981"
              : node.tone === "constraint"
                ? "#E1CDA8"
                : "#5EEAD4";

          return (
            <g key={node.id} opacity={node.active ? 1 : 0.45}>
              <rect
                x={node.x}
                y={node.y}
                width={node.width}
                height={node.height}
                rx="10"
                fill={fill}
                stroke={stroke}
                strokeWidth="1"
              />
              <circle cx={node.x + 14} cy={node.y + 18} r="3" fill={badgeColor} />
              <text
                x={node.x + 24}
                y={node.y + 21}
                fill={node.active ? "#A1A1AA" : "#71717A"}
                fontSize="8.5"
                fontFamily="var(--font-geist-mono), monospace"
                letterSpacing="0.1em"
              >
                {node.active ? (pt ? "ATIVO" : "ACTIVE") : pt ? "OPCIONAL" : "OPTIONAL"}
              </text>
              <text
                x={node.x + 14}
                y={node.y + 44}
                fill="#FFFFFF"
                fontSize="12.5"
                fontWeight="600"
                fontFamily="var(--font-geist-sans), sans-serif"
              >
                {node.title}
              </text>
              <text
                x={node.x + 14}
                y={node.y + 62}
                fill="#A1A1AA"
                fontSize="10.5"
                fontFamily="var(--font-geist-sans), sans-serif"
              >
                {node.subtitle}
              </text>
            </g>
          );
        })}
      </svg>

      <div className={styles.diagramLegend}>
        <span className={styles.legendItem}>
          <span className={styles.legendDotCore} aria-hidden="true" />
          {pt ? "Núcleo determinístico em código" : "Deterministic code core"}
        </span>
        <span className={styles.legendItem}>
          <span className={styles.legendDotConstraint} aria-hidden="true" />
          {pt ? "Restrições ativas (RLS / MCP)" : "Active constraints (RLS / MCP)"}
        </span>
        <span className={styles.legendItem}>
          <span className={styles.legendDotGate} aria-hidden="true" />
          {pt ? "Operação / Gate humano" : "Ops / Human gate"}
        </span>
      </div>
    </div>
  );
}

type VisitorSnapshot = { csrfToken: string; protection?: { siteKey: string } };

type BlueprintDeliveryReceipt = {
  ok: true;
  provider: "mepmail";
  idempotencyKey: string;
  messageId: string;
  latencyMs: number;
  shareUrl: string;
  shortened: boolean;
};

function parseDeliveryReceipt(payload: unknown): BlueprintDeliveryReceipt | null {
  if (!payload || typeof payload !== "object") return null;
  const candidate = payload as Record<string, unknown>;
  if (
    candidate.ok !== true ||
    candidate.provider !== "mepmail" ||
    typeof candidate.idempotencyKey !== "string" ||
    typeof candidate.messageId !== "string" ||
    typeof candidate.latencyMs !== "number" ||
    typeof candidate.shareUrl !== "string" ||
    typeof candidate.shortened !== "boolean"
  ) {
    return null;
  }
  return {
    ok: true,
    provider: "mepmail",
    idempotencyKey: candidate.idempotencyKey,
    messageId: candidate.messageId,
    latencyMs: candidate.latencyMs,
    shareUrl: candidate.shareUrl,
    shortened: candidate.shortened,
  };
}

function sendBlueprintDeliveredAnalytics(locale: BlueprintLocale, archetype: BlueprintArchetypeId) {
  if (typeof window === "undefined") return;
  try {
    if (window.sessionStorage.getItem("portfolio-analytics-excluded") === "1") return;
  } catch {
    // Storage may be disabled; proceed with non-blocking beacon.
  }
  const body = JSON.stringify({
    event: "blueprint-delivered",
    path: window.location.pathname || `/${locale}`,
    locale,
    cta: `bench-mepmail-${archetype}`,
    offer: "scope-clickable-slice",
  });
  if (navigator.sendBeacon) {
    const queued = navigator.sendBeacon("/api/analytics", new Blob([body], { type: "application/json" }));
    if (queued) return;
  }
  void fetch("/api/analytics", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body,
    keepalive: true,
  }).catch(() => undefined);
}

export function BlueprintShareActions({
  blueprint,
  locale,
  compact = false,
}: {
  blueprint: MilestoneBlueprint;
  locale: BlueprintLocale;
  compact?: boolean;
}) {
  const [statusMessage, setStatusMessage] = useState("");
  const [mailOpen, setMailOpen] = useState(false);
  const [snapshot, setSnapshot] = useState<VisitorSnapshot | null>(null);
  const [bootstrapping, setBootstrapping] = useState(false);
  const [bootstrapFailed, setBootstrapFailed] = useState(false);
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [token, setToken] = useState("");
  const [attempt, setAttempt] = useState(0);
  const [busy, setBusy] = useState(false);
  const [mailError, setMailError] = useState<{ text: string; showFallback?: boolean } | null>(null);
  const [receiptState, setReceiptState] = useState<{ path: string; data: BlueprintDeliveryReceipt } | null>(null);
  const inFlight = useRef(false);
  const mailPanelId = useId();
  const pt = locale === "pt";

  const shareUrl = `${BLUEPRINT_SITE_ORIGIN}${blueprint.canonicalPath}`;
  const brief = buildBlueprintBrief(blueprint, BLUEPRINT_SITE_ORIGIN);
  const contactHref = `${pt ? "/pt/contato" : "/en/contact"}?summary=${encodeURIComponent(brief)}`;
  const whatsappHref = `${COMPANY.whatsappUrl}?text=${encodeURIComponent(brief)}`;
  const activeReceipt = receiptState?.path === blueprint.canonicalPath ? receiptState.data : null;

  async function ensureBootstrap(force = false) {
    if ((!force && snapshot) || bootstrapping) return;
    setBootstrapping(true);
    setBootstrapFailed(false);
    try {
      const response = await fetch("/api/concierge/visitor", {
        method: "POST",
        headers: { "content-type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({ action: "bootstrap" }),
      });
      if (!response.ok) throw new Error("bootstrap");
      const data = (await response.json()) as VisitorSnapshot;
      setSnapshot(data);
    } catch {
      setBootstrapFailed(true);
    } finally {
      setBootstrapping(false);
    }
  }

  function handleToggleMailPanel() {
    const next = !mailOpen;
    setMailOpen(next);
    setMailError(null);
    if (next) {
      void ensureBootstrap();
    }
  }

  async function handleDeliverBlueprint(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;

    const trimmedEmail = email.trim();
    if (!isValidLeadContact("email", trimmedEmail)) {
      setMailError({
        text: pt ? "Informe um e-mail válido para receber o blueprint." : "Enter a valid email to receive the blueprint.",
      });
      return;
    }
    if (!consent) {
      setMailError({
        text: pt
          ? "Confirme o envio único do blueprint para continuar."
          : "Confirm single-use blueprint delivery to continue.",
      });
      return;
    }
    if (!snapshot) {
      setMailError({
        text: pt
          ? "Inicializando verificação de segurança. Aguarde um instante e tente novamente."
          : "Initializing security session. Wait a moment and try again.",
      });
      void ensureBootstrap(true);
      return;
    }
    if (snapshot.protection && !token) {
      setMailError({
        text: pt
          ? "A verificação de segurança ainda está carregando. Aguarde um instante e tente de novo."
          : "Security verification is still completing. Wait a moment and try again.",
      });
      setAttempt((value) => value + 1);
      return;
    }

    inFlight.current = true;
    setBusy(true);
    setMailError(null);

    try {
      const response = await fetch("/api/blueprint/deliver", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          ...(snapshot?.csrfToken ? { "x-nora-csrf": snapshot.csrfToken } : {}),
          ...(token ? { "x-nora-turnstile": token } : {}),
        },
        credentials: "same-origin",
        body: JSON.stringify({
          locale,
          email: trimmedEmail,
          archetype: blueprint.archetype,
          constraints: blueprint.constraints,
          consent: true,
        }),
        signal: AbortSignal.timeout(15_000),
      });
      const payload: unknown = await response.json().catch(() => null);

      if (!response.ok) {
        if (response.status === 401) {
          setSnapshot(null);
          setMailError({
            text: pt
              ? "Sua sessão expirou. Aguarde um instante e clique em enviar novamente."
              : "Your session expired. Wait a moment and send again.",
            showFallback: true,
          });
          void ensureBootstrap(true);
        } else if (response.status === 403) {
          setToken("");
          setAttempt((value) => value + 1);
          setMailError({
            text: pt
              ? "Não foi possível validar a verificação de segurança. Tente novamente em instantes."
              : "Security verification could not be validated. Please try again in a moment.",
          });
        } else if (response.status === 429) {
          setMailError({
            text: pt
              ? "Limite diário de envios atingido para este IP ou e-mail. Você pode seguir direto pelo formulário."
              : "Daily delivery limit reached for this IP or email. You can continue via the contact form.",
            showFallback: true,
          });
        } else {
          setMailError({
            text: pt
              ? "O envio direto via MepMail está indisponível agora. Leve o blueprint pelo formulário abaixo."
              : "Direct MepMail delivery is temporarily unavailable. Continue with the prefilled contact form.",
            showFallback: true,
          });
        }
        return;
      }

      const parsed = parseDeliveryReceipt(payload);
      if (!parsed) throw new Error("receipt");
      setReceiptState({ path: blueprint.canonicalPath, data: parsed });
      setStatusMessage(
        pt
          ? `200 OK · MepMail enviado (${parsed.latencyMs}ms)`
          : `200 OK · MepMail dispatched (${parsed.latencyMs}ms)`,
      );
      sendBlueprintDeliveredAnalytics(locale, blueprint.archetype);
    } catch {
      setMailError({
        text: pt
          ? "Falha de conexão ao disparar via MepMail. Continue com o blueprint pelo formulário."
          : "Connection failed while dispatching via MepMail. Continue with the prefilled contact form.",
        showFallback: true,
      });
    } finally {
      inFlight.current = false;
      setBusy(false);
    }
  }

  async function handleCopyLink() {
    const ok = await copyText(shareUrl);
    setStatusMessage(
      ok
        ? pt
          ? "Link compartilhável copiado."
          : "Shareable blueprint link copied."
        : shareUrl,
    );
  }

  async function handleCopyMarkdown() {
    const ok = await copyText(buildBlueprintMarkdown(blueprint, BLUEPRINT_SITE_ORIGIN));
    setStatusMessage(
      ok
        ? pt
          ? "Especificação em Markdown copiada."
          : "Markdown spec copied to clipboard."
        : pt
          ? "Copie a URL canônica abaixo."
          : "Use the canonical URL below.",
    );
  }

  async function handleOpenElozi() {
    const ok = await copyText(brief);
    setStatusMessage(
      ok
        ? pt
          ? "Copiado — cole no chat da Elozi."
          : "Copied — paste in chat."
        : pt
          ? "Chat da Elozi aberto."
          : "Elozi chat opened.",
    );
    window.dispatchEvent(new Event(ELOZI_OPEN_CHAT_EVENT));
  }

  return (
    <div className={styles.actionsBar}>
      <div className={styles.primaryRow}>
        {pt ? (
          <>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              data-analytics-event="blueprint-shared"
              data-cta="bench-whatsapp-pt"
              data-offer="scope-clickable-slice"
              className={btnPrimary}
            >
              Levar pro WhatsApp com o Jean
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <Link
              href={contactHref}
              data-analytics-event="blueprint-shared"
              data-cta="bench-contact-pt"
              data-offer="scope-clickable-slice"
              className={btnSecondary}
            >
              Abrir formulário pré-preenchido
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </>
        ) : (
          <Link
            href={contactHref}
            data-analytics-event="blueprint-shared"
            data-cta="bench-contact-en"
            data-offer="scope-clickable-slice"
            className={btnPrimary}
          >
            Turn this into Milestone 1
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        )}
      </div>

      <div className={styles.utilityRow}>
        <button
          type="button"
          aria-expanded={mailOpen}
          aria-controls={mailPanelId}
          onClick={handleToggleMailPanel}
          className={`${styles.utilityButton} ${styles.utilityButtonAccent}`}
        >
          <Mail size={14} aria-hidden="true" />
          {pt ? "Receber blueprint via MepMail" : "Send blueprint via MepMail"}
        </button>

        <button
          type="button"
          onClick={() => void handleCopyLink()}
          data-analytics-event="blueprint-shared"
          data-cta="bench-copy-link"
          className={styles.utilityButton}
        >
          <Link2 size={14} aria-hidden="true" />
          {pt ? "Copiar link do blueprint" : "Copy shareable link"}
        </button>

        <button
          type="button"
          onClick={() => void handleCopyMarkdown()}
          data-analytics-event="blueprint-shared"
          data-cta="bench-copy-markdown"
          className={styles.utilityButton}
        >
          <Copy size={14} aria-hidden="true" />
          {pt ? "Copiar spec Markdown" : "Copy Markdown spec"}
        </button>

        <button
          type="button"
          onClick={() => void handleOpenElozi()}
          data-analytics-event="blueprint-shared"
          data-cta="bench-open-elozi"
          className={styles.utilityButton}
        >
          <MessageCircle size={14} aria-hidden="true" />
          {pt ? "Discutir ao vivo na Elozi" : "Discuss live in Elozi"}
        </button>

        {!compact ? (
          <Link
            href={blueprint.canonicalPath}
            data-analytics-event="blueprint-shared"
            data-cta="bench-open-canonical"
            className={styles.utilityButton}
          >
            <FileCode2 size={14} aria-hidden="true" />
            {pt ? "Abrir página do blueprint" : "Open standalone view"}
          </Link>
        ) : null}
      </div>

      {mailOpen ? (
        <div id={mailPanelId} className={styles.mailPanel}>
          <div className={styles.mailHeader}>
            <span className={styles.mailHeaderLead}>
              <span className={styles.eyebrowDot} aria-hidden="true" />
              {pt ? "Entrega real via MepMail · API própria" : "Live MepMail delivery · Own API"}
            </span>
            <span>{pt ? "Sem newsletter" : "No newsletter"}</span>
          </div>

          {activeReceipt ? (
            <div className={styles.mailReceipt} role="status" aria-live="polite">
              <p className={styles.mailReceiptLine}>
                <span className={styles.eyebrowDot} aria-hidden="true" />
                <span>
                  200 OK · MepMail dispatched · key {activeReceipt.idempotencyKey} · {activeReceipt.latencyMs}ms
                </span>
              </p>
              <div className={styles.mailReceiptMeta}>
                <span>msg {activeReceipt.messageId}</span>
                <a
                  href={activeReceipt.shareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.mailReceiptLink}
                >
                  {activeReceipt.shortened
                    ? pt
                      ? "Abrir link curto (URLPivot)"
                      : "Open short link (URLPivot)"
                    : pt
                      ? "Abrir link compartilhável"
                      : "Open shareable link"}
                  <ExternalLink size={12} aria-hidden="true" />
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={(event) => void handleDeliverBlueprint(event)} noValidate className={styles.mailForm}>
              <div className={styles.mailInputRow}>
                <input
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  maxLength={254}
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  aria-label={pt ? "Seu e-mail para receber o blueprint" : "Your email to receive this blueprint"}
                  placeholder={pt ? "voce@empresa.com" : "you@company.com"}
                  className={styles.mailInput}
                />
                <button
                  type="submit"
                  disabled={busy || bootstrapping || bootstrapFailed || !snapshot}
                  className={styles.mailSubmit}
                >
                  {busy
                    ? pt
                      ? "Enviando…"
                      : "Dispatching…"
                    : pt
                      ? "Enviar agora"
                      : "Send now"}
                  <ArrowUpRight size={14} aria-hidden="true" />
                </button>
              </div>

              <label className={styles.mailConsent}>
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(event) => setConsent(event.target.checked)}
                />
                <span>
                  {pt
                    ? "Envio único deste blueprint via MepMail. Sem newsletter."
                    : "Single delivery of this blueprint via MepMail. No newsletter."}
                </span>
              </label>

              {snapshot?.protection ? (
                <BotVerification
                  siteKey={snapshot.protection.siteKey}
                  locale={locale}
                  attempt={attempt}
                  onToken={setToken}
                />
              ) : null}

              {bootstrapFailed ? (
                <p className={styles.mailError} role="alert">
                  {pt
                    ? "Não foi possível iniciar a verificação de segurança agora. "
                    : "Could not initialize security verification right now. "}
                  <Link href={contactHref} className={styles.mailFallbackLink}>
                    {pt ? "Usar o formulário de contato" : "Use the contact form"}
                  </Link>
                </p>
              ) : null}

              {mailError ? (
                <p className={styles.mailError} role="alert">
                  {mailError.text}{" "}
                  {mailError.showFallback ? (
                    <Link href={contactHref} className={styles.mailFallbackLink}>
                      {pt ? "Abrir formulário" : "Open contact form"}
                    </Link>
                  ) : null}
                </p>
              ) : null}
            </form>
          )}
        </div>
      ) : null}

      <div className={styles.receiptBar} aria-live="polite">
        <span className={styles.receiptPath}>
          <span className={styles.eyebrowDot} aria-hidden="true" />
          <span>{blueprint.canonicalPath}</span>
        </span>
        {statusMessage ? (
          <span className={styles.receiptStatus}>{statusMessage}</span>
        ) : (
          <span>
            {pt
              ? "Escopo determinístico · zero cadastro"
              : "Deterministic scope · zero signup"}
          </span>
        )}
      </div>
    </div>
  );
}

function subscribeNoop() {
  return () => {};
}

function getSearchSnapshot() {
  return window.location.search;
}

function getEmptySearchSnapshot() {
  return "";
}

export function MilestoneBench() {
  const { locale } = useTranslation();
  const pt = locale === "pt";
  const urlSearch = useSyncExternalStore(
    subscribeNoop,
    getSearchSnapshot,
    getEmptySearchSnapshot,
  );
  const hasUrlQuery = urlSearch.includes("a=") || urlSearch.includes("c=");
  const urlDefault = hasUrlQuery
    ? decodeBlueprintQuery(urlSearch)
    : { archetype: "niche-saas" as BlueprintArchetypeId, constraints: ["roles-rls"] as BlueprintConstraintId[] };

  const [archetypeOverride, setArchetypeOverride] = useState<BlueprintArchetypeId | null>(null);
  const [constraintsOverride, setConstraintsOverride] = useState<BlueprintConstraintId[] | null>(null);
  const [view, setView] = useState<"spec" | "xray">("spec");

  const archetype = archetypeOverride ?? urlDefault.archetype;
  const constraints = constraintsOverride ?? urlDefault.constraints;

  useEffect(() => {
    const handleHeroSelect = (event: Event) => {
      const detail = (event as CustomEvent<{ archetype?: unknown }>).detail;
      if (isBlueprintArchetype(detail?.archetype)) {
        setArchetypeOverride(detail.archetype);
      }
    };

    window.addEventListener(HERO_ARCHETYPE_EVENT, handleHeroSelect);
    return () => {
      window.removeEventListener(HERO_ARCHETYPE_EVENT, handleHeroSelect);
    };
  }, []);

  const archetypeOptions = getArchetypeOptions(locale);
  const constraintOptions = getConstraintOptions(locale);
  const blueprint = buildMilestoneBlueprint(archetype, constraints, locale);

  function toggleConstraint(id: BlueprintConstraintId) {
    setConstraintsOverride((current) => {
      const base = current ?? urlDefault.constraints;
      return base.includes(id)
        ? base.filter((item) => item !== id)
        : [...base, id];
    });
  }

  return (
    <section id="bench" className={styles.section} aria-labelledby="bench-heading">
      <div className={styles.inner}>
        <div className={styles.header}>
          <p className={styles.eyebrow}>
            <span className={styles.eyebrowDot} aria-hidden="true" />
            {pt
              ? "Live Milestone Bench · Escopo em 15 segundos"
              : "Live Milestone Bench · Scope in 15 seconds"}
          </p>
          <h2 id="bench-heading" className={styles.title}>
            {pt
              ? "Veja como recortamos seu Marco 01 antes de escrever uma linha de código."
              : "See how we scope your Milestone 01 before writing a single line of code."}
          </h2>
          <p className={styles.subtitle}>
            {pt
              ? "Escolha o cenário e marque as restrições reais do seu projeto. Sem formulário obrigatório: você vê o que entra, o que cortamos para proteger seu caixa, a arquitetura e o produto real em produção que prova a base."
              : "Pick your scenario and toggle real constraints. Zero signup required: inspect what ships in Milestone 01, what we cut to protect your budget, the system architecture, and the live product that proves the pattern."}
          </p>
        </div>

        <div className={styles.layout}>
          {/* Left column: interactive selectors + real analogous proof */}
          <div className={styles.controls}>
            <div className={styles.panel}>
              <div className={styles.stepLabel}>
                <span>{pt ? "Cenário do projeto" : "Project scenario"}</span>
                <span className={styles.stepIndex}>01 / 02</span>
              </div>

              <div className={styles.archetypeGrid} role="group" aria-label={pt ? "Cenário do projeto" : "Project scenario"}>
                {archetypeOptions.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={archetype === option.id}
                    onClick={() => setArchetypeOverride(option.id)}
                    data-analytics-event="blueprint-generated"
                    data-cta={`bench-archetype-${option.id}`}
                    className={styles.archetypeChip}
                  >
                    <span className={styles.chipTitle}>{option.shortLabel}</span>
                    <span className={styles.chipHint}>{option.hint}</span>
                  </button>
                ))}
              </div>

              <div className={styles.constraintsBlock}>
                <div className={styles.stepLabel}>
                  <span>{pt ? "Restrições reais" : "Real constraints"}</span>
                  <span className={styles.stepIndex}>02 / 02</span>
                </div>

                <div className={styles.constraintList} role="group" aria-label={pt ? "Restrições técnicas" : "Technical constraints"}>
                  {constraintOptions.map((option) => {
                    const active = constraints.includes(option.id);
                    return (
                      <button
                        key={option.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => toggleConstraint(option.id)}
                        data-analytics-event="blueprint-generated"
                        data-cta={`bench-constraint-${option.id}`}
                        className={styles.constraintButton}
                      >
                        <span className={styles.checkboxMark} aria-hidden="true">
                          <Check size={12} strokeWidth={2.75} />
                        </span>
                        <span>
                          <span className={styles.constraintTitle}>{option.label}</span>
                          <span className={styles.constraintHint}>{option.hint}</span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Analogous live proof card */}
            <aside className={styles.proofCard} aria-label={pt ? "Prova real análoga" : "Analogous live proof"}>
              <div className={styles.proofImageWrap}>
                <Image
                  src={blueprint.analogousProof.imageSrc}
                  alt={blueprint.analogousProof.imageAlt}
                  width={blueprint.analogousProof.imageWidth}
                  height={blueprint.analogousProof.imageHeight}
                  sizes="(min-width: 1024px) 480px, calc(100vw - 48px)"
                  className={styles.proofImage}
                />
              </div>
              <div className={styles.proofBody}>
                <p className={styles.proofCaption}>{blueprint.analogousProof.caption}</p>
                <p className={styles.proofWhy}>{blueprint.analogousProof.whyAnalogous}</p>
                <div className={styles.proofLinks}>
                  <a
                    href={blueprint.analogousProof.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-analytics-event="portfolio-proof-cta"
                    data-cta={`bench-proof-live-${blueprint.analogousProof.slug}`}
                    data-project={blueprint.analogousProof.slug}
                    className={styles.proofLink}
                  >
                    {pt ? `Abrir ${blueprint.analogousProof.title} ao vivo` : `Open live ${blueprint.analogousProof.title}`}
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                  <Link
                    href={blueprint.analogousProof.casePath}
                    data-analytics-event="portfolio-navigation-click"
                    data-cta={`bench-proof-case-${blueprint.analogousProof.slug}`}
                    data-project={blueprint.analogousProof.slug}
                    className={`${styles.proofLink} ${styles.proofLinkSecondary}`}
                  >
                    {pt ? "Ler estudo de caso" : "Read case study"}
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </aside>
          </div>

          {/* Right column: blueprint spec & architecture x-ray */}
          <div className={styles.stage}>
            <div className={styles.stageCard}>
              <div className={styles.stageHeader}>
                <span className={styles.stageBadge}>{blueprint.archetypeLabel}</span>
                <div className={styles.viewToggle} role="group" aria-label={pt ? "Alternar visualização" : "Toggle view"}>
                  <button
                    type="button"
                    aria-pressed={view === "spec"}
                    onClick={() => setView("spec")}
                    className={styles.viewTab}
                  >
                    {pt ? "01 Escopo Marco 01" : "01 First-Milestone Spec"}
                  </button>
                  <button
                    type="button"
                    aria-pressed={view === "xray"}
                    onClick={() => setView("xray")}
                    className={styles.viewTab}
                  >
                    {pt ? "02 Arquitetura X-Ray" : "02 Architecture X-Ray"}
                  </button>
                </div>
              </div>

              <div className={styles.stageBody}>
                {view === "spec" ? (
                  <>
                    <div className={styles.paperSlip}>
                      <div className={styles.paperSlipHead}>
                        <span>{pt ? "Decisão de engenharia · Código vs. IA" : "Engineering call · Code vs. AI"}</span>
                        <span>{pt ? "Revisável antes do build" : "Reviewable before build"}</span>
                      </div>
                      <p className={styles.paperSlipMode}>{blueprint.engineeringCall.mode}</p>
                      <p className={styles.paperSlipRationale}>{blueprint.engineeringCall.rationale}</p>
                    </div>

                    <div className={styles.scopeColumns}>
                      <div className={styles.scopeBox}>
                        <h3 className={`${styles.scopeBoxTitle} ${styles.scopeInTitle}`}>
                          {pt ? "Entra no Marco 01" : "Included in Milestone 01"}
                        </h3>
                        <ul className={styles.scopeList}>
                          {blueprint.inScope.map((item) => (
                            <li key={item} className={styles.scopeItem}>
                              <Check size={14} className={styles.scopeIconIn} aria-hidden="true" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className={styles.scopeBox}>
                        <h3 className={`${styles.scopeBoxTitle} ${styles.scopeOutTitle}`}>
                          {pt ? "Cortado para proteger caixa" : "Cut to protect budget"}
                        </h3>
                        <ul className={styles.scopeList}>
                          {blueprint.outOfScope.map((item) => (
                            <li key={item} className={styles.scopeItem}>
                              <Minus size={14} className={styles.scopeIconOut} aria-hidden="true" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className={styles.questionsBox}>
                      <div className={styles.stepLabel}>
                        <span>
                          {pt
                            ? "5 perguntas técnicas que destravam orçamento honesto"
                            : "5 technical questions that unlock an honest quote"}
                        </span>
                      </div>
                      <ol className={styles.questionsList}>
                        {blueprint.technicalQuestions.map((question, index) => (
                          <li key={question} className={styles.questionItem}>
                            <span className={styles.questionIndex}>{String(index + 1).padStart(2, "0")}</span>
                            <span>{question}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  </>
                ) : (
                  <>
                    <BlueprintArchitectureSvg blueprint={blueprint} />
                    <div className={styles.questionsBox}>
                      <div className={styles.stepLabel}>
                        <span>{pt ? "Por que esta arquitetura" : "Why this architecture"}</span>
                        <span className={styles.stepIndex}>
                          {blueprint.constraints.length}{" "}
                          {pt ? "restrições ativas" : "active constraints"}
                        </span>
                      </div>
                      <p className="mt-3 text-sm leading-6 text-zinc-300">
                        {blueprint.engineeringCall.rationale}
                      </p>
                      <p className="mt-2 text-xs leading-6 text-zinc-400">
                        {pt
                          ? "Todo repositório, esquema de banco e infraestrutura ficam no seu controle — sem dependência de caixa-preta ou ferramentas visuais frágeis."
                          : "Every repository, database schema, and infrastructure boundary stays under your ownership — zero black-box lock-in or brittle visual glue."}
                      </p>
                    </div>
                  </>
                )}
              </div>

              <BlueprintShareActions blueprint={blueprint} locale={locale} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
