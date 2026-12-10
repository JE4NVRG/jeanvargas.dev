"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { BotVerification } from "@/components/concierge/bot-verification";
import { isValidLeadContact, leadRequestBody, parseLeadReceipt } from "@/components/concierge/lead-contract";
import { dispatchNoraAnalyticsSignal } from "@/lib/analytics/funnel";

type Locale = "pt" | "en";
type Snapshot = { csrfToken: string; protection?: { siteKey: string } };

function subscribeLocation() {
  return () => {};
}

function getSummaryParamSnapshot() {
  return new URLSearchParams(window.location.search).get("summary")?.trim().slice(0, 1500) ?? "";
}

function getEmptySummarySnapshot() {
  return "";
}

const fieldClass =
  "mt-2 w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-cyan-300/60 focus:outline-none focus:ring-2 focus:ring-cyan-300/20";
const labelClass = "text-xs font-medium uppercase tracking-[0.18em] text-zinc-400";

export function ContactForm({ locale }: { locale: Locale }) {
  const [snapshot, setSnapshot] = useState<Snapshot | null>(null);
  const [bootstrapFailed, setBootstrapFailed] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const initialSummary = useSyncExternalStore(
    subscribeLocation,
    getSummaryParamSnapshot,
    getEmptySummarySnapshot,
  );
  const [summaryDraft, setSummaryDraft] = useState<string | null>(null);
  const summary = summaryDraft ?? initialSummary;
  const [consent, setConsent] = useState(false);
  const [token, setToken] = useState("");
  const [attempt, setAttempt] = useState(0);
  const [busy, setBusy] = useState(false);
  const [attempted, setAttempted] = useState(false);
  const [error, setError] = useState("");
  const [receiptId, setReceiptId] = useState("");
  const inFlight = useRef(false);
  const seen = useRef(new Set<string>());
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const whatsappRef = useRef<HTMLInputElement>(null);
  const summaryRef = useRef<HTMLTextAreaElement>(null);
  const consentRef = useRef<HTMLInputElement>(null);
  const receiptRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      try {
        const response = await fetch("/api/concierge/visitor", {
          method: "POST",
          headers: { "content-type": "application/json" },
          credentials: "same-origin",
          body: JSON.stringify({ action: "bootstrap" }),
        });
        if (!response.ok) throw new Error("bootstrap");
        const data = (await response.json()) as Snapshot;
        if (!cancelled) setSnapshot(data);
      } catch {
        if (!cancelled) setBootstrapFailed(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current || receiptId) return;
    setAttempted(true);
    if (name.trim().length < 2) {
      setError(locale === "pt" ? "Informe seu nome (mínimo 2 letras)." : "Enter your name (at least 2 letters).");
      nameRef.current?.focus();
      return;
    }
    if (!isValidLeadContact("email", email)) {
      setError(locale === "pt" ? "Informe um e-mail válido para retorno." : "Enter a valid email for the reply.");
      emailRef.current?.focus();
      return;
    }
    if (whatsapp.trim() && !isValidLeadContact("whatsapp", whatsapp)) {
      setError(
        locale === "pt"
          ? "O WhatsApp deve estar no formato +55 11 90000-0000, ou deixe o campo vazio."
          : "WhatsApp must look like +55 11 90000-0000, or leave it empty.",
      );
      whatsappRef.current?.focus();
      return;
    }
    if (summary.trim().length < 10) {
      setError(
        locale === "pt"
          ? "Conte em uma frase o que você quer construir (mínimo 10 caracteres)."
          : "Describe in one sentence what you want to build (at least 10 characters).",
      );
      summaryRef.current?.focus();
      return;
    }
    if (!consent) {
      setError(
        locale === "pt"
          ? "Marque a autorização para eu poder responder."
          : "Tick the authorization so I can reply.",
      );
      consentRef.current?.focus();
      return;
    }
    if (snapshot?.protection && !token) {
      setError(
        locale === "pt"
          ? "A verificação de segurança ainda não terminou. Aguarde um instante e envie de novo."
          : "The security check has not finished yet. Wait a moment and send again.",
      );
      setAttempt((value) => value + 1);
      return;
    }

    inFlight.current = true;
    setBusy(true);
    setError("");
    try {
      const body = leadRequestBody({
        locale,
        name,
        contactType: "email",
        contact: email,
        ...(whatsapp.trim() ? { alternateContact: whatsapp } : {}),
        summary,
        sourcePath: window.location.pathname,
        consent: true,
      });
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          ...(snapshot?.csrfToken ? { "x-nora-csrf": snapshot.csrfToken } : {}),
          ...(token ? { "x-nora-turnstile": token } : {}),
        },
        credentials: "same-origin",
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(15_000),
      });
      const payload: unknown = await response.json().catch(() => null);
      if (!response.ok) {
        if (response.status === 403) {
          setError(
            locale === "pt"
              ? "Não foi possível validar este envio. Recarregue a página e tente novamente."
              : "We could not validate this submission. Reload the page and try again.",
          );
          setToken("");
          setAttempt((value) => value + 1);
        } else if (response.status === 429) {
          setError(
            locale === "pt"
              ? "Muitas tentativas em pouco tempo. Tente novamente em alguns minutos."
              : "Too many attempts in a short time. Try again in a few minutes.",
          );
        } else if (response.status === 401) {
          setError(
            locale === "pt"
              ? "Sua sessão expirou. Recarregue a página e envie de novo."
              : "Your session expired. Reload the page and send again.",
          );
        } else {
          setError(
            locale === "pt"
              ? "Não conseguimos registrar agora. Tente novamente ou escreva para jean@je4ndev.com."
              : "We could not save it now. Try again or email jean@je4ndev.com.",
          );
        }
        inFlight.current = false;
        setBusy(false);
        return;
      }
      const receipt = parseLeadReceipt(payload);
      if (!receipt) throw new Error("receipt");
      setReceiptId(receipt.leadId);
      dispatchNoraAnalyticsSignal(document, seen.current, `contact-form:${receipt.leadId}`, "nora-lead-saved");
    } catch {
      setError(
        locale === "pt"
          ? "A conexão caiu antes de confirmar. Tente novamente ou escreva para jean@je4ndev.com."
          : "The connection dropped before confirmation. Try again or email jean@je4ndev.com.",
      );
    } finally {
      inFlight.current = false;
      setBusy(false);
    }
  }

  useEffect(() => {
    if (receiptId) receiptRef.current?.focus();
  }, [receiptId]);

  if (receiptId) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-3xl border border-cyan-300/20 bg-cyan-300/[0.04] p-8"
      >
        <CheckCircle2 className="h-8 w-8 text-cyan-300" aria-hidden="true" />
        <h2 ref={receiptRef} tabIndex={-1} className="mt-4 text-2xl font-semibold text-white focus:outline-none">
          {locale === "pt" ? "Recebido. Obrigado." : "Received. Thank you."}
        </h2>
        <p className="mt-3 text-sm leading-6 text-zinc-300">
          {locale === "pt"
            ? "Respondo em até 1 dia útil no e-mail que você deixou. Se for urgente, o WhatsApp também está aberto."
            : "I reply within one business day to the email you left. If it is urgent, WhatsApp is open too."}
        </p>
        <p className="mt-4 font-mono text-xs text-zinc-500">
          {locale === "pt" ? "Protocolo" : "Reference"}: {receiptId}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
      <div className="grid gap-5">
        <label className="block">
          <span className={labelClass}>{locale === "pt" ? "Seu nome" : "Your name"}</span>
          <input
            ref={nameRef}
            name="name"
            autoComplete="name"
            aria-invalid={attempted && name.trim().length < 2}
            aria-describedby={error ? "contact-form-error" : undefined}
            value={name}
            onChange={(event) => setName(event.target.value)}
            className={fieldClass}
            maxLength={100}
            required
          />
        </label>

        <label className="block">
          <span className={labelClass}>{locale === "pt" ? "E-mail para retorno" : "Reply email"}</span>
          <input
            ref={emailRef}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            aria-invalid={attempted && !isValidLeadContact("email", email)}
            aria-describedby={error ? "contact-form-error" : undefined}
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className={fieldClass}
            maxLength={254}
            required
          />
        </label>

        <label className="block">
          <span className={labelClass}>
            {locale === "pt" ? "WhatsApp (opcional)" : "WhatsApp (optional)"}
          </span>
          <input
            ref={whatsappRef}
            name="whatsapp"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            aria-invalid={attempted && Boolean(whatsapp.trim()) && !isValidLeadContact("whatsapp", whatsapp)}
            aria-describedby={error ? "contact-form-error" : undefined}
            placeholder="+55 11 90000-0000"
            value={whatsapp}
            onChange={(event) => setWhatsapp(event.target.value)}
            className={fieldClass}
            maxLength={20}
          />
        </label>

        <label className="block">
          <span className={labelClass}>
            {locale === "pt" ? "O que você quer construir?" : "What do you want to build?"}
          </span>
          <textarea
            ref={summaryRef}
            name="summary"
            aria-invalid={attempted && summary.trim().length < 10}
            aria-describedby={error ? "contact-form-error" : undefined}
            value={summary}
            onChange={(event) => setSummaryDraft(event.target.value)}
            className={`${fieldClass} min-h-32 resize-y`}
            maxLength={1500}
            placeholder={
              locale === "pt"
                ? "Ex.: preciso de um site para minha clínica com agendamento e um assistente que responda no WhatsApp."
                : "e.g. I need a site for my studio with booking and an assistant that answers on WhatsApp."
            }
            required
          />
        </label>

        <label className="flex items-start gap-3 text-xs leading-5 text-zinc-400">
          <input
            ref={consentRef}
            type="checkbox"
            aria-invalid={attempted && !consent}
            aria-describedby={error ? "contact-form-error" : undefined}
            checked={consent}
            onChange={(event) => setConsent(event.target.checked)}
            className="mt-0.5 h-4 w-4 shrink-0 rounded border-white/20 bg-black/40"
          />
          <span>
            {locale === "pt"
              ? "Autorizo a JE4NDEV a usar meu nome, e-mail e este resumo para responder sobre meu pedido. Sem newsletter."
              : "I authorize JE4NDEV to use my name, email and this summary to reply about my request. No newsletter."}
          </span>
        </label>

        {snapshot?.protection && (
          <BotVerification siteKey={snapshot.protection.siteKey} locale={locale} attempt={attempt} onToken={setToken} />
        )}

        {bootstrapFailed && (
          <p className="text-xs leading-5 text-amber-300">
            {locale === "pt"
              ? "A verificação de segurança não carregou. Se o envio falhar, escreva para jean@je4ndev.com."
              : "The security check did not load. If sending fails, email jean@je4ndev.com."}
          </p>
        )}

        {error && (
          <p id="contact-form-error" role="alert" className="text-sm text-amber-300">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={busy || bootstrapFailed}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#101010] transition-colors hover:bg-cyan-100 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {busy
            ? locale === "pt"
              ? "Enviando…"
              : "Sending…"
            : locale === "pt"
              ? "Enviar meu pedido"
              : "Send my request"}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
