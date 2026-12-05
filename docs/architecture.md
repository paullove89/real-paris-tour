# Real Paris Tours — shared architecture

Status: proposed booking implementation contract, updated 2026-12-05. The public website is a static Next.js export with a separately gated, invite-only public profile editor. No live bookings, staff accounts or operations backend are open. See [guide directory](guide-directory-implementation.md) for what was built, and [guide app](guide-app.md) for the separate planned operations product.

## Decisions and launch boundaries

Preserve existing Next.js visual design and Cloudflare Pages hosting. Direct sales only; no Bókun or OTA integration. Launch one bike product, `bike-highlights-paris`, at 09:00 Europe/Paris on explicitly opened operating dates. Do not infer daily operation. Walking tours remain unpublished for sale until approved guides with verified qualifications where required provide authorized existing text/assets, confirmed availability, commercial terms and rights evidence. Existing prices/capacities and copy are drafts pending operational validation. As of 2026-12-03, the editorial catalogue contains eight named tours plus a custom-tour enquiry. The user confirms their guides already deliver these tours. Editorial listing does not open a departure or establish admission/transport inclusion; guide-specific operational details remain to be confirmed. See tour-catalogue.md.

Guest checkout comes first; an account is optional. Invite feedback from every completed booking independently of satisfaction. Never use review counts to allocate guide jobs or pay. No exclusivity or location surveillance.

## Runtime and ownership

Public brand sources and the reusable Pidge illustration set are documented in [branding.md](branding.md). Keep editable Inkscape masters in the repository and lightweight SVG copies in public assets; all workstreams should reuse these assets rather than inventing separate mascots.

The marketing site keeps a static Next.js presentation and same-origin Pages Functions under `functions/api/v1`. Its invite-only guide profile credential allows only public display details and visibility management (plus profile deletion), never staff access. Public directory publication requires specific consent and review. A separate guide PWA will use its own sign-in and origin, with authenticated access to the operations API for shifts, manifests, earnings and incidents. Keep credential scope and data boundaries separate, even if code or non-sensitive types are shared. Do not rely on a cookie, token or invite code from the public site to authorise an operational request.

Pages serves the static `out/` directory. Pages Functions access D1 through a server-only `DB` binding; payment, email and invoice adapters hold secrets only on the server. An optional small scheduled Worker handles expired holds and the D1 outbox (email, briefings, universal feedback invitations and invoice dispatch). It uses the same domain rules and environment's D1, not a second booking authority. R2 can hold private immutable invoice documents and approved uploads when needed; no sensitive documents in Git or public assets. Start with email and a transactional outbox; introduce queues only if volume warrants them.

D1 is authoritative for saleable products, departures, capacity and money. The JSON catalogue remains editorial content keyed by immutable product slug; publication metadata is separate from ability to purchase. Do not derive availability from JSON or a browser clock. Avoid duplicated databases per workstream and separately hosted frontends initially.

## Workstreams and integration

| Workstream | Branch convention from tested direct-booking | Owns |
| --- | --- | --- |
| Public website | direct-booking | Editorial pages, SEO, catalogue status, enquiry journey |
| Booking/accounts | feature/booking-engine | Contracts, D1 migrations, capacity, checkout, payments, sessions |
| Guide PWA | feature/guide-pwa | Approved guide onboarding, jobs, briefing, attendance, earnings |
| Administration | feature/admin | Restricted approvals, operations, refunds, finance and audit |

These are branch conventions, not claims that branches/chats already exist. Agree contract changes here before consumer changes; booking owns shared migrations and API versions. Other streams propose additive changes rather than independently renumber migrations. Record base commit and dependencies in every PR. Review against direct-booking; never merge straight into main. No merging or deployment is authorized by this plan. Main remains production; inspect preview automation before any remote push. No demo operational UI represented as working software.

## Data model and invariants

Use opaque IDs, integer EUR cents, UTC instants and explicit `Europe/Paris` service dates/local times. Generate UTC departure instants server-side with DST-aware conversion; 09:00 Paris is not a fixed UTC hour.

- Products/publication approvals: slug, publicationStatus (published | hidden), content version, guide qualification/asset permission evidence; departure snapshots preserve purchased terms. Hiding is reversible and never deletes the product, departures, bookings or audit history. Public product/departure endpoints and new hold creation must enforce published status server-side, including requests using known IDs. Existing customers retain access to their booked tour details, and assigned guides/admin retain their authorized records. In the static editorial catalogue, the same status filters public lists, generated routes, counts and enquiries; a rebuild applies visibility changes. Future admin owns the persisted D1 toggle.
- Departures: product, starts_at, local_date, time_zone, capacity, reserved seats, price snapshot, status and version. Walking departures require approved guide availability and agreed pay; bike time is constrained to 09:00.
- Holds/bookings: party size, expiry, contact, terms version, immutable price, status and ownership capability. States: held → payment_pending → confirmed; held/payment_pending → expired/cancelled. Confirmed → cancellation_pending → cancelled/refunded, with payment/refund ledger separate from operational state.
- Payment attempts, verified provider events, refunds and idempotency records have unique provider identifiers. Never store card data. A checkout return URL cannot confirm a booking.
- Accounts, roles, hashed single-use login tokens and revocable sessions; guide profiles/qualifications, availability, assignments and rate snapshots; attendance and incidents; supplier mandates/invoices/credit notes; feedback, outbox and append-only audit entries.

Reserve seats using conditional SQL and an atomic D1 batch, backed by constraints; never check capacity with a SELECT and later decrement independently. Every release/confirmation transition is conditional on prior state and occurs once. Assignment acceptance similarly enforces one guide per departure and overlapping-shift exclusion inside one serialized database operation. Test these invariants using the local D1 runtime, not a JavaScript imitation.

Payment/hold expiry race: verified payment confirms only if capacity is still reserved. If expiry already released seats, do not resurrect confirmation; record the late payment and trigger an idempotent refund/reconciliation task with admin escalation. Provider failure leaves a retryable outbox record. Scheduled cleanup is a convenience; expired holds must also be handled during capacity mutations.

## API contract v1 (planned; none live)

JSON success `{data: ...}`; errors `{error: {code, message, requestId}}`. ISO date `YYYY-MM-DD`, instants RFC3339 UTC, `currency: "EUR"`, integer `amountCents`. Reject unknown fields and bound party sizes, date windows, text lengths and request bodies. Do not expose PII in public responses. Pagination uses opaque cursor/limit. Private responses use `Cache-Control: no-store`.

| Method/path under /api/v1 | Contract and access |
| --- | --- |
| GET /products | Public approved products only: id, slug, title, format, publicationStatus |
| GET /departures?productId=&from=&to= | Public open departures: id, startsAt, timeZone, remainingSeats, price {amountCents,currency}; empty means unavailable, not an error |
| POST /holds | Guest; {departureId,partySize}; returns {holdId,expiresAt,quote,holdToken}. Rate limited; token returned once, hashed server-side, never placed in URLs/logs |
| POST /checkout | {holdId,contact:{email,name},termsVersion}; hold capability in Authorization; server quote only; returns {bookingId,checkoutUrl,expiresAt}; Idempotency-Key required |
| POST /webhooks/payments | Provider signature/raw-body verification; unique event ID; no session required. Confirm only durable verified payment |
| GET /bookings/:id | Owner session or scoped booking capability only; {status,departure,partySize,paidAmountCents}; opaque ID alone grants nothing |
| POST /bookings/:id/cancellation | Owner; {reason}; Idempotency-Key; server policy and refundable amount, never client-specified refund |
| POST /auth/email-links | {email,returnPath}; generic 202 to avoid enumeration; allowlisted relative destinations, rate limited |
| POST /auth/exchange | {token}; single-use expiry-checked exchange into Secure HttpOnly SameSite=Lax session cookie; scrub token from URL/history |
| POST /auth/logout; GET /me | Revoke session / current account and server-derived roles |
| GET /me/bookings | Authenticated customer's own bookings; guest claims require verified email/capability |
| GET /guide/jobs; POST /guide/jobs/:id/accept | Approved guide; transparent rate/terms and atomic eligibility/overlap checks; Idempotency-Key on accept |
| GET /guide/assignments/:id | Assigned guide only; pay, briefing and minimum manifest; not all customer contact data |
| POST /guide/assignments/:id/attendance | Assigned guide; {version,entries:[{guestId,status}]}; optimistic concurrency |
| POST /guide/assignments/:id/completion | Assigned guide; {version,operationalNotes}; idempotent. Invoice automation remains gated |
| POST /guide/tour-submissions | Approved guide; authorized content/rights metadata and operational proposal, private pending admin approval |
| GET /guide/invoices | Own supplier documents only; short-lived authenticated download |
| POST /feedback | Scoped post-tour invitation capability; text and operational categories, no star score requirement; deduplicated invitation to every completed booking |
| /admin/* | Admin role on every handler: approval, departures, assignments, cancellations/refunds, exports; explicit audited mutations with version and idempotency keys |
| POST /webhooks/invoicing | Approved-provider signature check, event deduplication and audited invoice lifecycle; disabled until validated |

Use 400 invalid input, 401 missing/expired authentication, 403 role denial, 404 absent or non-owned resource, 409 capacity/version/idempotency conflict, 410 expired hold, 429 throttling and 503 retryable dependency failure. Scope idempotency keys to principal/capability + operation, persist payload hash and response; identical retries return same result, different payload returns 409. Never trust client price, role or guide ID. Protect cookie-authenticated mutations with same-origin checks and CSRF protection. No wildcard credentialed CORS. Redact contact/payment tokens from logs.

## Guide automation and compliance gates

See `guide-app.md`. PWA caches shell and non-sensitive briefings only by default; manifests are private/no-store and cleared at logout. Push is opt-in with email fallback, acknowledgement/escalation for critical changes and no guest data on lock screens.

Self-billing remains a pending design, not a legal compliance claim: signed valid mandate, verified supplier/tax details, accountant/legal validation and a selected approved e-invoicing provider explicitly supporting self-billing are required before issuance. Completion creates an idempotent candidate; only validated confirmed completion and mandate/tax checks permit an immutable invoice. Unique supplier-specific numbering, disputes/credit notes, provider delivery statuses, payout reconciliation, access isolation and retained archives need tests. Never silently edit issued invoices or infer VAT treatment for all guides. Do not automate tax declarations by implication.

## Cost, environments and release

Prefer static serving, indexed bounded queries, isolated preview and production storage, and batched outbox work. Monitor spend and set provider limits; no promise that payments, email, storage or statutory e-invoicing are free. Select providers after testing costs and API capabilities, without committing contracts now.

Development uses local D1 and fake providers; staging uses a separate database, sandbox payments, test email recipients and no production customer data. Production bindings/secrets are never inherited by preview. Download/review existing Pages configuration before introducing Wrangler configuration. Restrict Functions routing to `/api/*` so static traffic need not invoke handlers. The live marketing deployment includes root guide-profile Functions but rejects submissions until configured. Before opening enrollment or bookings, verify the environment bindings and migrations and exercise the applicable gates. Schema migrations must be backwards compatible and have backup/restore and rollback runbooks; never destructive auto-migrations on deployment.

First booking slice: version shared schemas → local D1 migration and approved bike product → explicit 09:00 Paris departures → public availability → atomic holds → hosted sandbox checkout → verified webhooks → confirmation email via outbox → secure booking access → optional accounts. Then cancellation/refund, guide assignment/briefing, admin and universal feedback. Walking sales and invoicing remain behind approval gates.

Release evidence: build/type checks, exported route/link/asset checks, desktop/mobile browser QA; D1 concurrent final-seat tests, expiry/payment race and duplicate/out-of-order webhook tests; session/role/IDOR/CSRF isolation; cancellation/refund retries; DST boundaries; restore rehearsal; email/provider outage recovery. Record results in `docs/validation.md`. No merge/deploy until these applicable gates pass and release is explicitly requested.

## Technical references

Checked 2026-12-02: [Pages bindings](https://developers.cloudflare.com/pages/functions/bindings/), [Pages configuration](https://developers.cloudflare.com/pages/functions/wrangler-configuration/), [Functions routing](https://developers.cloudflare.com/pages/functions/routing/), [D1 atomic batches](https://developers.cloudflare.com/d1/worker-api/d1-database/), [D1 conditional updates](https://developers.cloudflare.com/d1/best-practices/query-d1/).
