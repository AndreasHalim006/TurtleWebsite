# Add Rhea (2024?2026)

Authorized by user, 2026-11-30.

## Scope and design
Visual thesis: introduce the latest car within the existing garage drawing layout and photographic Home feature.
Content plan: Rhea first in the garage, all eight existing cars preserved, four supplied gallery photos, and a short introduction grounded in confirmed specifications.
Interaction thesis: reuse the existing car selector and gallery/lightbox; no new interactions or motion.

## Confirmed content
- Years: 2024?2026.
- 230 kg without driver; 110 km/h top speed.
- Four custom, in-house electric motors, 35 kW each.
- Optimized aluminum chassis; custom VCU.
- 600 V maximum tractive-system voltage; 7.2 kWh accumulator.
- Planetary gearbox ratio 9.82:1; 5G connectivity.
- Self-developed torque vectoring and traction-control algorithms.
- Drawing: copy Downloads/rhea_side.png to rhea-thumbnail.png. Preserve the source and use existing measured display cropping to remove empty margins.
- Gallery in requested order: IMG_8879_1.jpeg, IMG_8908.jpg, Untitled-12_3.jpg, Aristurtle_photo_3-1_2.jpg. Copy to descriptive Rhea gallery filenames; retain originals.
- Feature Rhea on Home using the first supplied photograph, with Calypso moving into the archive links. Keep the garage drawing separate from the Home photograph.

## Acceptance criteria
- Nine cars, with Rhea first; existing eight car data and galleries unchanged.
- Rhea shows four gallery photos in the specified order; its drawing never appears in the gallery or lightbox.
- Rhea performance figures read 230 kg, 35 kW per motor, 7.2 kWh and 110 km/h.
- Same drawing treatment as the existing garage; no return to the rejected white-linework trial.
- Home links to /cars#rhea, shows Rhea 2024?2026 and a real photograph, followed by eight archived car links.
- Update Cars page metadata and item 18 to implemented awaiting user review.
- Production build, reference checks and generated HTML checks pass. Browser review remains with user; no dev server, commit or push.

Files: garage.json, cars.ts, CarJourney.astro, cars.astro, gallery assets/naming crosswalk, Rhea notes, tracker and this spec.

## Accepted (2026-11-30)
User approved the mythology-inspired introduction without the em dash and marked item 18 finished.
