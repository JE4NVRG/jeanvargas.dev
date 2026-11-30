"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { BotVerification } from "@/components/concierge/bot-verification";
import { isValidLeadContact, leadRequestBody, parseLeadReceipt } from "@/components/concierge/lead-contract";
import { dispatchNoraAnalyticsSignal } from "@/lib/analytics/funnel";

type Locale = "pt" | "en";
type Snapshot = { csrfToken: string; protection?: { siteKey: string } };

const fieldClass =
  "mt-2 w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-cyan-300/60 focus:outline-none focus:ring-2 focus:ring-cyan-300/20";
const labelClass = "text-xs font-medium uppercase tracking-[0.18em] text-zinc-400";

export function ContactForm({ locale }: { locale: Locale }) {
  const [snapshot, setSnapshot] = useState<Snapshot | null>(null);
  const [bootstrapFailed, setBootstrapFailed] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [summary, setSummary] = useState("");
  const [consent, setConsent] = useState(false);
  const [token, setToken] = useState("");
  const [attempt, setAttempt] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [receiptId, setReceiptId] = useState("");
  const inFlight = useRef(false);
  const seen = useRef(new Set<string>());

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
    if (name.trim().length < 2 || !isValidLeadContact("email", email)) {
      setError(locale === "pt" ? "Informe seu nome e um e-mail válido." : "Enter your name and a valid email.");
      return;
    }
    if (summary.trim().length < 10) {
      setError(
        locale === "pt"
          ? "Conte em uma frase o que você quer construir (mínimo 10 caracteres)."
          : "Describe in one sentence what you want to build (at least 10 characters).",
      );
      return;
    }
    if (!consent) {
      setError(locale === "pt" ? "Autorize o retorno para enviar." : "Authorize a reply to send.");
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

  if (receiptId) {
    return (
      <div className="rounded-3xl border border-cyan-300/20 bg-cyan-300/[0.04] p-8">
        <CheckCircle2 className="h-8 w-8 text-cyan-300" aria-hidden="true" />
        <h2 className="mt-4 text-2xl font-semibold text-white">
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
            name="name"
            autoComplete="name"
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
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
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
            name="whatsapp"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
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
            name="summary"
            value={summary}
            onChange={(event) => setSummary(event.target.value)}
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
            type="checkbox"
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
          <p role="alert" className="text-sm text-amber-300">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={busy}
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
