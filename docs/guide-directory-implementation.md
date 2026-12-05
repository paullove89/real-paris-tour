# Guide registration and public directory

This addition is separate from the future staff Guide PWA. Registration creates a persisted profile; it does not create a staff account, a job assignment, a contract, or the right to see any operations or customer data. It does not collect documents, addresses or banking data.

## Public and private entry points

- `/guides/`: approved, opted-in profiles. Public API returns only display name, guiding languages and bio; never the contact email, internal ID, credential or non-public profiles.
- `/guides/register/`: display name, private email, languages, optional bio, private self-reported guide-conférencier licence status, private tour interests (including an own proposal), and unchecked publication opt-in. Registration requires a valid invitation but does not require opting in. Requesting publication immediately after sign-up or later means *pending review*, not public.
- `/guides/manage/`: scope-limited management key to inspect the profile status, edit display name, languages and bio, withdraw/request listing or delete it. This is separate from the guide app. Save the key at signup; the server stores only its SHA-256 digest. Keys never travel by URL or email. There is no automated recovery and no impersonation check from an entered address alone; verify identity privately before any manual support action.
- `/guides/data/`: first-layer explanation and rights contact. Review and complete the privacy information below before accepting real data.

## Deployment and configuration

Next.js remains a static export. The Cloudflare Pages direct-upload command operates from the repository root (`wrangler pages deploy out`) and discovers Pages Functions under root `functions/`; it does not look under `out/functions`. The local Wrangler 4 test uses the same root-level function layout. Use the existing Cloudflare Pages project and restrict Functions invocations to the intended API paths before enabling registrations. If supplying `_routes.json` in the exported directory, include these two guide routes (including trailing-slash variants as appropriate) alongside any other intended API routes, and keep static routes excluded. Next alone and static-only GitHub Pages previews do not execute the backend.

For Cloudflare staging with synthetic data or production once ready:

1. Back up or confirm recovery for the environment's database, then apply the additive migrations in `migrations/` once, in numerical order. Coordinate the migration number with other future booking migrations. Dev/preview must use separate D1 and secrets from production.
2. Bind that D1 to Pages as `DB`. Set `GUIDE_ORIGIN` to the exact browser origin, without a trailing slash (for example `https://realparis.tours` if that's the canonical host). Configure aliases to redirect before the form is shown. Set a random `GUIDE_RATE_SECRET` of at least 32 characters as an environment secret. Never put it in Git, injected public Next values, public HTML, or logs. Finally set `GUIDE_DIRECTORY_ENABLED=true`. No client-side switch can bypass these gates. If missing, the form fails closed and displays an email link; the directory shows no profiles.
3. Before collecting real data, publish complete controller information, lawful basis for application handling, recipients and applicable transfer safeguards, retention and deletion arrangements (including backups and candidate records), and rights contact. Cloudflare DPA, production binding, operator obligations, admin access and data handling must be confirmed by the operator. Restrict D1 access and request logs; no request body or Authorization logging. Guide signup is intentionally disabled by default even if the static pages deploy.
4. Assign a reviewer and periodic cleanup. Confirm real identity/eligibility and final public fields separately; never approve an unverified submission, private listing, wrong consent version or biography with private / third-party details. The operator’s authenticated Cloudflare D1 console can load pending opt-ins and set `approved_at` on a reviewed row. Use narrow internal queries and no shared exports. This is not a public admin endpoint.
5. Exercise the full app on staging on mobile/desktop with no real identities before enabling. Verify pre-approval, public display, withdrawal, deletion, rate limits, and expired limiter-row cleanup. Attack protection can be supplemented with a same-origin Cloudflare ruleset. Make sure a disabled staging/prod environment cannot accidentally accept submissions.

An approval must be conditioned on the exact row and still-current opt-in. In authenticated administration tooling use parameters, not string-interpolated SQL:

```sql
UPDATE guide_directory_profiles
SET approved_at = unixepoch()
WHERE id = ? AND consent_version = ? AND consent_at = ?
  AND public_details_revision = ? AND approved_at IS NULL;
```

Reviewers must first read the matching current opt-in, its display fields and the corresponding public_details_revision. Owner changes to those fields increment the revision and clear approval atomically, so a stale review cannot publish revised details. Issued consent remains separate from the review. Publishing approved profiles never overrides consent. Withdrawal immediately removes the row from the public endpoint, which is not cacheable; people may already have copied a public listing. A subsequent opt-in requires a fresh review. For a dashboard listing, use selection by opaque ID and show emails only to staff who need them.

## Test

`node --test tests/guide-directory.test.mjs` uses Node 22+ with built-in SQLite, real SQL, and synthetic records. It covers disablement, origin validation, body/field validation, scoped credentials, private-by-default storage, review/consent gates, public field isolation, withdrawal, opt-in again, deletion, and rate limiting.

For full local testing use `wrangler pages dev out` from root after the Next build, with a standard Wrangler config in an isolated scratch copy of the repository, locally applied D1 migration, temporary state, exact localhost `GUIDE_ORIGIN` and fake secrets. Use the same `--persist-to` path for the migration and Pages runtime. Never pass `--remote` while testing. The three front-end routes, their data notice and the two Pages Functions should be used end to end before enabling live registration.

## Invite-only registration

Apply `0001_guide_directory.sql`, `0002_guide_directory_invites.sql`, and `0003_guide_public_details_revision.sql` in order. New profiles require an unused, unrevoked, unexpired invitation for the exact email address (ignoring case and surrounding spaces). The code is manually entered at `/guides/register/`. There is no public invitation creation endpoint or open application form. Existing profiles, if any, are not altered by migration 0002. Public directory permission is separate from the invitation; it is optional and still requires review.

**Internal issuance only, by the authorised RPT operator:** Identify the intended email and use trusted administrative tooling to generate 32 cryptographically random bytes, formatted as a lowercase 64-character hexadecimal code. Compute SHA-256 of those 64 ASCII characters and keep the resulting hexadecimal digest, not the code, in D1. Issue it with a short explicit expiry (for example 48 hours). The SQL parameters are the digest, canonical trimmed/lowercase email, and expiry time in UTC epoch seconds:

```sql
INSERT INTO guide_directory_invites (invite_hash, intended_email, expires_at)
VALUES (?, ?, ?);
```

Share the code only through the operator’s authorised private channel to the intended guide, alongside the plain registration URL (never put the code in any URL). Do not log request bodies, secrets or contact details. If a code must be replaced, revoke it beforehand and clear its intended email in the same statement. Redeeming marks the invite used and clears its email atomically with profile creation. Review retention and delete expired/revoked/used invitation records once no longer needed; never revive or reuse a code. No actual invitation has been generated or sent by this change.
