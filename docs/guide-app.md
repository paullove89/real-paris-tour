# Guide app — launch specification

## Delivery
Installable, mobile-first PWA at /guide, sharing the website API and account system. Web push with opt-in and email fallback for critical updates. iOS home-screen installation required for supported push. No app-store distribution required for launch.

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
