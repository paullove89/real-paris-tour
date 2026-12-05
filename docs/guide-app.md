# Guide app — launch specification

Shared runtime, API contracts and branch ownership: [architecture.md](architecture.md). This specification is planned functionality, not a released app.

## Delivery
Installable, mobile-first PWA on a separate deployment and web origin from the marketing site. The host and staff identity provider are not chosen here. Approve access separately for guides Paul invites to do operational work. Keep staff sessions, recovery and authorisation separate from the public profile editor; its invitation and management key never grant access to this app.

Use authenticated, narrowly scoped APIs for bookings and assignments rather than sharing a database credential or trusting the marketing-site session. Sign-in design should support phishing-resistant passkeys and verified recovery without tying a guide to a single phone. No device fingerprinting or location tracking. Web push with opt-in and email fallback for critical updates. iOS home-screen installation required for supported push. No app-store distribution required for launch.

## Screens
- Today / next tour: time (Europe/Paris), guide pay, meeting point and directions, capacity and confirmed guest count, briefing, equipment, approved route, emergency contact.
- Manifest: minimum necessary guest names, party sizes, attendance status and relevant operational requests; contact details only when needed. Server-side access limited to assigned guides.
- Jobs: available eligible assignments, rate, dates, duration, cancellation/pay terms; atomic acceptance prevents double assignment and overlapping shifts.
- My tours: upcoming and completed work, calendar export, changes and acknowledgement.
- Earnings: agreed rates, completed work, adjustments, payment status, monthly invoice summary.
- My walking tours: submit existing tour text, authorized images, itinerary, language, qualifications, prices/pay proposal, capacity and availability for approval.
- Completion: guest check-in/no-show and operational feedback, incident escalation and optional improvement suggestions.

## Notifications
New eligible shifts (opt-in), accepted shifts, previous-evening briefing, material reservation changes, cancellation or reassignment, pre-departure final manifest, completion prompt, monthly earnings summary. Deduplicate notifications and support preferences; avoid exposing guest personal data on lock screens. Require acknowledgement for critical operational changes, with email fallback and admin escalation when not acknowledged.

## Offline and safety
Cache app shell and non-sensitive tour briefing. Avoid caching guest personal information by default; show last-sync time and clearly distinguish stale data. If offline attendance is added, queue only necessary changes and reconcile with server. No location tracking by default. Guides report problems without rating-based penalties; serious safety/conduct concerns handled separately.

## Release gates
Authenticated role checks, invitation/approval, session expiry/revocation, D1 booking and assignment endpoints, push subscription storage and secure delivery, email service configuration, audit trail, testing on iPhone and Android. All amounts and schedules must come from the booking/assignment database. Do not treat a UI mock-up as an operational app.

## Automatic guide invoicing (French self-billing)
Assumption: the guide is an independent supplier and Real Paris Tours purchases their guiding service as principal. Confirm contract and worker classification before launch; employee remuneration requires payroll rather than invoices. If the company acts as a marketplace agent instead, redesign invoice flows.

Onboarding: verify supplier legal name, EI/company details, business address, SIREN/SIRET, applicable VAT status/number and VAT accounting option, payment details, approved e-invoicing platform routing, and signed written self-billing mandate before issuing any invoice. Capture version, signature evidence and validity; mandate defines scope, invoice numbering series, acceptance/objection period, correction process and revocation. Keep details editable with dated versions; never alter issued records.

Completion: when a completed assignment is confirmed, generate exactly one supplier invoice on the guide's behalf for the agreed service, with agreed adjustments and tax treatment. Generate at the legally required time for actual services or advances; handle cancellation compensation separately. Show the issued document and notify the guide; accept by explicit confirmation or expiry of the written mandate's agreed objection window. Disputed invoices use an auditable correction or credit note, not silent edits; no star-rating penalties. Payment due date is contractual and not automatically postponed by an objection window. Reconcile payment, show paid status and supply downloadable monthly/annual statements and exports. Income for cash-based reporting follows actual receipts, not invoice dates.

Invoice snapshot: supplier and buyer legal details, unique chronological continuous numbering (documented supplier-specific self-billing series coordinated with their other invoice series), issue and service dates, description/quantity/unit price HT, tax treatment, totals HT/TVA/TTC, due date, early-payment discount terms, late interest rate and EUR 40 B2B recovery indemnity, purchase order if applicable, required special mentions including Auto-facturation, buyer SIREN and operation type, and conditional VAT/payment mentions. For franchise en base use current wording: "TVA non applicable, art. L. 223 et s. du code des impositions sur les biens et services (CIBS)" (old CGI reference tolerated until 2027-12-31 per Service Public as of 2026-12-02). Tax logic configurable by effective date; no blanket assumption that all guides are VAT-exempt.

French e-invoicing: receiving required from 2026-09-01 for in-scope businesses; issuing domestic B2B e-invoices and applicable e-reporting for SMEs/micro-enterprises from 2027-09-01. Use a replaceable API adapter to a plateforme agréée; verify explicit support for self-billing and routing on supplier's behalf. PDF preview alone is not compliant with mandatory e-invoicing. Support accepted structured format (e.g. Factur-X or UBL/CII through the platform) and provider lifecycle/status webhooks, idempotency, retries and failure escalation. Include e-reporting as applicable for customer transactions and payment data. Keep invoice records and supporting audit trail for at least 10 years, with secure access and backups. Never expose invoice data in public repo or push notification. Guide can export their records even after leaving.

Release gates: accountant/legal review of mandate, business classification, VAT, invoice numbering, cancellation/advance treatment and payment terms; verify chosen approved platform; test concurrent completion, numbering, duplicates, disputes, credit notes, VAT transitions, payout reconciliation, access isolation and archiving. No claim of fully automatic tax filing or zero statutory obligations.

Official references checked 2026-12-02:
- https://bofip.impots.gouv.fr/bofip/13244-PGP.html/identifiant%3DBOI-TVA-DECLA-30-20-10-30-20220629
- https://entreprendre.service-public.gouv.fr/vosdroits/F23208
- https://entreprendre.service-public.gouv.fr/vosdroits/F31808
- https://entreprendre.service-public.gouv.fr/vosdroits/F39785
