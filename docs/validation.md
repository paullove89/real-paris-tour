# Website validation — 2026-12-02

## Baseline branch inspection

Inspected `direct-booking` at `69ca2247eac461909fcc7ae51529c0a80c96f6f7` and 25 recent commits, README, guide app spec, source and deployment workflows. Main was not checked out, edited, merged or deployed. Earlier commits removed Bókun, introduced direct enquiries, defined the 09:00 launch, added Why Book Direct and the guide specification. No backend exists.

Baseline locked installation and production static build passed. Baseline lint had zero errors and one existing `SafeImage.tsx` native-image performance warning. Initial installation audit reported 19 advisories, including two critical. Compatible `npm audit fix` updates resolved all reported advisories (371 audited packages, zero vulnerabilities at check time). Next.js moved from 16.2.4 to 16.5.0 within the existing allowed range. This audit result is time-specific and does not claim every advisory was exploitable in a static export.

## Public website corrections

- Retained fonts, colors, layout, images and card styling; no redesign.
- Removed unused legacy 10:00/13:00/16:00 time constants. Only the bike product has an explicit 09:00 Paris departure; operating dates are not invented.
- Walking draft explicitly marked in preparation on catalogue, details, hero and enquiry. Removed blocking card overlay so details remain accessible.
- Tour enquiry carries validated catalogue title and bike departure into an encoded mailto subject/body; unknown slug falls back to generic enquiry. No email was sent.
- Enquiry copy distinguishes an email from a reservation/payment; provisional detail notice added.
- Replaced three named testimonials with no documented source/permission in the repository with the feedback policy in the same three-card layout. Authentic authorized guest quotations can be added later.
- Added build/lint validation workflow without deployment steps. Existing deployment workflows untouched.

## Final checks

- Production build and static export: pass, including TypeScript. Repeated under Node 22 to match deployment configuration.
- Node 22 lint and standalone TypeScript: pass; one existing native-image performance warning, no lint errors.
- Exported HTML scan: 282 internal href/src references, zero missing targets.
- Browser: desktop home visual check; bike detail → selected enquiry → correct encoded email subject/body and 09:00 local time; mobile 390 × 844 home/contact/walking-detail layouts; walking enquiry warning; unknown tour generic fallback; Why Book Direct feedback policy. No clipped primary content observed. Browser viewport restored.
- Git whitespace check: pass.

An early build attempt before installation completed could not find Next/ESLint; after installation the baseline and final checks passed. Default local Node 23 produced a dependency engine warning; final checks used Node 22. Browser inspection used static export, not a development-only server. Email client sending and real device PWA behaviour were not tested, since this is an enquiry website and no PWA exists yet.

## Release boundaries and next work

Local work only. No remote push, merge, database provisioning, payment signup or deployment. Local validation workflow has not yet run on GitHub. Preview automation and production bindings still need inspection before remote release. The booking engine remains planned: implement shared schemas, D1 migrations, approved bike departures, atomic holds, sandbox hosted checkout and verified payment webhooks next, as detailed in architecture.md. Customer accounts, guide PWA, admin, notifications and invoices are not implemented.

Before sales: confirm final tour content/assets, rates, capacity, eligibility, meeting point and cancellation terms. Complete backend concurrency, authorization, payment/refund and recovery tests. Self-billing remains behind legal/accountant and approved-provider validation gates in guide-app.md; this work did not validate French legal/tax claims.
