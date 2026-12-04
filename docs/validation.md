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

# Catalogue validation — 2026-12-03

Branch `feature/tour-catalogue`, based on local tested `direct-booking` commit `7dea3b7`. User requested six core listings, then confirmed adding Latin Quarter/Île de la Cité, Marais and Orsay, plus custom tours. User confirms supplying guides already deliver these tours. Research, proposed scope and unresolved commercial details are in tour-catalogue.md.

## Build and content checks

Node 22 production build/static export and TypeScript checks passed. All ten detail routes exported; slugs are unique. The bike product is the only one with a fixed time (09:00); all other prices are unset. Scan of 501 internal HTML href/src references found no missing targets. Lint passed with the same existing SafeImage performance warning and no errors. Git whitespace check passed.

## Browser checks

Reviewed catalogue headings for all ten listings and the expanded desktop card layout; checked mobile 390 × 844 catalogue/contact layout. Followed custom detail → selected enquiry, verified mailto includes interests, available time, budget, start/finish and access needs. Followed Louvre detail → selected enquiry and verified tour title in the email. At the 1280 desktop setting the Louvre document width was 1265, with no horizontal overflow. Browser viewport restored. No emails sent. No payment or reservation created.

## Review limits

Only existing authorized repository images were used; new listings still need the supplying guides' authorized photographs. Durations/routes are editorial proposals for review rather than measured, guide-confirmed operating specifications. Venue tickets, rights to guide, guide rates and transport arrangements have not been booked or contracted. Marketplace cancellation policies, prices, capacity and host credentials were not copied. No remote push, merge or deployment.

# Tour visibility — 2026-12-03

Added explicit published/hidden status to every stored catalogue record. Giverny is retained in full with hidden status. Public consumers share a filter: lists, counts, static routes and selected-tour enquiries exclude hidden records. Removed Giverny promotions from homepage copy and metadata. No database or admin UI exists yet; architecture records the matching future D1/admin requirements, preserving existing customer/guide access and booking history while blocking new sales.

Production build/type checking passed. Executed the actual compiled catalogue module: ten records retained, nine public, hidden lookup unavailable, bike departure still 09:00. Verified no exported Giverny route and no Giverny in catalogue HTML. Whitespace check passed. No deployment.

# Tour imagery validation — 2026-12-03

Added fourteen sourced images (nine covers, one additional canal/Rotonde photograph and four historical works). All nine published tours have a relevant media-backed cover; Giverny remains hidden. Source metadata and licences were inspected per file, download hashes retained and the fourteen-image contact sheet visually reviewed. Replaced an overly dark Montmartre view and a duller Seine view with stronger alternatives before integration.

Node 22 production build and TypeScript passed; lint has zero errors and the same existing SafeImage native-image performance warning. Scan of 578 internal href/src references found no missing targets. All 28 full/small WebP assets exist; all full variants are at most 1600px wide. Combined asset size is 6,539,744 bytes; each page loads only its selected variants, with lazy loading below the cover. No external image service or hotlinking required.

Browser: catalogue covers/attribution, Real Paris detail and historical caption, credit link to the correct Charles X record, mobile credits page, Montmartre cover, and mobile homepage gallery. Verified the three Real Paris images loaded successfully and the gallery chose 640px variants on mobile. Read-only layout measurements showed no horizontal overflow (1265px document at 1280px desktop; 375px document at 390px mobile). Historical works use full composition rather than forced card crops. Source/artist/licence links visible, alt text present. Browser viewport restored.

No new booking functionality, messages, remote push, merge or deployment. Images were downloaded into the local source and tested as a static export.

## 2026-12-04 — original logo and PIDGE branding

Recovered the owner's original full-logo PNG from the Logo design request conversation. Preserved that reference and a vector version without a hat, added a separately editable fitted structured beret, and produced six matching Parisian scenes. The owner preferred the structured hat and requested activity-specific poses without the croissant; the final activity versions follow that direction. Ten Inkscape SVG masters parse correctly, contain vector paths rather than embedded images, and have unique IDs. Full-logo and icon-sheet PNGs were exported through Inkscape 1.4.4 and visually inspected. See branding.md for source and editing details.

Lint: zero errors, the same existing SafeImage performance warning. Next.js production export and TypeScript passed using `npm run build -- --webpack` (20 generated routes). The default Turbopack build cannot bind its worker port in this desktop environment, including an escalated attempt; the supported Webpack build succeeds. No application or dependency workaround was introduced.

Browser checks at desktop and 390 × 844: homepage logo, mobile navigation, tour-card illustration, footer PIDGE and final SVG loading. All seven homepage brand image instances loaded after scrolling; no mobile horizontal overflow (375px document within 390px viewport). Temporary viewport restored. Logo link has an accessible home label; redundant tour illustrations are decorative. Favicon and Apple icon exported with the revised hat. No booking or catalogue visibility changes.
