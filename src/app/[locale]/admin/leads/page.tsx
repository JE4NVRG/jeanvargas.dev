import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { adminKeyMatches, listLeadsForAdmin, type AdminLeadView } from "@/lib/leads/leads";
import styles from "./leads-box.module.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Caixa de leads | JE4NDEV",
  robots: { index: false, follow: false, nocache: true },
};

interface Props {
  params: Promise<{ locale: string }>;
}

function dateLabel(iso: string) {
  const date = new Date(iso);
  if (!Number.isFinite(date.getTime())) return iso;
  return new Intl.DateTimeFormat("pt-BR", { dateStyle: "short", timeStyle: "short", timeZone: "America/Sao_Paulo" }).format(date);
}

function replyHref(lead: AdminLeadView) {
  const email = lead.contactType === "email" ? lead.contact : (lead.alternateContact ?? "");
  if (!email || !email.includes("@")) return undefined;
  const subject = `Re: seu contato com a JE4NDEV · ${lead.name}`;
  const body = [
    `Olá, ${lead.name}!`,
    "",
    "Obrigado pelo contato pelo site da JE4NDEV. Retomo o seu pedido:",
    "",
    `> ${lead.summary.replace(/\n+/g, "\n> ")}`,
    "",
    "Qual o melhor horário para conversarmos?",
    "",
    "Jean · JE4NDEV",
    "",
    `Referência: ${lead.leadId}`,
  ].join("\n");
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export default async function LeadsBoxPage({ params }: Props) {
  const { locale } = await params;
  if (locale !== "pt") notFound();

  const authorization = (await headers()).get("authorization") ?? "";
  const basic = authorization.startsWith("Basic ") ? Buffer.from(authorization.slice(6), "base64").toString("utf8") : "";
  const provided = authorization.startsWith("Bearer ")
    ? authorization.slice(7)
    : basic.includes(":") ? basic.slice(basic.indexOf(":") + 1) : "";
  // 404, not 403: an unauthenticated visitor gets no hint that this page exists.
  if (!adminKeyMatches(provided, process.env.PORTFOLIO_LEADS_ADMIN_KEY)) notFound();

  let leads: AdminLeadView[] = [];
  let failure = "";
  try {
    leads = await listLeadsForAdmin();
  } catch {
    failure = "Estado de leads indisponível neste ambiente (PORTFOLIO_LEADS_STATE_DIR, salt ou chave do proxy ausentes).";
  }

  const pendingEmail = leads.filter(lead => lead.emailNotification !== "sent").length;

  return (
    <main className={styles.box}>
      <header className={styles.head}>
        <p className={styles.eyebrow}>JE4NDEV · interno</p>
        <h1>Caixa de leads</h1>
        <p className={styles.meta}>
          {leads.length} lead{leads.length === 1 ? "" : "s"} no estado local · {pendingEmail} sem confirmação de e-mail · somente leitura
        </p>
      </header>

      {failure ? <p className={styles.warning}>{failure}</p> : null}
      {!failure && leads.length === 0 ? <p className={styles.empty}>Nenhum lead salvo ainda.</p> : null}

      <ol className={styles.list}>
        {leads.map(lead => {
          const href = replyHref(lead);
          return (
            <li key={lead.leadId} className={styles.item}>
              <div className={styles.itemHead}>
                <h2>{lead.name}</h2>
                <span className={styles.date}>{dateLabel(lead.createdAt)}</span>
              </div>
              <p className={styles.contacts}>
                <span>{lead.contactType === "email" ? "E-mail" : "WhatsApp"}: <a href={lead.contactType === "email" ? `mailto:${lead.contact}` : `https://wa.me/${lead.contact.replace(/\D/g, "")}`}>{lead.contact}</a></span>
                {lead.alternateContact ? <span>Alternativo: {lead.alternateContact}</span> : null}
              </p>
              <p className={styles.summary}>{lead.summary}</p>
              <p className={styles.facts}>
                <span>Origem: {lead.sourcePath}</span>
                <span>Idioma: {lead.locale}</span>
                <span>E-mail de aviso: {lead.emailNotification}{lead.emailNotification === "failed" && lead.emailAttempts ? ` (${lead.emailAttempts} tentativa${lead.emailAttempts === 1 ? "" : "s"})` : ""}</span>
                <span className={styles.uuid}>UUID: {lead.leadId}</span>
              </p>
              {href ? <a className={styles.reply} href={href}>Responder por e-mail</a> : <p className={styles.noReply}>Contato por WhatsApp: responda pelo aplicativo.</p>}
            </li>
          );
        })}
      </ol>
    </main>
  );
}
