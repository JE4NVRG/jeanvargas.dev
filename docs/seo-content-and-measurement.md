# Editorial and measurement brief: commercial portfolio

## Purpose and boundaries

Clarify the portfolio's commercial paths for websites, SaaS/internal systems, workflow automation and task-specific AI agents. This is a scope and measurement plan, not a ranking forecast. Do not claim that copy changes will cause indexing or rankings. Avoid fixed prices, delivery dates, guaranteed savings, invented client outcomes or search-volume figures. Publish only after the owner reviews evidence, wording and locale-specific routes.

## Current acquisition priority — 2026-10-01

Jean explicitly prefers attracting English-speaking clients. Keep service available in Portuguese and English for individuals and businesses, and prioritize the English commercial pages, Nora case and acquisition content. English is a language preference; no priority country has been chosen.

Use natural commercial language around custom websites, custom software, SaaS MVP development and personalized AI assistants. These are keyword hypotheses, not measured search-volume or ranking claims. A public Nora case should connect a working demonstration to scope, integrations, memory, privacy, maintenance and the next step for a prospective client.

The reviewed GitHub changes are now published: an English primary README with a linked Portuguese version, a real English production screenshot and a consistent repository description. Professional-profile changes beyond this repository have not been performed.

The authenticated Search Console review on 2026-10-01, with Web (text), 2026-06-29 through 2026-09-28 and pages containing `https://je4ndev.com/`, showed 93 impressions and one click for `/en`, versus 13 impressions and zero clicks for `/pt`. These are homepage URL observations, not visitor-country totals. Segment future reporting by landing-page language and country separately.

Review the English conversion journey: explicitly mention English-language service; offer an email contact path before Nora registration and in error states while preserving the existing chat-entry requirements; localize contact placeholders and explain international phone format. The English onboarding already leaves the calling code blank rather than assuming a country.

Retain `/en` and `/pt`, self-canonicals, reciprocal hreflang and an explicit language switch. This direction does not authorize publication, changing the default locale, creating regional versions or selecting a target country.

## Published acquisition changes — 2026-10-01

Jean authorized the recommended implementation. Production now serves build `1w4zFhuVFlqj5mue5Yb5s`: English commercial copy and five service offers, email before Nora registration, international placeholders, a call-request email draft, and a bilingual public Nora case at `/en/projects/nora` and `/pt/projects/nora`. Portuguese service and existing registration requirements remain available. Main application commit: `510245a`; README screenshot commit: `ae13d12`.

Local Linux gates passed with 291 tests. Public page metadata, CSS and case-image hashes, and the 48-URL sitemap matched the packaged candidate. Desktop and 320-pixel production review confirmed the case, Nora opening and empty onboarding fields, with no live lead submission or model call in this validation. Receipts and captures are in `F:/JE4NDEV-QA/portfolio-readiness/`.

Google Search Console's live test found the English Nora case accessible and eligible for indexing. The indexing request was accepted into its crawl queue on 2026-10-01; this is not evidence of indexing or ranking. Keep the existing filtered baseline and compare equivalent periods after processing. Bing was not reviewed in this delivery. Next work should connect observed English search queries and actual received contacts to useful, evidence-backed service content; do not invent client outcomes or assume visitor country from page language.

## Evidence available in this repository

Use current project records as starting points, not implied client testimonials:

- `src/data/projects.ts`: ArchScene is a live public beta; its record describes a SketchUp-to-render workflow, visible credits and public pricing/changelog. FullCommerce360 has a live public site and sanitized demonstration; its record explicitly says the demo does not prove seller volume or revenue. URLPivot has a public product surface and temporary demo, not customer-volume proof. NexPanel's public surface and dashboard capture are described as reviewed, with private customer records withheld.
- Hermes Agentes is an in-house agent-operations laboratory with restricted/private proof, not a customer case. OpenClaw Gateway also has restricted demo proof. Label both accordingly; do not claim broad customer deployment.
- Arremata Radar is marked archived, and its current description says the public deployment was paused. Do not present it as an available live product.

Before using any case in an article, recheck its current `status`, `proofLevel`, `links`, `shortDescription`, `deliveryRecord` and asset-review note. Quote only what those records support and preserve limitations.

## Original guide outline

**Working title:** When should a business use an AI agent instead of a simple automation?

**Audience:** An operator or product owner deciding how to improve one recurring workflow, not a reader shopping for AI in the abstract.

1. **Start with the task, not the technology.** Describe one repeated task, its trigger, input, expected output, exception paths and accountable owner. Show how a small example can be mapped without claiming a measured saving.
2. **Establish the deterministic baseline.** Explain when a fixed rule, API integration or scheduled automation is sufficient: inputs and decisions are stable, and the same conditions should produce the same result.
3. **Identify where interpretation is needed.** An agent may be worth evaluating when the task needs context across documents or tools, variable language, or several bounded steps. It still needs a defined goal, allowed tools and a clear stop condition.
4. **Compare the options.** A simple table: input variability, need for interpretation, integrations, exception handling, review, operating complexity and third-party usage costs. Avoid universal claims that agents are better.
5. **Walk through one evidence-backed example.** Use a repository case only as an illustration of a workflow capability. For example, FullCommerce360's public record describes research, offer preparation and human review before publishing; explicitly distinguish that product evidence from any promised client result.
6. **Define access and operating boundaries.** Record environment ownership, data that may leave it, model provider, tool permissions, human approvals, logs, retention, credential transfer/revocation, external recurring charges and who maintains the system. Private hosting and a locally hosted model are separate choices.
7. **Offer a small evaluation checklist.** Ask whether the workflow is frequent, costly to handle manually, sufficiently understood, measurable, reversible and owned by a person. Recommend rules or a simple integration if they solve it with less complexity.
8. **Close with a useful next step.** Invite the reader to describe the task, current tools and exceptions through the existing contact channels. No automatic message sending and no promise of a specific result.

Editorial safeguards: write one genuinely useful guide, reviewed by a person with implementation context. Cite first-party product evidence and date-sensitive details. Do not spin up templated AI pages, repeat keywords, fabricate benchmarks, or turn private lab work into customer proof. Keep PT-BR and EN versions idiomatic and separately reviewed.

## Weekly measurement routine

### Verified starting point supplied by the parent

The parent reports that individual URL inspection currently confirms PT SaaS, PT automations and PT ArchScene are indexed. Do not repeat an older aggregate exclusion report for those URLs as current. The PT homepage passed Google's live test and its indexing request was acknowledged; acknowledgement is not evidence of indexing. GestãoML PT still has Google's canonical set to EN and needs separate owner review.

For the main-host URL-filtered baseline, 2026-06-21 through 2026-09-20: 3 clicks, 241 impressions, 1.2% CTR and 6.8 average position. PT segment: 1 click, 29 impressions, 3.4% CTR and 5.7 average position. EN segment: 2 clicks, 209 impressions, 1.0% CTR and 6.9 average position. These PT/EN figures are a split of the stated URL-filtered view. Do not compare 241 URL-filtered impressions to the 209 property-level figure as growth: those are different aggregations. Attribute this baseline to the parent-provided verified report; it was not independently fetched in this implementation task.

### 1. Freeze a baseline before interpreting change

Export or record the available Google Search Console and first-party analytics data for the main host `je4ndev.com` and each relevant subdomain separately. Keep property/host identity visible; do not merge subdomains into the main-host total. Record the date range, timezone, source, filters and export timestamp. Compare equivalent full weeks and note outages, releases, tracking changes and seasonality. There is no assumed baseline value or target in this brief.

### 2. Search visibility (GSC)

For the main host and each subdomain, review weekly:

- Search type and date range, then segment by query, page, country, device and search appearance where available.
- Branded versus non-brand query groups. Document the exact query classification rule; keep ambiguous queries separate instead of silently reclassifying them.
- Clicks, impressions, CTR and average position together. Treat position as a diagnostic, not a business outcome.
- Indexing status for the homepage, all ten service URLs and the important project/case URLs. Track URL inspection status and last observed crawl/index state only when actually checked. Do not treat a submitted indexing request as proof of indexing.
- Localized PT and EN service pages separately, including their canonical/alternate destination and any unexpected duplicate or excluded URL.

Use the GSC property and query/page data actually available to the owner. This brief does not assert API access, automate GSC, or promise that any page is indexed.

### 3. First-party contact intent and business outcome

The code currently labels lead links with `data-analytics-event="lead-cta-click"`; `src/components/analytics/portfolio-analytics.tsx` resolves those links to `whatsapp-click` for `wa.me` and `email-click` for `mailto:`. It also emits `portfolio-page-view`, `portfolio-scroll-depth` at 50/75/90%, and `portfolio-engaged-30s`. These are click/engagement events, not proof that a message was sent, received, qualified or converted. Confirm the deployed event pipeline and consent/data handling before relying on it.

Weekly, report organic landing sessions (where analytics can substantiate source), service-page visits and organic WhatsApp/email clicks by locale, page and CTA. Keep paid/referral/direct traffic out of the organic segment. Separately reconcile actual inbound messages/emails with a human-reviewed count of received leads and qualified leads, using an agreed qualification definition and privacy-minimizing records. Do not infer a received lead from a click, or a qualified lead from a page view. Do not invent a conversion event that the current source does not emit.

### 4. Short weekly record

For each host/property, record: date range; source and filters; locale/country/device; non-brand query/page observations; important-URL index state; organic landing and contact-click counts if available; actual received and qualified contacts from human reconciliation; tracking gaps; relevant site changes; one next action. Include data availability and uncertainty alongside every number. Diagnose tracking before proposing spend or claiming lift.
