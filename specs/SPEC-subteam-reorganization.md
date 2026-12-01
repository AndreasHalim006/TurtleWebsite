# Ten-subteam organization

Authorized 2026-11-30. Source: [Meet the subteams 2026.pdf](sources/Meet%20the%20subteams%202026.pdf), copied unchanged from Downloads.

## Design and scope
Visual thesis: retain the existing alternating photo/text sections and restrained dark design, with clearer subteam names.
Content plan: ten sections in user order, each with a concise introduction and expandable PDF-derived activities. Keep the Join list and Home topic links consistent.
Interaction thesis: reuse native details/summary and current plus/close indicator, keyboard behavior and ScrollTrigger refresh. Use a visible More label with the subteam name available to screen readers.

## Acceptance criteria
- Exactly ten sections: Chassis & Composites; Suspension; Aerodynamics; Drivetrain; Powertrain - High Voltage; Vehicle Dynamics & Controls; Electronics & Embedded; Driverless; IT; Operations.
- Split the mechanical PDF material into its four actual disciplines: chassis/composites and aero (p2), suspension and drivetrain (p3). Adapt p4-10 for remaining subteams, preserving all described responsibilities.
- Remove the category eyebrow above every subteam name. Each summary says More, not Explore [name].
- Preserve alternating desktop layout, responsive stacking, photo credits, Driverless main photo, join actions and reduced-motion behavior.
- Assign photos explicitly per subteam so all ten resolve; photos remain general competition imagery rather than claimed department portraits.
- Shared Join list shows ten names/descriptions. Team hero says ten subteams. Home keeps three discipline cards with accurate subteam names and individual working fragment links.
- Retain existing fragment IDs for previously linked sections where practical; add suspension and drivetrain IDs.
- Update source mapping and tracker item 19 to implemented awaiting user review.
- Build and generated HTML checks pass: ten sections/details, source-aligned content, no category labels, correct anchors and no missing images. No browser testing, server, commit or push.

Files: site.ts, subteam-details.ts, subteams.astro, index.astro, team.astro, source PDF and specs. Join picks up its list from shared data.

## Verification
- Production build passed (10 pages); git diff --check passed.
- Generated HTML checks passed for ten ordered sections and expandable controls, category removal, all ten local credited images, Driverless photo, Join names, nine Home fragment links, Team count and five Operations areas.
- Source PDF hash matches the original in Downloads.
- Browser review left to user; no server, browser, commit or push.

## Explanation-first sections (2026-11-30)
User requests removal of the short introductory explainers, a green underline below each large subteam name, and the existing expanded explanation shown directly below it. More should appear only when that explanation exceeds its preview space.

- Preserve all ten names, detailed source-derived sections, photos, credits and alternating layout.
- Remove the introduction paragraph from the rendered page; do not remove shared Join-page descriptions.
- Add a thin brand-green underline beneath each h2.
- Render detailed copy immediately. With JavaScript, clamp long explanations to a preview sized for the photograph on desktop (minimum 160px), or 320px on mobile. Show More only if the full content exceeds the preview.
- More expands the complete text and changes to Less; maintain aria-expanded/aria-controls and a subteam-specific accessible label.
- Keep the join link outside clipped text. No-JavaScript fallback shows all copy and hides the unused control.
- Recalculate overflow on resize and font loading; refresh existing scroll reveal positions after height changes. No new animation.
- Scope: subteams.astro, its disclosure script, tracker and this spec. Build/local checks only; user browser review, no server or push.

Explanation-first verification: production build passed (10 pages), generated HTML checks passed for all ten underlined headings and directly rendered detailed sections, and local script checks passed for overflow-only controls, expand/collapse, aria-expanded, responsive recalculation and fully visible short text. No browser testing performed.

## Remove individual join links (2026-11-30)
Remove all ten per-subteam Join links. Preserve the hero and final recruitment CTA buttons. Reclaim their reserved preview space so detailed text can use it.

More/Less control refinement: remove the control’s horizontal borders; show a downward chevron for More and upward chevron for Less, driven by aria-expanded. Preserve overflow-only visibility and keyboard operation.

Compact disclosure refinement: keep the label and chevron together with a 10px gap, content-width button aligned to the start, 8px horizontal padding and a minimum 44px touch height. The remaining column width is not clickable.

## Faithful PDF translation (2026-11-30)
User rejects editorial adaptation. Replace the /subteams explanation content with direct English translations of the Greek PDF, preserving all source paragraphs, bullet items and existing English headings. Do not invent headings or compress responsibilities. Preserve user-supplied subteam names/order and current presentation controls.

- Mechanical disciplines: retain the source bullet lists (6 chassis, 6 suspension, 4 aerodynamics, 5 drivetrain), without invented subheadings or introductions.
- Powertrain: translate introduction, seven activity bullets and concluding paragraph.
- Electronics: translate full introduction and seven activity bullets.
- IT: translate full introduction, five activity bullets and concluding paragraph.
- Vehicle Dynamics: translate introduction and all four recruitment-style entries, preserving their English headings.
- Driverless: translate full introduction and four detail sections, including the state-estimation three-item list and all three simulation paragraphs.
- Operations: translate introduction, five-area statement and each of the five descriptions.
- Keep detailed content visible with overflow-only More/Less, no short generated explainers. Optional paragraph/headings in data represent the actual PDF structure.
- Scope: subteam-details.ts, rendering in subteams.astro, source documentation and tracker. Existing shared Join-card summaries are outside this page-copy pass.
- Verify full content coverage and build locally. Report suggested editorial changes separately; do not apply them without user direction.

Translation verification: production build passed (10 pages). Generated HTML contains all 84 translated paragraphs, bullet items and subsection headings. Source activity-list counts and Driverless/Powertrain/IT paragraph structure checked; no generated introduction fields remain. git diff --check passed. Browser review remains with user.
