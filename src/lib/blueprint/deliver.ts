import { createHash, randomUUID, timingSafeEqual } from "node:crypto";
import { chmod, mkdir, open, readFile, realpath, rename, rm, stat } from "node:fs/promises";
import path from "node:path";
import {
  BLUEPRINT_ARCHETYPES,
  BLUEPRINT_CONSTRAINTS,
  BLUEPRINT_SITE_ORIGIN,
  buildMilestoneBlueprint,
  type BlueprintArchetypeId,
  type BlueprintConstraintId,
  type BlueprintLocale,
} from "@/data/milestone-blueprint";
import { ProtectionError, rateNoraVerification, verifyNoraProtection } from "@/lib/concierge/protection";
import { assertCsrf, VisitorError } from "@/lib/concierge/visitor";

export class BlueprintDeliveryError extends Error {
  constructor(
    public status: number,
    public code: string,
  ) {
    super(code);
  }
}

export type BlueprintDeliveryInput = {
  locale: BlueprintLocale;
  email: string;
  archetype: BlueprintArchetypeId;
  constraints: BlueprintConstraintId[];
  consent: true;
};

export type BlueprintDeliveryReceipt = {
  ok: true;
  provider: "mepmail";
  idempotencyKey: string;
  messageId: string;
  latencyMs: number;
  shareUrl: string;
  shortened: boolean;
};

type BlueprintDeliveryState = {
  day: string;
  ips: Record<string, number>;
  emails: Record<string, number>;
  shortLinks: Record<string, string>;
};

const MAX_BODY_BYTES = 4096;
const MAX_STATE_BYTES = 4_000_000;
const MAX_KEYS_PER_DAY = 10_000;
const MAX_SHORT_LINKS = 500;
const MAX_PER_IP_DAY = 3;
const MAX_PER_EMAIL_DAY = 2;
const LOCK_TIMEOUT_MS = 5_000;
const MEPMAIL_TIMEOUT_MS = 6_000;
const URLPIVOT_TIMEOUT_MS = 2_500;
const DEFAULT_NOTIFY_FROM = "JE4NDEV <jean@je4ndev.com>";
const DEFAULT_NOTIFY_TO = "jean@je4ndev.com";
const CONTROL_CHARS = /[\u0000-\u001f\u007f-\u009f]/;
const ALLOWED_INPUT_KEYS = ["locale", "email", "archetype", "constraints", "consent"] as const;

export function blueprintDeliveryErrorResponse(error: unknown) {
  const err =
    error instanceof BlueprintDeliveryError
      ? error
      : new BlueprintDeliveryError(503, "temporarily_unavailable");
  return Response.json(
    { error: err.code },
    { status: err.status, headers: { "cache-control": "no-store" } },
  );
}

/**
 * Strictly validates the deterministic delivery request.
 * Rejects any unknown field so visitor free-text can never enter the email body.
 */
export function validateBlueprintDeliveryInput(value: unknown): BlueprintDeliveryInput {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw new BlueprintDeliveryError(400, "invalid_request");
  }
  const record = value as Record<string, unknown>;
  const keys = Object.keys(record);
  if (
    keys.length !== ALLOWED_INPUT_KEYS.length ||
    keys.some((key) => !(ALLOWED_INPUT_KEYS as readonly string[]).includes(key))
  ) {
    throw new BlueprintDeliveryError(400, "invalid_request");
  }

  if (record.locale !== "pt" && record.locale !== "en") {
    throw new BlueprintDeliveryError(400, "invalid_request");
  }
  if (record.consent !== true) {
    throw new BlueprintDeliveryError(400, "consent_required");
  }
  if (
    typeof record.email !== "string" ||
    CONTROL_CHARS.test(record.email)
  ) {
    throw new BlueprintDeliveryError(400, "invalid_email");
  }
  const email = record.email.trim();
  if (email.length === 0 || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new BlueprintDeliveryError(400, "invalid_email");
  }

  if (
    typeof record.archetype !== "string" ||
    !(BLUEPRINT_ARCHETYPES as readonly string[]).includes(record.archetype)
  ) {
    throw new BlueprintDeliveryError(400, "invalid_request");
  }

  if (!Array.isArray(record.constraints) || record.constraints.length > BLUEPRINT_CONSTRAINTS.length) {
    throw new BlueprintDeliveryError(400, "invalid_request");
  }
  const rawConstraints: string[] = [];
  for (const item of record.constraints) {
    if (
      typeof item !== "string" ||
      !(BLUEPRINT_CONSTRAINTS as readonly string[]).includes(item)
    ) {
      throw new BlueprintDeliveryError(400, "invalid_request");
    }
    rawConstraints.push(item);
  }
  const canonicalConstraints = BLUEPRINT_CONSTRAINTS.filter((id) => rawConstraints.includes(id));

  return {
    locale: record.locale,
    email,
    archetype: record.archetype as BlueprintArchetypeId,
    constraints: canonicalConstraints,
    consent: true,
  };
}

type MailConfig = {
  endpoint: string;
  key: string;
  from: string;
  replyTo: string;
};

function resolveMailConfig(env: NodeJS.ProcessEnv): MailConfig | undefined {
  const raw = env.MEPMAIL_API_URL?.trim();
  const key = env.MEPMAIL_API_KEY?.trim();
  if (!raw || !key) return undefined;
  let base: URL;
  try {
    base = new URL(raw);
  } catch {
    return undefined;
  }
  const local = base.hostname === "localhost" || base.hostname === "127.0.0.1";
  if (base.protocol !== "https:" && !local) return undefined;
  const endpoint = /\/emails\/?$/.test(base.pathname)
    ? base.toString()
    : new URL("emails", base.href.endsWith("/") ? base.href : `${base.href}/`).toString();
  const replyTo = env.LEAD_NOTIFY_TO?.trim() || DEFAULT_NOTIFY_TO;
  const from = env.LEAD_NOTIFY_FROM?.trim() || DEFAULT_NOTIFY_FROM;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(replyTo) || !from) return undefined;
  return { endpoint, key, from, replyTo };
}

function resolveUrlPivotConfig(env: Partial<NodeJS.ProcessEnv>): { endpoint: string; key: string } | undefined {
  const raw = env.URLPIVOT_API_URL?.trim();
  const key = env.URLPIVOT_API_KEY?.trim();
  if (!raw || !key) return undefined;
  try {
    const parsed = new URL(raw);
    const local = parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1";
    if (parsed.protocol !== "https:" && !local) return undefined;
    return { endpoint: parsed.toString(), key };
  } catch {
    return undefined;
  }
}

async function prepareStatePaths(env: NodeJS.ProcessEnv) {
  const rawDir = env.PORTFOLIO_LEADS_STATE_DIR;
  const salt = env.HERMES_CONCIERGE_SALT;
  const proxy = env.HERMES_CONCIERGE_PROXY_KEY;
  if (!rawDir || !salt || !proxy || salt.length < 16 || proxy.length < 16) {
    throw new BlueprintDeliveryError(503, "unavailable");
  }
  const dir = path.resolve(rawDir);
  await mkdir(dir, { recursive: true, mode: 0o700 });
  const actual = await realpath(dir);
  const info = await stat(actual);
  if (process.platform !== "win32") {
    if (typeof process.getuid === "function" && info.uid !== process.getuid()) {
      throw new BlueprintDeliveryError(503, "unavailable");
    }
    await chmod(actual, 0o700);
  }
  const root = path.resolve(/* turbopackIgnore: true */ process.cwd());
  if (actual === root || actual.startsWith(root + path.sep)) {
    throw new BlueprintDeliveryError(503, "unavailable");
  }
  return {
    dir: actual,
    file: path.join(actual, "blueprint-deliveries.json"),
    salt,
    proxy,
  };
}

function isValidState(value: unknown): value is BlueprintDeliveryState {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const s = value as BlueprintDeliveryState;
  const validCounts = (map: unknown, maxVal: number) =>
    !!map &&
    typeof map === "object" &&
    !Array.isArray(map) &&
    Object.keys(map as Record<string, unknown>).length <= MAX_KEYS_PER_DAY &&
    Object.entries(map as Record<string, unknown>).every(
      ([k, v]) => /^[a-f0-9]{64}$/.test(k) && Number.isSafeInteger(v) && (v as number) >= 0 && (v as number) <= maxVal,
    );
  const validShortLinks = (map: unknown) =>
    !!map &&
    typeof map === "object" &&
    !Array.isArray(map) &&
    Object.keys(map as Record<string, unknown>).length <= MAX_SHORT_LINKS &&
    Object.entries(map as Record<string, unknown>).every(
      ([k, v]) => /^[a-f0-9]{64}$/.test(k) && typeof v === "string" && /^https:\/\/[^\s]{1,500}$/.test(v),
    );
  return (
    typeof s.day === "string" &&
    /^\d{4}-\d\d-\d\d$/.test(s.day) &&
    validCounts(s.ips, MAX_PER_IP_DAY) &&
    validCounts(s.emails, MAX_PER_EMAIL_DAY) &&
    validShortLinks(s.shortLinks)
  );
}

async function withLock<T>(dir: string, fn: () => Promise<T>): Promise<T> {
  const lock = path.join(dir, "blueprint-deliveries.lock");
  let handle: Awaited<ReturnType<typeof open>> | undefined;
  const until = Date.now() + LOCK_TIMEOUT_MS;
  while (!handle) {
    try {
      handle = await open(lock, "wx", 0o600);
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== "EEXIST" || Date.now() >= until) {
        throw new BlueprintDeliveryError(503, "temporarily_unavailable");
      }
      await new Promise((resolve) => setTimeout(resolve, 25));
    }
  }
  try {
    return await fn();
  } finally {
    await handle.close().catch(() => undefined);
    await rm(lock, { force: true }).catch(() => undefined);
  }
}

async function loadState(file: string, today: string): Promise<BlueprintDeliveryState> {
  try {
    const info = await stat(file);
    if (info.size > MAX_STATE_BYTES) throw new Error("oversized");
    const parsed = JSON.parse(await readFile(file, "utf8")) as unknown;
    if (!isValidState(parsed)) throw new Error("corrupt");
    if (parsed.day < today) {
      return { day: today, ips: {}, emails: {}, shortLinks: parsed.shortLinks };
    }
    if (parsed.day > today) {
      throw new Error("future_day");
    }
    return parsed;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      return { day: today, ips: {}, emails: {}, shortLinks: {} };
    }
    throw new BlueprintDeliveryError(503, "temporarily_unavailable");
  }
}

async function saveState(file: string, state: BlueprintDeliveryState) {
  const encoded = JSON.stringify(state);
  if (Buffer.byteLength(encoded, "utf8") > MAX_STATE_BYTES) {
    throw new BlueprintDeliveryError(503, "temporarily_unavailable");
  }
  const tmp = `${file}.${randomUUID()}.tmp`;
  const writer = await open(tmp, "wx", 0o600);
  try {
    await writer.writeFile(encoded, "utf8");
    await writer.sync();
  } catch (error) {
    await writer.close().catch(() => undefined);
    await rm(tmp, { force: true }).catch(() => undefined);
    throw error;
  }
  await writer.close();
  try {
    await rename(tmp, file);
  } catch (error) {
    await rm(tmp, { force: true }).catch(() => undefined);
    throw error;
  }
}

export async function shortenBlueprintUrl(
  canonicalUrl: string,
  urlHash: string,
  env: Partial<NodeJS.ProcessEnv> = process.env,
  fetcher: typeof fetch = fetch,
  cachedUrl?: string,
): Promise<{ shareUrl: string; shortened: boolean; newlyCreated?: boolean }> {
  if (cachedUrl && /^https:\/\/[^\s]{1,500}$/.test(cachedUrl)) {
    return { shareUrl: cachedUrl, shortened: true };
  }
  const cfg = resolveUrlPivotConfig(env);
  if (!cfg) {
    return { shareUrl: canonicalUrl, shortened: false };
  }
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), URLPIVOT_TIMEOUT_MS);
  try {
    const response = await fetcher(cfg.endpoint, {
      method: "POST",
      redirect: "error",
      signal: controller.signal,
      headers: {
        "content-type": "application/json",
        authorization: `Bearer ${cfg.key}`,
        "idempotency-key": `blueprint-link-${urlHash.slice(0, 16)}`,
      },
      body: JSON.stringify({
        url: canonicalUrl,
        slug: `bp-${urlHash.slice(0, 10)}`,
      }),
    });
    if (!response.ok) return { shareUrl: canonicalUrl, shortened: false };
    const data = (await response.json().catch(() => null)) as
      | { shortUrl?: unknown; short_url?: unknown; url?: unknown }
      | null;
    const candidate = [data?.shortUrl, data?.short_url, data?.url].find(
      (value): value is string => typeof value === "string" && /^https:\/\/[^\s]{1,500}$/.test(value),
    );
    if (!candidate) return { shareUrl: canonicalUrl, shortened: false };
    return { shareUrl: candidate, shortened: true, newlyCreated: true };
  } catch {
    return { shareUrl: canonicalUrl, shortened: false };
  } finally {
    clearTimeout(timer);
  }
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

/**
 * Renders 100% deterministic plain-text and HTML email bodies from preset specs only.
 * Zero visitor free-form input is ever interpolated.
 */
export function renderBlueprintEmail(
  locale: BlueprintLocale,
  archetype: BlueprintArchetypeId,
  constraints: readonly BlueprintConstraintId[],
  shareUrl: string,
) {
  const blueprint = buildMilestoneBlueprint(archetype, constraints, locale);
  const isPt = locale === "pt";
  const contactUrl = `${BLUEPRINT_SITE_ORIGIN}/${isPt ? "pt/contato" : "en/contact"}`;
  const caseUrl = `${BLUEPRINT_SITE_ORIGIN}${blueprint.analogousProof.casePath}`;

  const subject = isPt
    ? `JE4NDEV · Seu Blueprint de Primeiro Marco (${blueprint.shortChipLabel})`
    : `JE4NDEV · Your First-Milestone Blueprint (${blueprint.shortChipLabel})`;

  const notice = isPt
    ? "Sem newsletter — envio único solicitado por você em je4ndev.com via MepMail."
    : "No newsletter — single delivery requested by you on je4ndev.com via MepMail.";

  const textLines = [
    isPt ? "JE4NDEV · Blueprint de Primeiro Marco" : "JE4NDEV · First-Milestone Blueprint",
    `${blueprint.archetypeLabel} — ${blueprint.headline}`,
    "",
    blueprint.summary,
    "",
    `${isPt ? "Link compartilhável do blueprint" : "Shareable blueprint link"}: ${shareUrl}`,
    "",
    `${isPt ? "Decisão técnica" : "Engineering call"}: ${blueprint.engineeringCall.mode}`,
    blueprint.engineeringCall.rationale,
    "",
    isPt ? "ENTRA NO MARCO 01:" : "INCLUDED IN MILESTONE 01:",
    ...blueprint.inScope.map((item) => `- ${item}`),
    "",
    isPt ? "CORTADO FORA PARA PROTEGER SEU CAIXA:" : "EXPLICITLY CUT TO PROTECT YOUR BUDGET:",
    ...blueprint.outOfScope.map((item) => `- ${item}`),
    "",
    isPt
      ? "5 PERGUNTAS TÉCNICAS QUE DESTRAVAM ORÇAMENTO HONESTO:"
      : "5 TECHNICAL QUESTIONS THAT UNLOCK AN HONEST QUOTE:",
    ...blueprint.technicalQuestions.map((question, index) => `${index + 1}. ${question}`),
    "",
    `${isPt ? "Produto real análogo em produção" : "Analogous live product"}: ${blueprint.analogousProof.title}`,
    blueprint.analogousProof.whyAnalogous,
    `Live: ${blueprint.analogousProof.liveUrl}`,
    `Case: ${caseUrl}`,
    "",
    `${isPt ? "Próximo passo (responda este e-mail ou abra o formulário)" : "Next step (reply to this email or open the contact form)"}: ${contactUrl}`,
    "",
    "---",
    notice,
  ];

  const html = `<!doctype html>
<html lang="${isPt ? "pt-BR" : "en"}">
<body style="margin:0;padding:24px;background:#050505;color:#e4e4e7;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;line-height:1.6;">
  <div style="max-width:640px;margin:0 auto;border:1px solid #27272a;border-radius:16px;background:#0a0a0a;padding:28px;">
    <p style="margin:0 0 8px;font-family:monospace;font-size:12px;letter-spacing:0.14em;text-transform:uppercase;color:#5eead4;">
      JE4NDEV · ${escapeHtml(isPt ? "Blueprint de Primeiro Marco" : "First-Milestone Blueprint")}
    </p>
    <h1 style="margin:0 0 12px;font-size:22px;line-height:1.3;color:#ffffff;">
      ${escapeHtml(blueprint.archetypeLabel)}
    </h1>
    <p style="margin:0 0 18px;font-size:15px;color:#d4d4d8;">
      ${escapeHtml(blueprint.summary)}
    </p>
    <p style="margin:0 0 22px;">
      <a href="${escapeHtml(shareUrl)}" style="display:inline-block;padding:10px 18px;border-radius:999px;background:#ffffff;color:#050505;font-weight:600;font-size:14px;text-decoration:none;">
        ${escapeHtml(isPt ? "Abrir link compartilhável do blueprint" : "Open shareable blueprint link")}
      </a>
    </p>
    <div style="margin:0 0 20px;padding:14px 16px;border:1px solid #27272a;border-radius:12px;background:#111113;">
      <p style="margin:0 0 4px;font-family:monospace;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#d8c098;">
        ${escapeHtml(isPt ? "Decisão técnica" : "Engineering call")}
      </p>
      <p style="margin:0 0 6px;font-size:14px;font-weight:600;color:#ffffff;">
        ${escapeHtml(blueprint.engineeringCall.mode)}
      </p>
      <p style="margin:0;font-size:13px;color:#a1a1aa;">
        ${escapeHtml(blueprint.engineeringCall.rationale)}
      </p>
    </div>
    <h2 style="margin:20px 0 8px;font-size:15px;color:#5eead4;">
      ${escapeHtml(isPt ? "Entra no Marco 01" : "Included in Milestone 01")}
    </h2>
    <ul style="margin:0 0 18px;padding-left:20px;font-size:14px;color:#e4e4e7;">
      ${blueprint.inScope.map((item) => `<li style="margin-bottom:6px;">${escapeHtml(item)}</li>`).join("")}
    </ul>
    <h2 style="margin:20px 0 8px;font-size:15px;color:#d8c098;">
      ${escapeHtml(isPt ? "Cortado fora para proteger seu caixa" : "Explicitly cut to protect budget")}
    </h2>
    <ul style="margin:0 0 18px;padding-left:20px;font-size:14px;color:#a1a1aa;">
      ${blueprint.outOfScope.map((item) => `<li style="margin-bottom:6px;">${escapeHtml(item)}</li>`).join("")}
    </ul>
    <h2 style="margin:20px 0 8px;font-size:15px;color:#ffffff;">
      ${escapeHtml(isPt ? "5 perguntas técnicas para destravar orçamento honesto" : "5 technical questions that unlock an honest quote")}
    </h2>
    <ol style="margin:0 0 20px;padding-left:20px;font-size:14px;color:#d4d4d8;">
      ${blueprint.technicalQuestions.map((question) => `<li style="margin-bottom:6px;">${escapeHtml(question)}</li>`).join("")}
    </ol>
    <div style="margin:0 0 20px;padding:14px 16px;border:1px solid #27272a;border-radius:12px;">
      <p style="margin:0 0 4px;font-family:monospace;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#10b981;">
        ${escapeHtml(isPt ? "Prova real em produção" : "Analogous live product")}
      </p>
      <p style="margin:0 0 6px;font-size:14px;font-weight:600;color:#ffffff;">
        ${escapeHtml(blueprint.analogousProof.title)}
      </p>
      <p style="margin:0 0 8px;font-size:13px;color:#a1a1aa;">
        ${escapeHtml(blueprint.analogousProof.whyAnalogous)}
      </p>
      <p style="margin:0;font-size:13px;">
        <a href="${escapeHtml(blueprint.analogousProof.liveUrl)}" style="color:#5eead4;">${escapeHtml(blueprint.analogousProof.liveUrl)}</a>
        &nbsp;·&nbsp;
        <a href="${escapeHtml(caseUrl)}" style="color:#d8c098;">${escapeHtml(isPt ? "Ver case study" : "View case study")}</a>
      </p>
    </div>
    <p style="margin:0 0 18px;font-size:14px;color:#d4d4d8;">
      ${escapeHtml(isPt ? "Quer validar este recorte com o Jean? Responda este e-mail ou envie seu contexto em " : "Want to review this scope with Jean? Reply directly to this email or share context at ")}<a href="${escapeHtml(contactUrl)}" style="color:#5eead4;">${escapeHtml(contactUrl)}</a>.
    </p>
    <hr style="border:0;border-top:1px solid #27272a;margin:20px 0;" />
    <p style="margin:0;font-family:monospace;font-size:11px;color:#71717a;">
      ${escapeHtml(notice)}
    </p>
  </div>
</body>
</html>`;

  return {
    subject,
    text: textLines.join("\n"),
    html,
    canonicalUrl: `${BLUEPRINT_SITE_ORIGIN}${blueprint.canonicalPath}`,
  };
}

async function readJsonBody(request: Request): Promise<unknown> {
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
    throw new BlueprintDeliveryError(415, "invalid_request");
  }
  const length = request.headers.get("content-length");
  if (length && (!/^\d+$/.test(length) || Number(length) > MAX_BODY_BYTES)) {
    throw new BlueprintDeliveryError(413, "request_too_large");
  }
  if (!request.body) {
    throw new BlueprintDeliveryError(400, "invalid_request");
  }
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let bytes = 0;
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    const timeout = new Promise<never>((_, reject) => {
      timer = setTimeout(() => reject(new BlueprintDeliveryError(408, "request_timeout")), 5_000);
    });
    for (;;) {
      const { done, value } = await Promise.race([reader.read(), timeout]);
      if (done) break;
      bytes += value.byteLength;
      if (bytes > MAX_BODY_BYTES) {
        throw new BlueprintDeliveryError(413, "request_too_large");
      }
      chunks.push(value);
    }
  } finally {
    clearTimeout(timer);
    void reader.cancel().catch(() => undefined);
    reader.releaseLock();
  }
  const buffer = new Uint8Array(bytes);
  let offset = 0;
  for (const chunk of chunks) {
    buffer.set(chunk, offset);
    offset += chunk.byteLength;
  }
  try {
    return JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(buffer));
  } catch {
    throw new BlueprintDeliveryError(400, "invalid_request");
  }
}

export async function processBlueprintDelivery(
  request: Request,
  options: {
    env?: NodeJS.ProcessEnv;
    now?: Date;
    fetcher?: typeof fetch;
    protectionFetcher?: typeof fetch;
  } = {},
): Promise<BlueprintDeliveryReceipt> {
  const env = options.env ?? process.env;
  const now = options.now ?? new Date();
  const fetcher = options.fetcher ?? fetch;
  const protectionFetcher = options.protectionFetcher ?? fetcher;

  const origin = request.headers.get("origin");
  const expectedOrigin = env.HERMES_CONCIERGE_ORIGIN;
  try {
    if (!origin || !expectedOrigin || new URL(origin).origin !== new URL(expectedOrigin).origin) {
      throw new BlueprintDeliveryError(403, "forbidden");
    }
  } catch {
    throw new BlueprintDeliveryError(403, "forbidden");
  }

  const proxyProof = Buffer.from(request.headers.get("x-concierge-proxy") || "");
  const proxyKey = Buffer.from(env.HERMES_CONCIERGE_PROXY_KEY || "");
  if (proxyKey.length < 16 || proxyKey.length !== proxyProof.length || !timingSafeEqual(proxyKey, proxyProof)) {
    throw new BlueprintDeliveryError(403, "forbidden");
  }

  try {
    assertCsrf(request, env, now);
  } catch (error) {
    if (error instanceof VisitorError || error instanceof ProtectionError) {
      throw new BlueprintDeliveryError(error.status, error.code);
    }
    throw error;
  }

  const parsed = await readJsonBody(request);
  const input = validateBlueprintDeliveryInput(parsed);

  const clientIp = request.headers.get("x-real-ip") || "";
  if (!clientIp || clientIp.length > 128 || CONTROL_CHARS.test(clientIp)) {
    throw new BlueprintDeliveryError(503, "temporarily_unavailable");
  }

  const mail = resolveMailConfig(env);
  if (!mail) {
    throw new BlueprintDeliveryError(503, "mail_unavailable");
  }

  const cfg = await prepareStatePaths(env);

  try {
    await rateNoraVerification(request, env, now);
    await verifyNoraProtection(request, env, protectionFetcher);
  } catch (error) {
    if (error instanceof ProtectionError) {
      throw new BlueprintDeliveryError(error.status, error.code);
    }
    throw error;
  }

  const day = now.toISOString().slice(0, 10);
  const ipKey = createHash("sha256").update(`${cfg.salt}:ip:${clientIp}`).digest("hex");
  const emailKey = createHash("sha256")
    .update(`${cfg.salt}:email:${input.email.toLowerCase()}`)
    .digest("hex");
  const blueprint = buildMilestoneBlueprint(input.archetype, input.constraints, input.locale);
  const canonicalUrl = `${BLUEPRINT_SITE_ORIGIN}${blueprint.canonicalPath}`;
  const urlHash = createHash("sha256").update(canonicalUrl).digest("hex");

  const cachedShortUrl = await withLock(cfg.dir, async () => {
    const state = await loadState(cfg.file, day);
    const ipCount = state.ips[ipKey] ?? 0;
    const emailCount = state.emails[emailKey] ?? 0;
    if (ipCount >= MAX_PER_IP_DAY || emailCount >= MAX_PER_EMAIL_DAY) {
      throw new BlueprintDeliveryError(429, "rate_limited");
    }
    if (
      (!(ipKey in state.ips) && Object.keys(state.ips).length >= MAX_KEYS_PER_DAY) ||
      (!(emailKey in state.emails) && Object.keys(state.emails).length >= MAX_KEYS_PER_DAY)
    ) {
      throw new BlueprintDeliveryError(503, "temporarily_unavailable");
    }
    state.ips[ipKey] = ipCount + 1;
    state.emails[emailKey] = emailCount + 1;
    await saveState(cfg.file, state);
    return state.shortLinks[urlHash];
  });

  const linkResult = await shortenBlueprintUrl(canonicalUrl, urlHash, env, fetcher, cachedShortUrl);
  if (linkResult.newlyCreated) {
    await withLock(cfg.dir, async () => {
      const state = await loadState(cfg.file, day);
      if (Object.keys(state.shortLinks).length < MAX_SHORT_LINKS) {
        state.shortLinks[urlHash] = linkResult.shareUrl;
        await saveState(cfg.file, state);
      }
    }).catch(() => undefined);
  }

  const emailContent = renderBlueprintEmail(
    input.locale,
    input.archetype,
    input.constraints,
    linkResult.shareUrl,
  );
  const shortHash = createHash("sha256")
    .update(`${day}:${emailKey}:${input.locale}:${input.archetype}:${input.constraints.join(",")}`)
    .digest("hex")
    .slice(0, 16);
  const idempotencyKey = `blueprint-${shortHash}`;

  const startedAt = performance.now();
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), MEPMAIL_TIMEOUT_MS);
  try {
    const response = await fetcher(mail.endpoint, {
      method: "POST",
      redirect: "error",
      signal: controller.signal,
      headers: {
        "content-type": "application/json",
        authorization: `Bearer ${mail.key}`,
        "idempotency-key": idempotencyKey,
      },
      body: JSON.stringify({
        from: mail.from,
        to: [input.email],
        reply_to: mail.replyTo,
        subject: emailContent.subject,
        text: emailContent.text,
        html: emailContent.html,
      }),
    });
    if (!response.ok) {
      throw new BlueprintDeliveryError(502, "delivery_failed");
    }
    const payload = (await response.json().catch(() => null)) as { id?: unknown } | null;
    const messageId =
      typeof payload?.id === "string" && payload.id.trim().length > 0 && payload.id.length <= 120
        ? payload.id.trim()
        : idempotencyKey;
    const latencyMs = Math.max(1, Math.round(performance.now() - startedAt));
    return {
      ok: true,
      provider: "mepmail",
      idempotencyKey,
      messageId,
      latencyMs,
      shareUrl: linkResult.shareUrl,
      shortened: linkResult.shortened,
    };
  } catch (error) {
    if (error instanceof BlueprintDeliveryError) throw error;
    throw new BlueprintDeliveryError(502, "delivery_failed");
  } finally {
    clearTimeout(timer);
  }
}
