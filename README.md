# Real Paris Tours

Next.js static website deployed to Cloudflare Pages. The public design is retained.

## Local development

```bash
npm ci
npm run dev
npm run lint
npm run build
```

The static export is written to `out/`. Tour content is maintained in `src/data/tours.json`; no external tour catalogue or booking widget is required.

## Deployment

The existing GitHub Actions workflow deploys the main branch to the Cloudflare Pages project `real-paris-tours`. Only the Cloudflare deployment credentials are required for the static build.

## Direct-booking development

This branch is not production-ready. Direct enquiries currently use the existing business email address. No reservation, payment, or authenticated account is created yet.

Shared architecture and planned API contracts: [docs/architecture.md](docs/architecture.md). Validation evidence: [docs/validation.md](docs/validation.md).

Proposed architecture:
- Keep the existing static Next.js presentation and add same-origin server-side endpoints using Cloudflare Pages Functions (or a Worker).
- Store tours' saleable products, departures, capacity, bookings, accounts, guide assignments and audit records in D1.
- Support guest checkout and an optional customer account using secure, expiring email sign-in links.
- Use invitation-only guide access and role-based permissions checked on the server. Guides see available shifts, their own assignments, pay, and necessary guest details for assigned departures.
- Administrator controls departures, prices, capacity, guide approval, bookings, refunds and exports.
- Reserve capacity atomically, expire unpaid holds, confirm only from verified payment webhooks, and handle duplicate events idempotently.
- Use a hosted payment provider; never store payment card numbers. Provider choice and terms remain to be confirmed.
- Keep production and preview databases, credentials and payment environments separate.
- Validate access control, concurrency, payment and refund behaviour, data retention and backup procedures before enabling sales.

Tour descriptions are drafts. Existing listed prices, durations and group limits are retained for review, not independently verified. Confirm inclusions, eligibility, cancellation terms and image rights before opening bookings.

## Launch catalogue and operating model

- One cycling product: Bike Highlights Tour of Paris, with a single 09:00 Paris-local departure on selected operating dates. Do not generate additional bike departures until approved.
- Prioritize existing walking tours supplied by approved guides; no paid tour development or training for the initial catalogue.
- Guide submissions must include their own or authorized descriptions, itinerary, images, duration, capacity, meeting point, price/pay proposal and available dates. Review before publishing.
- Guide-led walking, museum and excursion listings take enquiries while their operating arrangements are confirmed. Guide assignments and departure commitments are not inferred from editorial listings.
- Walking departures should be scheduled only with confirmed guide availability and agreed compensation; account for fixed and per-guest costs before opening reservations.

## Catalogue update — 2026-12-03

The catalogue now includes eight named tours plus custom tours. The guides already deliver these experiences; guide-specific routes, prices, capacity, admission and transport still need confirmation before sales open. New listings take direct enquiries and do not invent prices or departure slots. See [tour-catalogue.md](docs/tour-catalogue.md) for the scope, research and operational decisions.
