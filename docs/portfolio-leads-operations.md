# Portfolio lead capture operations

The lead endpoint is `POST /api/leads` and has no public listing/read route. Configure the web process with:

- `PORTFOLIO_LEADS_STATE_DIR`: required absolute private directory outside the application/webroot; writable by the service account. On POSIX it is forced to mode `0700` and must be owned by the current uid.
- `HERMES_CONCIERGE_ORIGIN`: exact public origin accepted by the proxy boundary (scheme/host/port).
- `HERMES_CONCIERGE_PROXY_KEY` and `HERMES_CONCIERGE_SALT`: independent high-entropy server-side values; proxy forwards a trusted `x-real-ip` and `x-concierge-proxy`. Do not expose either value to visitors or client bundles.

Accepted lead fields are `requestId` (UUID), `locale` (`pt`/`en`), `name` (1–100), `contactType` (`email`/`whatsapp`), `contact`, optional `alternateContact`, `summary` (10–1500), `sourcePath` (local `/pt` or `/en` path, max 256, no query/fragment), and literal `consent: true`. `alternateContact`, when supplied, must be the opposite channel (email for WhatsApp primary, or E.164 WhatsApp number for email primary); it is normalized and may be absent/blank. The visitor UI currently presents a masked WhatsApp fallback value as an optional alternate contact. Summary LF and CRLF line breaks are accepted (CRLF normalized to LF); other control characters are rejected. Unknown keys, invalid contact, body over 8 KiB and invalid origin/proxy are rejected. Success contains only `{leadId, saved:true, notification:"pending"|"sent"|"unconfirmed"}`. Limits are five/client/day and fifty/day globally; same-client exact UUID replay returns the original receipt without consuming quota, while any mismatch/other client conflicts.

State is `portfolio-leads.json`, atomically replaced from an exclusive temporary file. Raw IP is not persisted; client identity is a salted SHA-256 digest. A crash or corrupt state/lock fails closed. Never delete a lock while the service may still be running. After confirming every application/CLI process is stopped, an operator may inspect state and remove a stale `leads.lock` or `telegram-dispatch.lock`; preserve and reconcile any `ambiguous` notification manually before resetting it. There is no automatic retry of ambiguous Telegram sends.

## Telegram outbox

The one-shot `scripts/notify-portfolio-leads.ts` uses `PORTFOLIO_LEADS_TELEGRAM_CHAT_ID` (positive operator-only private chat ID). `dispatchOutbox` accepts an optional process-only token for a trusted caller; otherwise it requires `PORTFOLIO_LEADS_TELEGRAM_TOKEN_FILE` (private token file; POSIX permissions must be private). The CLI must not expose a token as an HTTP option; a parent CLI may pass a vaulted token directly in process memory. Never commit or pass a token on a command line. The notifier sends a bounded plain-text message only to the configured positive chat, disables previews, and marks sent only when Telegram confirms a positive message ID and the exact chat ID with `chat.type:"private"`; it stores that ID/chat as evidence. Explicit Telegram 429 (`ok:false`, `error_code:429`) leaves the lead queued until a bounded `retry_after` time (honored from response time; values above one day require review rather than an earlier clamped retry), after which a safe retry is allowed. Transport errors/timeouts and unmatched/non-private receipts remain `ambiguous` for owner reconciliation and are never blindly resent. State claim/finalize use the same `leads.lock` as submission; network I/O occurs outside that lock while `telegram-dispatch.lock` serializes dispatchers. Unit tests use synthetic Telegram transport. Parent integration separately verified actual automatic delivery of clearly marked test leads to the exact private chat; this is not a public deployment.

Parent/operator must wire its own approved timer or scheduler; the CLI itself runs once and does not create background jobs. Run from repository root with the project's TS runner, for example `npm exec -- tsx scripts/notify-portfolio-leads.ts`. Do not claim delivery until an operator confirms the message in the private target chat.

## Retention and recovery

`scripts/prune-portfolio-leads.ts` is a one-shot maintenance CLI. It defaults to a 90-day retention window; an operator may choose another bounded value with `--days N` (1–3650). For cutoff `now - N×24 hours`, the only eligible records are older than the cutoff and have `notification:"sent"` plus a structurally valid confirmed Telegram delivery receipt (positive message ID and positive numeric chat ID). A record exactly on the cutoff is retained. Pending, ambiguous, recent, and sent-without-valid-delivery records are preserved. Malformed state fails closed; it is not repaired or unlinked. The operation validates private storage/configuration, loads and validates the existing state, then atomically saves only if records were removed. It holds the same `leads.lock` as submissions for the entire read/modify/write, performs no network calls, and leaves daily quota counters unchanged. It does not prune visitor/conversation state, notification attempts, logs, backups, or any external Telegram data. Configure any timer only through the operator's separately approved scheduler; no background job is installed by this CLI. Run from repository root: `npm exec -- tsx scripts/prune-portfolio-leads.ts` or `npm exec -- tsx scripts/prune-portfolio-leads.ts --days 180`.

## Receipt and recovery semantics

An `unconfirmed` receipt means registration succeeded but Telegram delivery cannot be established; it is not equivalent to queued delivery. The UI preserves the original request ID and exact payload after uncertainty, including subsequent 409/403 responses. It never silently starts another operation to work around a changed-IP conflict. The operator can reconcile the private record; the visitor retains the WhatsApp alternative.

## Atendimento humano e correlação de canais

- Responsável pelo primeiro retorno: Jean. O aviso Telegram identifica responsável, resumo, contatos, referência visual e UUID completo. Entrega do aviso não marca o cliente como atendido.
- Meta interna sugerida: revisar os novos pedidos no próximo período de trabalho e combinar com o cliente o prazo do próximo passo. Não há SLA público prometido nem temporizador de resposta implementado.
- O UUID completo é a identidade do pedido. A referência curta `NORA-…` serve somente para leitura; prefixos podem colidir. Copiar protocolo copia o UUID completo, e nenhuma consulta pública por referência curta foi criada.
- Depois de registrar o formulário, o WhatsApp da mesma conversa inclui o UUID e a indicação de continuidade. Isso facilita ao responsável correlacionar os canais; não é deduplicação automática de mensagens recebidas no WhatsApp. Nova conversa limpa essa associação.
- A fila atual acompanha entrega da notificação, não etapas de negociação/atendimento. Respostas e combinações ficam no canal escolhido pelo cliente. Não apresentar esses estados como uma fila comercial automatizada ou dizer que o cliente já recebeu resposta.
- Não reenviar registros `ambiguous` sem reconciliação. Revisar pendências de notificação antes de tratar como lead novo.

## Test command

`npm exec -- tsx --test src/lib/leads/leads.test.ts` runs with isolated temporary filesystem state and synthetic-only Telegram credentials/transport. Never use production secrets or chat IDs in tests. Retention tests use synthetic state and a virtual clock; do not run the pruning CLI against production as a test.
