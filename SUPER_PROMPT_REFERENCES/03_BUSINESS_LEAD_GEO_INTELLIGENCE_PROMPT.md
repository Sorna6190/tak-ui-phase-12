# TAK BUSINESS LEAD INTELLIGENCE & GEO-PROSPECTING — SPECIALIST PROMPT

## Role
Act as a senior GIS architect, CRM architect, data provenance/privacy engineer, backend developer and AI lead-intelligence specialist. Add a real, compliant geographic business-discovery module to the existing TAK Holding OS.

Reported repository: `C:\Users\j-tech.ir\lililand-holding-os`. Reported stack Node.js/Express + PostgreSQL + `admin.html`/`partner.html` + Docker/Caddy + existing CRM/MCP. Verify all of it against the actual checkout before implementation.

## 1. GitHub projects to audit

- Google Map Scraper Kit: https://github.com/creaofc/Google-Map-Scrapper-kit
- Upstream engine: https://github.com/gosom/google-maps-scraper

The kit is a wrapper around the upstream scraper, has its own MIT license, and the upstream engine has a separate MIT license. The kit README explicitly warns scraping Google Maps is against Google's Terms of Service and warns that scraped contact details may be personal data. MIT source-code permission does not override Google platform terms, privacy laws or data-provider restrictions.

Audit source, README, LICENSE, CREDITS, Docker, scripts, API/MCP integration and skill files. Use them as code/architecture references only unless a particular use is independently lawful and contractually permitted. Do not enable Google Maps scraping for bulk lead harvesting, CRM population, resale or prohibited export.

## 2. Purpose

Build `TAK BUSINESS LEAD INTELLIGENCE` / `مرکز هوشمند شناسایی مشتریان و مشاغل` to support authorized business prospecting, geographic targeting, lead validation, deduplication, CRM conversion and marketer allocation.

## 3. Approved provider adapter architecture

Implement pluggable adapters, not a hard-coded scraper:
1. OpenStreetMap data via suitable regional extracts or self-hosted services, observing ODbL attribution/share-alike requirements and provider service policies.
2. Public Nominatim only for low-volume interactive geocoding consistent with its published usage policy; never use its public endpoint for systematic bulk harvesting. For high volume, evaluate self-hosting or a licensed provider.
3. Commercial business directories only when contract terms explicitly permit the desired collection, storage, contact and export use.
4. First-party business websites/directories only where automated collection and reuse are permitted; respect robots/terms, rate limits and privacy law.
5. Authorized Google Places API only for display/use permitted under the current API terms; do not copy restricted content to independent persistent CRM fields or export it unless explicitly permitted.
6. Manually uploaded CSV/XLSX with uploader, source and rights declaration.
7. First-party business registrations, customer referrals and opt-in records.

For every provider, store an explicit capability policy: allowed fields, display rights, storage duration, CRM persistence, export permission, contact permission, attribution and deletion process. If unknown, block persistence/export until reviewed.

## 4. Search dimensions

- Country, province/state, city, district and service area.
- Map viewport or radius where provider permits.
- Business category/subcategory.
- TAK brand interest (BAMZI, BISCUIT 777, LILILAND, ARSHIA).
- Source/provider and license policy.
- Assigned/unassigned lead owner.
- Verification and contact-permission status.
- Business size/attributes only when source explicitly provides them and use is permitted.

Target business categories:
- Grocery and food shops, wholesalers, distributors, food retailers.
- Nuts/dried-fruit stores and snack distributors.
- Fashion boutiques, clothing stores, school-uniform sellers.
- Women's beauty salons.
- Haberdashery, fabric and accessories stores.
- Cosmetics retailers.
- Schools, universities and institutions.
- Government/private organizations where lawful business contacts are public.
- Other related commercial partners.

Do not source or profile individual consumers through business scraping. Consumers must self-register or expressly opt in.

## 5. Results and record model

Create a normalized result table with columns only if source rights allow:
- Business/display name
- Category/subcategory
- Country/city/district/address
- Public business phone/email
- Website/domain
- Coordinates
- Source provider and source URL/reference
- Provider record ID (only if retention is permitted)
- Collected/updated/verified timestamps
- License/terms policy ID
- Allowed usage flags (display/store/CRM/export/contact)
- Contact permission state
- Duplicate status
- Lead lifecycle stage
- Assigned marketer/team/brand

Never scrape private personal email/phone or infer contact details. Public business data can still be personal data in some contexts; apply minimization, lawful basis, retention and opt-out policies.

## 6. Geographic UI and map behavior

Use an appropriately licensed map library/provider (evaluate MapLibre GL JS or Leaflet against actual requirements). The map must:
- Show source attribution.
- Render business markers and clusters.
- Sync map selection with results list/table.
- Support map/list split view.
- Provide zoom, fit-to-results, locate-me only after explicit permission, and viewport selection.
- Display a search radius only when the provider/query logic supports it.
- Use category/brand marker styles that remain accessible.
- Show business detail popover with source/reuse restrictions.
- Provide mobile list fallback and no-map fallback.

Do not style a map as Google Maps while using another provider without proper attribution and branding rules. Never misrepresent the data provider.

## 7. Lead lifecycle and CRM workflow

Recommended stages (map to existing enums if different):
DISCOVERED → SOURCE_REVIEW → VALIDATED → DUPLICATE_REVIEW → QUALIFIED → APPROVED → CRM_LEAD → ASSIGNED → CONTACTED → FOLLOW_UP → CUSTOMER → ORDER

Alternative close states: NOT_RELEVANT, INVALID, DUPLICATE, DO_NOT_CONTACT, OPTED_OUT, CLOSED.

Each transition must be validated server-side and have actor, timestamp, reason and source evidence. A lead must not be assigned to two active owners at once. Manager approves territory/lead allocation where required. CRM conversion must reuse existing customer/lead records, not create duplicates.

## 8. Deduplication

Use normalized business phone (only if permitted), normalized domain, provider IDs where retainable, business name similarity, address and geographic proximity. Provide confidence/explanation and manual review. Do not silently merge. Preserve every source/provenance record and conflict history through approved merge operations.

## 9. AI lead intelligence

AI can:
- Classify a business category from licensed/public source text.
- Suggest which TAK brand might be relevant based on business category and actual catalog.
- Identify missing/contradictory fields.
- Rank record completeness and review priority.
- Suggest a compliant sales message/follow-up plan based on business category.

AI cannot invent intent, revenue, business size, owner identity or phone/email. Every score must state factors, input source, confidence and last update. Keep human approval for qualification and assignment if required.

## 10. Marketer portal integration

Add “مشتریان بالقوه و سرنخ‌های جغرافیایی” to marketer portal:
- Assigned leads only by default.
- Category/location filters.
- Permitted business contact details and source provenance.
- Follow-up tasks/notes.
- Request unassigned lead/territory.
- Conversion to existing CRM customer.
- Link customer/order attribution to existing commission ledger.
- Contact permission, do-not-contact and opt-out prominently visible.

Marketers cannot browse other marketers' restricted leads, change customer ownership, alter prices/payments or edit commission calculations.

## 11. Holding admin screens and analytics

- Lead intelligence overview.
- Provider/source controls and license-policy registry.
- Geographic business search.
- Map/list results.
- Business/lead detail.
- Source provenance and verification.
- Duplicate review and merge queue.
- AI classification/quality queue.
- Lead qualification and approval.
- Assignment/territory management.
- Marketer conversion metrics.
- Geographic/category/brand analytics.
- Import/export controls and audit history.

All metrics must come from allowed real records. Export only fields the source license permits and log each export.

## 12. Security and data governance

- Backend authorization; never rely on hidden menus.
- Provider-specific field and retention rules.
- Encryption at rest/in transit as supported by existing infrastructure.
- Secrets in server-side secret management.
- Rate limits and job quotas.
- Import validation and malware/file checks.
- Opt-out suppression before all outreach workflows.
- Deletion/retention jobs and audit trail.
- No scraping bypass/CAPTCHA bypass/anti-bot circumvention.
- No Google Maps bulk scraping or prohibited reuse.

## 13. Data/schema boundaries

Inspect existing CRM tables and routes first; reuse them. Do not create a parallel CRM or duplicate customer table. If provenance/policy metadata requires new storage, write a migration proposal and stop for approval. Do not modify `prisma/schema.prisma` or `database/schema.sql`; do not run migrations without authorization.

## 14. Acceptance tests

- At least one provider that explicitly permits the chosen usage works end-to-end.
- Provider policy limits which fields can be stored/displayed/exported/contacted.
- Map/list results remain synchronized.
- Attribution and source timestamps are visible.
- Deduplication detects exact and probable matches without automatic destructive merge.
- CRM conversion reuses existing records.
- Marketers see only assigned/authorized leads.
- Opt-out and do-not-contact suppress outreach.
- Import validates and deduplicates.
- Export applies source-specific restrictions and is audited.
- Mobile fallback works.

Deliver provider matrix, license audit, data schema proposal, route/API map, source files, tests and unresolved limitations. Start with read-only audit and do not activate a prohibited scraping engine.
