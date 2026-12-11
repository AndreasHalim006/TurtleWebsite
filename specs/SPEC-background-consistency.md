# Consistent page backgrounds

Authorized 2026-12-11 after the source audit. No browser testing authorized.

Visual thesis: one continuous black canvas across every page, with charcoal reserved for contained surfaces and the footer; photography fades into the same canvas.
Content plan: preserve every page, section, image, credit, heading and CTA. Change background treatment only.
Interaction thesis: retain all existing navigation, galleries, disclosures, reveals and reduced-motion behavior; no new motion.

## Rules and acceptance criteria
- Main section backgrounds are --color-void (#0A0A0A), including Team members, About values, Join benefits and the closing CTAs. Cars and sponsor categories no longer alternate backgrounds by index.
- Contained UI surfaces use --color-panel (#141414): text cards, image loading surfaces and existing dialogs/footer. Keep border separators and section spacing.
- White/light car drawing mattes (#e9ebe6) and sponsor logo backgrounds (#F9F8F6) remain unchanged. No thumbnail redesign or image edits.
- Shared photographic section overlay remains .img-section__fade (cinematic top/bottom fades). Add .img-section__fade--reading for heavier reading sections. Both derive their fades from --color-void.
- About purpose/vision uses the shared reading variant instead of its private overlay CSS. The Home featured-car photo uses the shared cinematic overlay instead of a separate hardcoded black gradient. The Home world-class team backdrop uses the user-selected zcmvcZN photo at 65% opacity (updated 2026-12-11), with the shared cinematic overlay retained.
- About gallery captions and dialog backdrops retain purpose-specific treatments; no attempt to give contained captions the same overlay as whole sections.
- Keep original image choices, sponsor grouping, car figures, links and layout structure apart from the featured-car overlay element.
- Production build and generated markup checks pass: main section classes, no alternating inline backgrounds, retained exceptions, shared overlays, unchanged text and link targets. User checks section transitions and photographic text contrast on desktop/mobile.

## Scope
src/styles/global.css; pages about/cars/join/sponsors/subteams/team; PodiumGrid.astro and CarJourney.astro; analytics color-token cleanup. Footer and existing Home photo selections remain unchanged. No server, browser, commit or push.

## Verification
- pnpm.cmd run build passed (9 generated pages); git diff --check passed.
- Source and generated-page checks passed for black section canvases, shared overlays, nine car sections/25 figures and charcoal footer.
- Image sources and link targets match their prior versions. Car drawing and sponsor logo light backgrounds remain unchanged.
- No browser testing or server launched. User review: section boundaries on all pages, photo-text contrast (especially About and Home featured car), and charcoal tile contrast on desktop/mobile.

User refinement: performance figures on /cars share the surrounding black canvas, retaining their separators and spacing. They are an exception to the charcoal contained-surface rule.
