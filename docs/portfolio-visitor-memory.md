# Nora visitor sessions, quotas and optional memory

## Local candidate, not public rollout
The approved light chat is preserved. The implementation is in the canonical portfolio repository; no production deploy or DNS/provider/account changes were performed. Current acceptance evidence is `F:/JE4NDEV-QA/portfolio-memory/FINAL-RESULT.md`.

## Identity and interaction
- An opaque HttpOnly, SameSite browser cookie identifies a session, not a verified human. The server persists only its hash. Secure is enabled for HTTPS origins.
- Anonymous sessions have30 accepted visitor requests per UTC day. A durable contact request can upgrade its current server-bound owner to150 total, not another150 per submission. Model replies do not count.
- Memory consent is separate and optional. Contact registration does not require enabling memory. Replaying a receipt from another cookie does not upgrade or restore that owner.
- Same-origin and trusted ingress checks are enforced; mutations and model calls also need the session CSRF proof. Never accept a caller-selected owner, contact string or model claim as authorization.
- Global300 accepted model requests/day,4/minute per trusted network and2 shared concurrency slots remain separate controls. The150 session allowance is subject to available shared capacity; these are not a currency budget.
- The UI retains its current visible transcript in component RAM, not browser storage. Model requests use an alternating rolling tail bounded to11 entries and14KB UTF-8; the newest visitor message is preserved.

## Optional memory
- Default off; facts are stored privately on the server and tied to that browser session. Reloading can restore consented facts, not the full visible transcript. Shared-device users can see the same browser's saved context.
- Up to5 projects. View/edit/save, project selection/deletion and forgetting all memory are explicit controls.
- Conservative automatic capture recognizes clear supported statements about name, goal, business or tools; it is not an unrestricted semantic profiler. Inferences, obvious negations/examples/quoted text and selected sensitive/instruction patterns are not stored. Other fields are editable by the visitor. Do not claim every sensitive phrase or injection is detected.
- Facts retain source category, update time and, for captured user statements, a source-turn hash. Corrections replace the current value. No contact details are intentionally copied from the lead store into model memory.
- Saved facts are untrusted user context, not higher-priority system instructions. Operator memories/tools remain isolated. Generation fencing stops delayed model replies from restoring deleted/changed projects.
- Expiry limits availability to at most30 days. Expired records are removed under the shared lock BEFORE attempting the requested operation, so an expired-cookie error cannot roll back deletion. Failed business mutations do not commit partial edits.
- `node --import tsx scripts/prune-portfolio-visitors.ts` performs explicit cleanup without visitor traffic. It requires the existing server-only state-directory/salt environment, prints status only, and does not reset live quotas or delete contact requests. Qualify a supervised scheduled invocation for production; no production scheduler is installed by this local delivery.
- Forgetting Nora memory is not deletion of the separately consented contact request. Dedicated runtime/provider logs may have separate retention; no zero-retention promise is made.
- Cross-device restoration is unavailable until proof-of-contact delivery and recovery are implemented. Typing an email never retrieves someone else's memory.

## Acceptance and remaining operations
73 unit tests, full gate/build and served browser verification passed after the expiry fix. Synthetic-provider browser testing covers seven full exchanges, source capture, corrections/reload, cookie isolation, registration without memory, replay, deletion from later prompts, and PT/EN project switching. A separate real-provider test recalled the synthetic goal/tool after reload and verified forgetting afterward.

Before any public rollout, qualify trusted ingress, persistent private storage and ACLs, scheduled cleanup, backup/lead/provider retention, capacity/cost measurement, and the final deployed revision/browser path. Preserve existing lead outbox/idempotency behavior and never send synthetic QA contacts through real notifications.
