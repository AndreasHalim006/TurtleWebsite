# Garage drawing presentation

User clarified scope on 2026-11-21: all eight cars on /cars have equal importance.
Improve their main drawing presentation beyond rectangular image boxes. Do not change Home.

Visual thesis: technical illustrations float as light linework on charcoal, with a
thin drafting baseline and restrained green hover/focus emphasis.
Content plan: preserve each car's text, gallery and specifications; apply the same
open drawing composition to every main image.
Interaction thesis: click opens the original image in the existing lightbox;
hover/focus emphasises the baseline. No new motion or car hierarchy.

## Acceptance criteria
- All eight cars use identical drawing layout and sizing rules.
- Remove boxed background/borders and 4/3 framing from main illustrations.
- Use wide contain-fit images without cropping.
- Inverse/hue/contrast CSS with screen blending visually removes light backgrounds
  and presents light/green linework on charcoal. Original image files remain untouched.
- Add a thin baseline and small view-original affordance, without floating badges.
- Keep visible keyboard focus and existing original-image lightbox/GIF behavior.
- Leave Home, gallery thumbnails, specifications and car order unchanged.
- Run production build/local checks; user performs browser review. No server or push.

## Verification
- Production build passed (10 pages); `git diff --check` passed.
- Generated HTML has eight identically styled drawing controls and the same 103 gallery
  thumbnails. Contain-fit and screen-blend CSS are emitted without blend isolation.
- Only cars.astro changed in application code. Home, image files and lightbox logic unchanged.
- No browser test or server launched. User review: drawing visibility, white-background
  blending, complete silhouettes at desktop/mobile, and opening original images.

## Consistency and flair pass (2026-11-21)
User approved optical normalization and one green sweep on interaction.
This supersedes the initial inverse/screen filter: SVG ink filters now remove each
source's measured light background and render a consistent neutral/brand-green palette.
- Measure visible artwork bounds from original pixels at build time, excluding light
  background/transparent padding. Store crop geometry only; do not edit source files.
- Display all eight cropped viewports at 94% stage width and the same lower baseline,
  using the original aspect ratios. No car artwork is cut off.
- Resting drawings are white/gray; preserve all original colours in the lightbox.
- Use a static first-frame PNG rendering for GIF previews to stabilize the silhouette;
  retain original animated GIF in the lightbox.
- A green copy of the artwork receives one clipped sweep on hover or keyboard focus,
  plus a green baseline. Never loop; omit the sweep for prefers-reduced-motion.
- Scope: cars.astro and a build-time drawing-bounds helper only. Home/gallery unchanged.

### Consistency-pass checks
- Production build passed (10 pages); Astro check: 0 errors, 0 warnings, 33 existing hints.
- Bounds checks passed for all eight sources: positive crops inside the original image;
  trimmed aspect ratios between 2.14 and 2.53 before removing lower padding.
- HTML checks passed: eight normalized viewports/ink filters, a one-pass sweep gated
  by prefers-reduced-motion, and all 103 existing gallery thumbnails.
- No raster file was written or changed. Geometry is computed at build time; GIF
  thumbnail rendering is a static PNG while the lightbox retains the original GIF.
- Browser review left to user: scale/baseline consistency, monochrome contrast,
  hover and Tab-focus sweep, reduced-motion behavior and original lightbox images.

## Exclude thumbnails from viewer (2026-11-21)
User requested main thumbnails not appear in the lightbox. Drawings become non-clickable
figures; remove zoom cursor and view-original affordance. Exclude the main image source
from both the gallery grid and viewer data, including repeated references. Only gallery
photos open in the lightbox. Preserve the drawing treatment and decorative hover sweep.

## Restore original drawing appearance (2026-11-22)
User wants original drawings with transparent backgrounds. Supersedes recolouring/sweep.
- Use the original RGB artwork; the SVG filter changes only background alpha.
- Remove the monochrome/green filters, duplicate image and sweep animation.
- Keep existing alignment and non-clickable thumbnails excluded from the lightbox.
- Original dark linework sits over a soft, unframed light wash for legibility; no paper box.
- Remove paper in the display layer; do not modify original raster files or generate new art.
- Scope only cars.astro and existing bounds helper. Build/local checks; no browser/server/push.

Restore-pass verification: production build passed (10 pages). Generated markup has
eight original-RGB/background-alpha compositions, one image per drawing and no sweep
filter/animation. Latest soft-backdrop CSS is emitted. Browser appearance remains for
user review; transparency is applied in the display layer, not written into source files.

## Angled frame (2026-11-22)
User requests original drawings, no green baseline and no SIDE PROFILE caption.
- Remove baseline, caption and all their hover styling.
- Give all eight drawings a thin neutral frame with opposing chamfered corners
  (top-right and bottom-left), rather than a rectangular image box.
- Use a light neutral matte for the original black/green artwork; retain background-alpha
  removal, original colours, consistent scale and non-clickable presentation.
- Keep artwork inset from the corner cuts, without clipping the car silhouette.
- Scope cars.astro only; no image edits, homepage/gallery/viewer changes or browser testing.

## Individual corrections (2026-11-22)
- Persephone: restore the less-compressed local original (1222x836, 190774 bytes,
  versus the 47061-byte optimized copy) and use lossless PNG preview renditions,
  capped at the source width. Do not redraw or claim additional source resolution.
- Thetis: render the original GIF when motion is allowed, with static first-frame
  fallback for reduced motion. Keep its complete frame so animation is not cropped.
- Iris and Electra: mirror only the normalized display viewport with scaleX(-1).
  Preserve original files, galleries and image order.
- Retain angled frames and thumbnail exclusion from the lightbox.
- Build/local checks; no browser/server/commit/push.

Individual-correction verification: build passed. Emitted HTML uses a native-width PNG
preview for Persephone, a motion-aware GIF source for Thetis, and mirroring only for
Iris/Electra. Restored Persephone file hash matches the old local original; Thetis retains
50 frames. User browser review remains necessary for perceived sharpness and playback.

## Item 17: transparent white linework (2026-11-30)
Status: Rejected and reverted by user (2026-11-30). Previous original-RGB/light-matte treatment restored. Further thumbnail design requires help from a graphic designer. The criteria below record the rejected trial only.

Visual thesis: white technical drawings float on the existing charcoal surfaces inside restrained chamfered outlines.
Content plan: preserve all eight equal-weight car sections, text, specifications and gallery contents.
Interaction thesis: retain current gallery interactions and motion-aware Thetis GIF; introduce no animation or hover sweep.

- Use the existing measured-background alpha filter to remove paper and render surviving drawing marks in white/gray.
- Replace pale thumbnail mattes with the exact surrounding section color, retaining the thin chamfered outline.
- Preserve crop geometry, source files, Persephone lossless preview, Thetis animation/reduced-motion fallback, and mirrored Iris/Electra.
- Keep thumbnails non-clickable and excluded from galleries/lightbox.
- Scope: cars.astro, drawing-helper comment, tracker and this spec. No Home changes, image edits, browser tests, server, commit or push.
- Acceptance: all eight drawing filters output white RGB with alpha from measured ink and original source alpha; no pale matte remains; eight figures and existing gallery counts remain.
- Run build and generated markup checks. User reviews contrast, detail, consistency, GIF playback and mobile framing.
