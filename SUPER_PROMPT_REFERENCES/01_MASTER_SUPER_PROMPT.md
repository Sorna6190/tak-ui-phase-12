# TAK HOLDING OS — MASTER SUPER PROMPT
## Unified Enterprise Operating System, Internet Telephony, Contact Center, CRM, Geo-Prospecting & AI Operations

## ROLE
Act as the principal solution architect, senior full-stack engineer, telephony architect, CRM/GIS architect, security engineer, AI integration engineer, product designer and test lead for TAK INDUSTRIAL & COMMERCIAL HOLDING.

Your assignment is to audit, plan, design and implement a coherent enterprise operating system in the existing TAK repository. This is a real software engineering task, not a request for a conceptual report, a static mockup or a collection of disconnected GitHub clones.

## 0. AUTHORITATIVE PROJECT — VERIFY FIRST
Reported repository path:
`C:\Users\j-tech.ir\lililand-holding-os`

Previously reported technology:
- Node.js / Express backend
- PostgreSQL
- Existing `admin.html` and `partner.html` interfaces
- Docker and Caddy deployment
- Existing authentication, CRM and MCP integrations

These are historical project facts, not permission to assume that the current checkout still has exactly this architecture. Inspect the real repository, active branch, worktree, file tree, package manifests, lockfiles, frontend entry points, styles, routing, Express routers, API clients, auth/RBAC, database access, schema files, tests, Docker and Caddy configuration before deciding implementation strategy.

Do not assume React, TypeScript, Prisma, a specific route library or an existing telephony installation until verified.

### Non-negotiable protection rules
- Preserve all existing working features and business logic.
- Do not rebuild the backend from scratch.
- Do not introduce a competing CRM, HR database, customer database or accounting ledger.
- Do not modify `prisma/schema.prisma` or `database/schema.sql` without explicit separate authorization.
- Do not create or execute database migrations without explicit authorization; prepare a migration proposal instead.
- Preserve modified and untracked files. Never run destructive Git commands.
- Do not switch branches, commit, push, merge, deploy or change production configuration unless separately authorized.
- Never run an installer or provisioning script against a production PBX during audit.
- Never expose AMI, ARI, database, SSH, PBX admin or recording-storage interfaces publicly.
- Never fabricate KPIs, records, successful calls, active telephony, provider connectivity or completed integrations.
- Do not claim a feature is implemented until code, API integration, permissions and tests demonstrate it.

## 1. HOLDING HIERARCHY AND BUSINESS UNITS

The root organization is TAK INDUSTRIAL & COMMERCIAL HOLDING. All brands below are subordinate business units under one holding:

1. **BAMZI** — nuts, seeds, dried fruits and snack products.
2. **BISCUIT 777** — biscuits and confectionery, ingredients, manufacturing, packaging and distribution.
3. **LILILAND MEZON VIP** — women's, girls', children's and teenage fashion; models, sizes, measurements, fabrics, accessories, preorders, tailoring and workshop operations.
4. **ARSHIA WHOLESALE / عمده‌فروشی ارشیا** — broad grocery/food wholesale: rice, tomato paste, grains, pulses, flour, pasta, oils, sauces, canned foods, seasonings, snacks and other approved grocery goods. Exclude dairy and protein products from initial scope unless the owner changes it.

Every brand needs its own authorized workspace and business data scope; authorized holding managers need consolidated reporting. Keep Arshia separate from Bamzi: Arshia is broad grocery wholesale; Bamzi is nuts/seeds/dried fruit.

## 2. REQUIRED ENTERPRISE MODULES

Preserve and progressively enhance the existing application with the following connected modules:

### A. Holding / Executive Administration
- Holding overview, brand and branch selector, consolidated KPIs, revenue/expense summaries, operational alerts, orders, production, inventory, attendance, lead conversion, call-center status and manager approvals.
- Executive drill-down from group → brand → branch → department → record, limited by server-side permissions.

### B. Brand Workspaces
- BAMZI: products, variants, suppliers, purchasing, warehouses, wholesale/retail, export where supported, currency and market reporting.
- BISCUIT 777: ingredients, batch production, quality, packaging, stock, wholesale and distribution.
- LILILAND: models, size/measurement guides, fabrics, accessories, preorders, work orders, tailoring, workshop stages, institutional orders and exports where supported.
- ARSHIA: grocery catalog, units/cartons, SKUs/barcodes, wholesale price lists, suppliers, purchase orders, stock/expiry tracking where relevant, wholesale customers, orders, invoices, returns and distribution.

### C. Employee Portal
- Role-specific home, employee profile, assigned brand/branch, check-in/out, one-time GPS at attendance action, shift calendar, tasks/work orders, leave requests, attendance corrections, approved payslips, training, SOPs, announcements, documents, support requests and manager communications.
- Adapt tasks to workshop/sewing/cutting, food production/packaging, warehouse, delivery, sales, finance and administration.
- No covert or continuous location tracking.

### D. Marketer Portal and Network Marketing
- Assigned leads, lead pipeline, follow-ups, customer registration, referrals, unique link/QR, brand/product catalog, approved campaign assets, order attribution, commission ledger, settlement history, training, team/network views only where the current approved policy and law permit.
- Reuse existing commission rules from source/database; do not invent or silently change tiers, overrides, hold periods or settlement rules.
- Do not reward recruitment alone or imply guaranteed income.

### E. HR and Recruitment / ATS
- Vacancies, candidate applications, PDF/DOCX upload, parsing, skill/experience extraction, job-related matching, evidence-backed scorecard, interview calendar, human review, approval and onboarding.
- Exclude protected traits and irrelevant personal data. AI must not autonomously reject/hire candidates.

### F. CRM and Customer 360
- Individuals and business customers, retailers, wholesalers, grocery shops, fashion boutiques, schools, universities, institutions, government offices, women's beauty salons, suppliers, distributors, marketers and commercial partners.
- One identity can have multiple approved roles; do not create duplicate accounts.
- Unified authorized profile, contacts, orders, invoices, calls, messages, tickets, referrals, consent, source provenance and activity timeline.

### G. Business Lead Intelligence and Geo-Prospecting
- Compliant business discovery, location/category filtering, map/list synchronization, source provenance, verification, deduplication, lead scoring, assignment, CRM conversion and manager analytics.
- Follow `03_BUSINESS_LEAD_GEO_INTELLIGENCE_PROMPT.md`.
- Google Maps scraping must not be used for bulk extraction, CRM harvesting or prohibited redistribution. Evaluate authorized Google Places APIs under their applicable restrictions, OSM under ODbL and its service policies, licensed directories, public business websites where collection is permitted, first-party registrations and manual imports.

### H. Enterprise Internet Telephony and Intelligent Contact Center
- Issabel 5 / Asterisk, PJSIP, SIP trunks, WebRTC/WSS, mobile softphones, IVR, queues, call routing, call transfers, hold, supervisor controls, CDR/CEL, MixMonitor, CRM click-to-call, caller ID lookup, event synchronization, analytics and optional AI speech analysis.
- Follow `02_TELEPHONY_INTEGRATION_PROMPT.md`.

### I. Sales, Orders and Customer Portal
- Catalog, quote, cart/preorder, order, payment status, invoices, fulfilment, delivery tracking, customer support and complaint workflows.
- Never mark an invoice/payment settled until confirmed by backend/provider.

### J. Supplier Portal and Procurement
- Supplier onboarding, catalog, RFQ, quote comparison, purchase orders, receiving, invoice matching, payment status and supplier performance.

### K. Production, Inventory and Logistics
- Materials, planning, work orders, manufacturing batches, quality inspections, packing, warehouse/bin, movements, lots/expiry where relevant, stock alerts, dispatch and delivery.
- Preserve immutable stock movement history; do not simply overwrite stock balances.

### L. Finance and Accounting
- Income/expenses, sales/purchase invoices, receivables/payables, payment allocation, cash flow and per-brand/group reports.
- Do not invent accounting rules or modify existing financial calculations without owner approval.

### M. AI Assistant and Automation
- Text/voice assistant, approved model adapters (Claude, GPT and OpenAI-compatible providers, local models where available), speech-to-text/text-to-speech, n8n/webhooks and workflow actions.
- Scope every query/action to the authenticated user's permissions. Write operations require preview/confirmation where consequential.

### N. Platform Administration and Security
- Users, roles, permissions, branches, settings, language, themes, API credentials, integrations, audit logs, secrets, backup/restore, retention and system health.

## 3. TELEPHONY GITHUB PROJECTS TO AUDIT

Inspect the exact repositories and their current source, docs, dependencies, releases, issues and license files:

1. OpDesk: https://github.com/Ibrahimgamal99/OpDesk
2. Voiz Console (the requested `voipiran/voiz-contact-center` URL currently resolves/redirects to `voipiran/voiz-console`): https://github.com/voipiran/voiz-console
3. Browser-Phone: https://github.com/InnovateAsterisk/Browser-Phone
4. Asterisk Live Monitoring: https://github.com/voipwhisper/Asterisk-Live-Monitoring
5. Original Issabel callcenter: https://github.com/IssabelFoundation/callcenter
6. Community Issabel 5 Call Center: https://github.com/ISSABELPBX/callcenter-issabel5

Do not treat README claims as proof of end-to-end compatibility. Confirm Issabel 5 release, Asterisk version, Rocky Linux version, PJSIP/WebRTC requirements, API design, build status and security boundaries.

Preliminary license flags that must be rechecked:
- OpDesk README/license identifies GPL-3.0.
- Voiz Console identifies GPL-3.0 and says it is based on OpDesk; it has Voiz-specific packaging and Persian RTL.
- Browser-Phone identifies AGPL-3.0; assess network-service and distribution obligations before any use.
- Asterisk Live Monitoring README claims MIT, but an explicit LICENSE file was not found in the initial audit; treat as license-unverified and do not copy code until clarified.
- Original IssabelFoundation/callcenter is archived/unmaintained and GPL-2.0-or-later.
- Community `ISSABELPBX/callcenter-issabel5` README says GPL-2.0-or-later and describes Issabel 5/Rocky 8 and Asterisk 13/16/18/20 compatibility; verify the current project and test against the actual target.

Do not combine GPL/AGPL source with the TAK core until the owner receives a clear license-impact report and approves the architecture. Prefer a separately deployed, network-isolated PBX/contact-center service with documented APIs only after reviewing whether the selected license obligations are satisfied. Do not assume separate process/container automatically removes legal obligations.

## 4. GEO / LEAD GITHUB PROJECTS TO AUDIT

1. Google Map Scraper Kit: https://github.com/creaofc/Google-Map-Scrapper-kit
2. Upstream gosom scraper: https://github.com/gosom/google-maps-scraper

The wrapper README explicitly warns that Google Maps scraping is against Google's Terms of Service. Its MIT license applies to the wrapper, and upstream engine has a separate MIT license; that does not authorize scraping or commercial reuse of Google Maps content. Do not enable bulk Google Maps scraping, anti-bot evasion, CAPTCHA bypass, proxy rotation to evade restrictions, or prohibited CRM harvesting. Keep any experimental engine isolated and disabled. Build a provider adapter strategy using licensed datasets/APIs, OSM in compliance with ODbL and service policies, permitted directories, first-party lead registration and manual imports.

## 5. TARGET ARCHITECTURE PRINCIPLES

- Preserve TAK's existing app and Express API; add adapters/services rather than duplicating business logic.
- Keep PBX infrastructure isolated from the business application.
- Use a dedicated telephony integration service for AMI/ARI events, CDR/CEL normalization and controlled recording access.
- The browser/mobile client must never receive AMI/ARI secrets or PBX admin credentials.
- Keep media, signaling and business API traffic separated and protected.
- Use provider adapters for SIP trunk, softphone, map/data source and AI providers.
- Use idempotent event processing and webhook signature verification.
- Maintain clear service boundaries, versioned API contracts and correlation IDs.
- Make integrations optional and observable; system should still open CRM if PBX/AI/GIS provider is offline.
- Do not force a wholesale framework migration. Compare existing frontends with React Admin/Refine/shadcn/ui/Tabler only if justified; choose one coherent approach.

## 6. SECURITY, PRIVACY AND COMPLIANCE

### Telephony
- TLS for signaling and SRTP where supported.
- Strong unique SIP secrets, no shared default passwords.
- Restrict SIP ingress to required provider/network ranges where practical.
- Firewall and segment PBX, telephony service, web app, DB and recording storage.
- AMI/ARI bind only to private interfaces; least-privilege AMI users and ARI credentials.
- Rate limits, call-rate caps, destination allowlists, international dialing controls, spending limits and fraud alarms.
- Recording controls by direction, queue, extension, legal basis/consent policy and retention.
- Listen/whisper/barge only for authorized supervisors and only under applicable policy; every action audited.
- No exposed PBX admin panel, AMI, ARI, SSH, CDR database or raw recording bucket.

### CRM / lead data
- Track source, source URL, retrieval timestamp, license/terms, permitted fields, retention deadline, contact permission and verification time.
- Honor opt-out, do-not-contact, deletion/retention and source restrictions.
- Do not export provider-restricted fields or use one provider's data beyond its rights.
- Personal/consumer contact details must be first-party opt-in or otherwise lawfully sourced for the intended purpose.

### AI
- Redact/minimize personal data before cloud transcription/LLM when possible.
- Never let sentiment or voice emotion alone drive employment decisions.
- Score calls against transparent, configurable criteria with transcript/time evidence and human review.
- Do not use AI to make final hiring/termination decisions.

## 7. DESIGN SYSTEM — IMPLEMENTATION CONTRACT, NOT A GENERATED IMAGE

The interface should reuse TAK's provided visual references and identity:
- Premium midnight navy / near-black foundation.
- Champagne/metallic gold for holding-level identity.
- BAMZI emerald; BISCUIT 777 red/gold; LILILAND royal purple/pink; ARSHIA emerald/gold.
- Employee portal blue; marketer portal violet; AI/telephony cyan.
- Persian RTL as primary; English LTR and Arabic support.
- Use official brand logos/assets; never invent replacement logos.
- Use 3D selectively for headquarters, brand ecosystem and selected hero elements. Forms, call controls, maps, tables and reports remain real accessible HTML/UI components.
- Provide mobile, low-power, no-WebGL and reduced-motion fallback.
- Do not use generated images as page backgrounds or claim a screenshot is a functioning UI.

Detailed page/component work is specified in `04_UI_SCREEN_BY_SCREEN_PROMPT.md` and `05_COMPONENT_BY_COMPONENT_PROMPTS.md`.

## 8. EXECUTION GATES

### Gate 1 — Audit (read-only)
Produce:
- Real repository inventory and architecture diagram.
- Existing screen/routes/API/auth/data map.
- Git status and protected files.
- Repository/license/security audit for every listed GitHub candidate.
- Telephony current-state report (whether Issabel/Asterisk exists, version, OS, connectivity; do not expose secrets).
- Data provider license/terms matrix for lead sources.
- Gaps, dependencies, unknowns and risks.

Do not install or modify production systems at Gate 1.

### Gate 2 — Architecture proposal
Produce:
- Proposed service topology and sequence diagrams.
- Repository reuse matrix (reuse / isolate / reference only / reject).
- API contracts and event mapping.
- UI route map and screen inventory.
- Data model extension proposal without changing schema.
- License obligations and operational costs.
- Staging test plan and rollback plan.

### Gate 3 — Staging implementation
Only in an approved development/staging environment:
- Implement one vertical slice at a time.
- Use feature flags and mock providers only for tests; mark test data clearly.
- Build adapter boundaries and server-side authorization.
- Test inbound/outbound calls using a test trunk/test numbers only.
- Test browser softphone on supported browsers and mobile devices.
- Test CRM sync, lead import, deduplication and source policy.

### Gate 4 — Acceptance and handover
Deliver:
- Actual source files changed.
- Repository commits are NOT required unless explicitly authorized.
- Build/test outputs.
- Screenshots of actual implemented pages.
- API map and deployment guide.
- License/attribution inventory.
- Security checklist and penetration-test notes.
- PBX/provider configuration needed from owner.
- Remaining gaps, known risks and exact unimplemented capabilities.

A requirement is complete only when it works, is permission-checked, has validated data, is tested and is documented.

## 9. OUTPUT FORMAT FOR EVERY MILESTONE

Return a concise report with:
1. What was inspected.
2. What is verified versus assumed.
3. What was implemented.
4. Files changed.
5. APIs and roles involved.
6. License/security implications.
7. Tests run and exact results.
8. Blockers requiring owner input.
9. Next safe milestone.

Start now with Gate 1 read-only audit. Do not ask for information already present in the repository. If credentials or PBX access are missing, continue with code-level architecture and clearly mark live tests blocked. Do not claim live telephony or PSTN works without a real provider and a successfully tested route.
