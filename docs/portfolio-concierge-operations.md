# Portfolio concierge operations

## Estado vigente da produção — 2026-10-01

Site publicado e jornada pública verificada. Fonte operacional atual: [Nora, Google Sheets e memória](nora-sheets-memory.md), incluindo build `6OpANfmXtFQY8J_1IlOi3`, 291 testes aprovados, Turnstile real, inferência, fila sincronizada e rollback preservado. Serviços e timers estão ativos, e o agente dedicado está habilitado no boot. As seções seguintes preservam o histórico anterior à publicação; valores antigos não substituem a configuração e os recibos atuais.

## Histórico da preparação

Próxima candidata: [personagem, resumo para Google Sheets e memória recuperável](nora-sheets-memory.md). A criação da planilha não confirma sincronização ativa nem publicação do site; esses aceites estão registrados separadamente.

Atualização vigente em 2026-10-01: [cadastro, Turnstile, modelo e evidência da candidata local](nora-onboarding-2026-10-01.md). Os limites e o provedor descritos abaixo são histórico quando diferem dessa nota.

Current visitor-session, memory and30/150 quota operations: [portfolio-visitor-memory.md](portfolio-visitor-memory.md). Chat visual is approved; public release is still not authorized. The36-test/12-per-IP baseline and pre-lead description below predate that integration; current validation is recorded in the linked operations note.

## Current acceptance boundary

The candidate has exercised local browser → trusted local proxy → Next → authenticated dedicated Hermes on the VPS → CommandCode → DeepSeek V4.1 Flash. It is a functioning LOCAL PREVIEW, not a production frontend release. Production remains on its prior revision; user visual acceptance and production ingress tests remain separate gates.

Canonical source: `F:/jeanvargas.dev`. Review/evidence: `F:/JE4NDEV-QA/portfolio-readiness`. Local entry: `http://127.0.0.1:3188/pt` and `/en` on Jean's Windows machine. Only use that proxy entry, not the internal Next port. The review runner holds dedicated bridge credentials only in memory, starts its owned SSH tunnel and Next process, and leaves unrelated services alone.

## Runtime

- Dedicated service: `je4ndev-portfolio-agent.service` on luna-vps; loopback `127.0.0.1:8658`.
- Dedicated state/workspace: `/var/lib/je4ndev-portfolio-agent`; separate from all operator profiles.
- Model: `deepseek/deepseek-v4.1-flash`, CommandCode OpenAI-compatible endpoint, custom provider on the installed VPS Hermes version.
- Runtime tools resolved empty, memory/profile injection disabled, fresh persona. Systemd masks the operator home and binds only runtime code read-only; project `.env` is masked by an empty `/dev/null` bind. No other profile credentials were cloned.
- Dedicated API bearer and bridge salt remain in root-only custody. Never print them, put them in command arguments/browser headers, commit them, or reuse the Sage gateway key. No provider secret belongs in the frontend.
- Service is a pilot, active but not enabled for startup until release acceptance. `/health`200 plus unauthenticated `/v1/models`401 were verified. Neither alone proves model readiness; live response proof is saved separately.

## Bridge configuration

`.env.example` lists required server-only names. Configure `HERMES_CONCIERGE_ORIGIN` explicitly to the intended public origin. The model endpoint must be an authenticated, trusted loopback URL. The backend validates strict text-only user/assistant history and constructs the public system context itself. Visitors cannot select model, tools, system prompts, files or runtime sessions.

The reverse proxy must overwrite, not append or pass through:
- `X-Real-IP`: authoritative peer IP, handling any trusted CDN hops correctly.
- `X-Concierge-Proxy`: a distinct server-only ingress proof matching `HERMES_CONCIERGE_PROXY_KEY`.

Never serve the Next backend port or the Hermes port on public interfaces. An arbitrary caller with forged origin/IP but no valid proxy proof must receive403 before model execution. Do not depend on CORS or an IP header alone for this trust boundary. Local review uses an HMAC-derived, purpose-specific ingress proof in memory; no secret is exposed to the page.

## Resource and privacy boundaries

- Body ≤16KiB, user text ≤1200 characters, bounded alternating history, response ≤64KiB, at most600 requested completion tokens.
- Body deadline5s, upstream deadline12s, at most2 concurrent model calls through shared exclusive-create admission files.
- Durable daily quotas:300 global requests and12 per client identifier. These are request caps, not a monetary budget or a guarantee of provider billing. No top-ups or purchases were made.
- Client quota identifiers are hashed from trusted IP plus dedicated salt. App quota state does not store raw IP or conversation content. Keep state outside webroot/source.
- Browser conversation is in component memory, resettable by the visitor, and not written to localStorage. The dedicated Hermes runtime may persist conversation/session records. The PT/EN privacy page discloses Hermes, CommandCode, model processing and possible server retention. Do not describe this as zero-retention or entirely local inference. Define concrete provider/runtime retention before any stricter promise.
- Portfolio analytics never receives chat content. WhatsApp is a prefilled visitor-reviewed message, not automatic sending or a verified received lead.

### Crash recovery

Quota and admission locks deliberately fail closed. They are not automatically stolen based on timestamps. If a bridge worker dies holding a slot, stop ALL bridge processes using that exact state directory; verify no request remains active; back up the owned quota/lock state; remove only the confirmed abandoned `concierge-active-*.lock` / `concierge-quota.json.lock` files; restart and verify admission. Never clear a possibly-live owner or reset quota to bypass provider/client limits. An unavailable assistant must keep the human contact path usable.

## Verification

`npm run gate` includes all analytics, project-curation, localized-path and concierge tests. `npm run build` is separate. Latest executed gate:36 tests passed, lint/typecheck clean, project schema/media audit0 gaps, build passed. Focused test doubles are synthetic and do not prove upstream inference.

Real UI scripts in the review folder:
- `verify-browser.cjs`: all28 project paths +6 localized service paths, locale toggles, six PT/EN viewport cases, loaded media/overflow/page-error checks.
- `verify-chat.cjs`: real PT/EN model roundtrips, WhatsApp handoff fields without sending, Escape/focus behavior, separately labelled synthetic error-and-edit recovery.
- `runtime-smoke.py`: private runtime liveness, authorization and real model behavior; runs with privileged credential resolution in place, not printed keys.

Independent Critic GPT-6 Sol passed changed-source risks for local preview in `CRITIC-FOLLOWUP.md`. This is not production acceptance.

## Before public rollout

1. Get visual acceptance of the actual candidate; preserve existing URLs and old deployment rollback.
2. Reconcile canonical source/commit and active production service revision; package only owned changes, preserving pre-existing AGENTS.md/CLAUDE.md.
3. Apply the production trusted proxy proof, explicit origin, loopback backend restriction, connection/body/request timeout and burst controls. Keep proxy secrets root-readable only.
4. Set durable quota directory permissions, inspect no public download path, and test cross-process concurrency and restart behavior without resetting daily usage.
5. Deploy the candidate to the intended service only; verify served revision, all changed routes and live browser conversation plus denial tests through the real public ingress.
6. Enable only the dedicated runtime service for boot after acceptance. Keep operator Hermes and unrelated apps untouched.
7. Verify public analytics/contact events without attributing a lead or revenue that was not received. Acquisition remains a separate workstream; this change does not create search traffic by itself.
