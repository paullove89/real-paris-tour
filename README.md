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
