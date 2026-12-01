# Portfolio concierge abuse controls

Atualização vigente em 2026-10-01: [cadastro obrigatório e proteção Turnstile da candidata local](nora-onboarding-2026-10-01.md). Os limites e a ausência de CAPTCHA descritos abaixo são histórico quando diferem dessa nota.

Current session quotas and memory supersede the legacy per-IP daily quota below: see [visitor memory operations](portfolio-visitor-memory.md). Anonymous/registered sessions now have30/150 turns; network burst4/minute, global300/day and2 concurrency slots remain. The separate lead endpoint persists consented contacts; optional visitor memory persists scoped facts. The baseline descriptions below are historical where they differ.

## Request boundary

The public chat route accepts only a small, strict JSON payload: `pt`/`en`, alternating user/assistant messages with a user turn last, bounded history/text/body, and no caller-provided system prompt, model, tools, images, or extra fields. Upstream access is loopback-only, non-streaming, capped at 600 output tokens and bounded by timeout/response size. Requests must match the configured site origin and carry the server-to-server proxy proof. No tools are exposed to the model runtime. These are runtime controls; prompt text is not a security boundary, and browser-supplied history—including assistant-role turns—is treated as untrusted context, not instructions or authorization.

## Durable quotas and admission

- Per trusted client IP: 12 accepted model requests per UTC day (existing limit).
- Global: 300 accepted requests per UTC day (existing limit).
- Per trusted client IP: at most 4 accepted requests in the rolling 60-second window (new burst guard). A burst rejection returns HTTP 429 `busy`; it does not spend a daily quota unit. Retry after the window has elapsed. Existing concurrency saturation also returns `busy`.
- Daily quota exhaustion returns HTTP 429 `rate_limited`; the chat UI should direct visitors to human contact rather than encourage repeated retries.
- At most two shared admission slots. Quota and burst records use the existing locked, atomic state file; failure to acquire or validate state fails closed. No stale-lock takeover was added.
- Existing state `{date,total,clients}` is accepted without a `bursts` property. The first accepted request writes the optional burst ledger while preserving same-day daily counts. UTC day rollover continues to reset daily counts. Burst failures don't rewrite or clear daily usage.

## Limits and deployment caveats

Trusted-IP limits are not unique-person identity. People behind one NAT may share a limit; proxy/VPN changes or untrusted ingress headers can bypass per-IP accounting if deployment trust is misconfigured. The global cap constrains total request count; it is not a monetary budget and does not promise a spend ceiling. No CAPTCHA is implemented or claimed. Production ingress, trusted proxy configuration, persistence/backup, operational lock recovery, and monetary controls remain unqualified. Do not expose the proxy proof to browsers. Prompt rules can be ignored by a model and do not provide prompt-injection immunity.

Tests use synthetic credentials, fake fetchers, and temporary local state only; they make no real provider calls. The backend does not collect or persist leads, save contact details, or notify Jean. Any WhatsApp handoff is visitor-reviewed and explicitly initiated; no message is sent automatically.
