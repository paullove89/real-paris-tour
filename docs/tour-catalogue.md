# Tour catalogue — 2026-12-03

## Agreed scope

Eight named tours and one custom-tour enquiry. Giverny is hidden at the user’s request because of the transport and logistical complexity. Its full record remains in the catalogue. User confirms the guides being hired already give these tours. This is not a programme to commission or train guides to develop new tours. Use the existing Next.js design. Research marketplaces for visitor expectations and practical distinctions; descriptions here are original, with no copied host biographies, testimonials or third-party photographs. No marketplace booking integration.

The catalogue is editorial and enquiry-based. There is still no live booking engine. All newly added prices are unset, never copied from competitors. Existing €45 bike price is retained as provisional. The canals' previous €35 / maximum 12 / 3.5-hour draft has been replaced with price and group size on request and an indicative three-hour canal-focused outline. Only the bike has a set departure: 09:00 Europe/Paris on selected dates. Other dates/times, capacities and final tour durations must come from the supplying guides and the future departure database.

## Visibility

Every record has `publicationStatus: published | hidden`. Set it to `hidden` to remove a tour from the public catalogue, generated detail routes, counts, homepage selections and selected-tour enquiries without deleting its record. Set it back to `published` and rebuild to restore it. Giverny is hidden; nine other records are published. The current data store is the repository JSON catalogue; there is no D1 database or admin UI yet. This is a publishing control, not a way to store confidential data.

Future admin must update this field in D1 without deleting tours, bookings or history. Hiding must block new sales while preserving access for existing booked customers, assigned guides and admins.

## Listings and boundaries

Durations below are editorial planning estimates, not supplied-guide commitments. They appear as typical durations on the site and must be confirmed by email. Custom tours use an agreed proposal.

| Listing | Outline | Indicative duration | Confirm before selling |
| --- | --- | --- | --- |
| Paris Highlights Bike Tour | Existing landmark ride, preserved slug | Existing 3 hours; 09:00 Paris | Final route, bicycle fit, equipment, meeting point, €45 provisional price and maximum 10 |
| Versailles Palace & Gardens Walking Tour | Palace interiors plus guided garden walking | 3–4 hours on site | Guide route/pay, tickets, garden events, audio equipment, meeting in Versailles vs accompanied travel; no Trianon/Hamlet by default |
| Louvre Highlights Tour | Selected sculpture and painting, palace context | 2–3 hours | Guide accreditation/speaking rights, reservation and admission, permitted route, capacity; no after-tour independent stay promise |
| Montmartre Walking Tour | Cabaret history, artists’ streets, Place du Tertre, Sacré-Cœur exterior | 2–2.5 hours | Guide's actual route, hills/steps, access options; no basilica interior/dome or show ticket assumed |
| The Real Paris Tour: Canals & Neighbourhoods | Saint-Martin, Bassin de la Villette and Ourcq | Around 3 hours | Guide's start/end and walk distance; no Buttes-Chaumont detour or boat cruise assumed |
| Latin Quarter & Île de la Cité Walking Tour | Island, Notre-Dame exterior, university streets, Panthéon area | 2.5–3 hours | Exact route and access needs; cathedral, Sainte-Chapelle, Conciergerie and Panthéon interiors separate |
| Le Marais Walking Tour | Place des Vosges, Jewish heritage, streets and townhouses | 2–2.5 hours | Exact route, courtyard access; no tastings, private premises or museum admissions assumed |
| Musée d’Orsay: Impressionism & Modern Life | Selected permanent-collection works and station architecture | Around 2 hours | Guide permission, reservation/admission, current group access and capacity, displayed works |
| Your Paris, Your Way: Custom Tours | “Tell us what you want. We’ll make it happen—within reason.” | Agreed with guest | Dates, party, interests, time, budget, access needs and start/end → suitable guide → written proposal with costs/inclusions before commitment |

Every enquiry preserves the selected tour in its email subject and body. Custom enquiries add interests, available time, budget, start/finish and access needs. No email is sent automatically. Editorial listing does not mean a departure is open, a guide assigned, tickets held or transport contracted.

## Research and implications

Sources checked 2026-12-03; listings and venue rules change. Marketplace content was used for factual scoping, not as the source of our operational promises. Displayed prices/currencies and live availability were not adopted.

- [Airbnb Louvre example](https://www.airbnb.com/experiences/6616263): a roughly 2.5-hour route covering major sculpture and painting with timed admission. [A second listing](https://www.airbnb.com/experiences/4797807) asks guests to bring admission. Implication: “Louvre tour” does not establish ticket inclusion.
- [Official Louvre group guidance](https://www.louvre.fr/en/visit/visit-as-a-group): appropriate reservation, admission and speaking rights must be arranged. The published rules constrain group movement/commentary and say groups leave with the guide when the visit ends. Do not copy competitors' promises about staying afterwards or speaking beside the Mona Lisa. Recheck rules before opening dates.
- [Airbnb Versailles example](https://www.airbnb.com/experiences/6902272): its guided palace visit is followed by independent estate exploration. [Another example](https://www.airbnb.com/experiences/6245870) focuses on gardens and the Hamlet. These are different products; our proposal is palace plus garden walking, without a promise to cover the full estate.
- [Official Versailles group visit guidance](https://en.chateauversailles.fr/plan-your-visit-group) and [practical information](https://en.chateauversailles.fr/plan-your-visit-group/practical-information): guide access and reservations require operational arrangements. Confirm audiophones and ticket types for the actual group and route rather than adopting competitor inclusions.
- [Airbnb Giverny rail example](https://www.airbnb.com/experiences/6866542) and [vehicle example](https://www.airbnb.co.uk/experiences/6793682): both sell Monet visits with different transport models. Retained as research for a possible later product; no Giverny listing is currently offered. [Official Monet practical information](https://fondation-monet.com/en/useful-information/) appeared in search, but its full page could not be opened by the research tool; exact next-season opening dates and group conditions remain unverified. No 2027 dates are asserted.
- [Airbnb Montmartre example](https://www.airbnb.com/experiences/1755555): a roughly two-hour artist-focused outdoor walk supports the distinction between neighbourhood touring and paid attractions. Our copy uses common locations with its own wording; no host credentials or experiences are attributed to our guides.
- [Canal walk operator](https://suitevoyagediscovery.com/en/programme/visite-guidee-du-canal-saint-martin-et-du-bassin-de-la-villette-paris-au-fil-de-leau/) offers a two-hour Saint-Martin/Villette route; [another operator](https://visite-paris.com/quartiers/randonnee-belleville-menilmontant-butte-aux-cailles-mouffetard/) describes a longer walk including Ourcq. [Paris city canal information](https://www.paris.fr/pages/tmp-canaux-7834) supports the geography. Our approximate three-hour route is a proposal for the supplying guide to confirm, not a measured route.
- [Airbnb Latin Quarter example](https://www.airbnb.com/experiences/6098588) and [Paris tourism office district catalogue](https://ticket.parisjetaime.com/en/guided-tours-of-paris-districts-s2) show neighbourhood walks across the Left Bank and Marais. These fill gaps in our geographical catalogue; this is a product judgement, not measured sales-demand evidence.
- [Official Orsay group practical information](https://www.musee-orsay.fr/en/articles/groups-practical-information-281928) and [adult groups](https://www.musee-orsay.fr/en/articles/adult-groups-tourism-escs-and-local-authorities-282012): check the current booking category and permitted guide arrangements before offering dates. Orsay complements the Louvre thematically; no block allocation or ticket supply is assumed.

## Presentation and next supply steps

Home features four entry points (bike, canals, Louvre, custom); the full catalogue lists all nine. Each visible tour now has a relevant openly licensed cover, with credits and source records. Four tours also have historical context images, including the Charles X painting for the canals tour. See media.md and media-sources.json. Guide-supplied photographs and existing authorized copy can still be added; no destination is illustrated with a photograph of somewhere else.

Obtain one structured record per supplying guide/tour: actual route and highlights, duration, language, qualifications, meeting/end points, party limits, accessibility, guide rate and cancellation terms, ticket/transport responsibility and availability, plus image rights. Confirm the guest price from actual costs. Keep this in the future approval/admin workflow; do not infer rates or schedules from research.

Giverny is deferred: retain the full record with publicationStatus hidden, and reconsider only once transport, tickets and guide arrangements are straightforward.

Possible later extensions: Père-Lachaise, Belleville/street art and a dedicated food walk if an existing guide-led product and viable costs are available. Eiffel Tower access, Catacombs, cruises and new vehicle-based excursions should not be added merely to match a marketplace catalogue. This is an operational sequencing recommendation, not a claim about competitor demand.
