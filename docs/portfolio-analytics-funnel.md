# Portfolio analytics: Nora funnel slice

## Events

These are first-party events sent through the existing `POST /api/analytics` validator and persistence pipeline. They reuse the current pathname/page context, locale, source, medium, campaign/content, landing path, and referrer-host attribution. New event names are `nora-open`, `nora-conversation-response`, `nora-contact-form-open`, `nora-lead-saved`, and `nora-lead-delivered`.

- `nora-open`: Nora launcher activated (once per mounted page instance).
- `nora-conversation-response`: first successful assistant response accepted by the UI (`response.ok` and a string response body); typed text is never sent.
- `nora-contact-form-open`: user opens the human-contact form.
- `nora-lead-saved`: UI received and parsed a successful saved receipt, with consent. Pending or unconfirmed notification does not undo that saved receipt.
- `nora-lead-delivered`: UI received a receipt whose notification is explicitly `sent`. This is a UI-observed receipt, not an authoritative business-delivery count. `pending`, `unconfirmed`, errors, and missing receipts do not count as delivered.

Caller event keys and request/lead identifiers exist only in component memory for deduplication and are not included in event payloads. Repeated receipt polls, retry responses, and rerenders for the same request are deduplicated. The existing strict schema accepts only declared event dimensions; it has no chat, name, contact, lead-ID, request-ID, or session-ID field.

## QA exclusion

Append `?analytics_exclude=1` to a localhost or owned production test URL to suppress all browser analytics events in that tab. A sessionStorage preference preserves exclusion across internal navigation and reloads; when storage is unavailable it survives within the mounted analytics component. Load `?analytics_exclude=0` to resume analytics explicitly, or close the QA tab. No identifier or query string is transmitted. This is an explicit test exclusion, not a synthetic-lead workflow; production lead tests require a separately scoped synthetic verification.

Example: `http://localhost:3000/pt?analytics_exclude=1`

## Privacy and compatibility notes

Existing allowlisted UTM/referrer attribution and report dimensions are unchanged. Other arbitrary query parameters are not included. WhatsApp destination paths are intentionally omitted because a `wa.me/<number>` path can contain a recipient; channel and host remain. Existing CTA label collection remains for compatibility, so token sanitization is not represented as a guarantee that arbitrary strings are free of personal information. The server-side weekly funnel continues to count its existing lead-click events only; these Nora events are additional observability and do not change business lead-state reporting.

## Verification

Focused local coverage lives in `src/data/analytics-funnel.test.ts`; run it with `npx tsx --test src/data/analytics-funnel.test.ts`. The existing analytics suite is `npm run test:analytics`. Targeted lint: `npx eslint src/components/analytics/portfolio-analytics.tsx src/lib/analytics/schema.ts src/lib/analytics/funnel.ts src/components/concierge/portfolio-concierge.tsx src/components/concierge/lead-capture.tsx src/data/analytics-funnel.test.ts`.
