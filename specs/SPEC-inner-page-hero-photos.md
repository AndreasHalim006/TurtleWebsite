# Inner-page hero photo selections

Status: implemented (awaiting user browser review), 2026-12-11.

Use a consistent full-width photographic hero, approximately the existing 50svh height, with a dark fade into the black page, bottom-left title/copy and source credit. Keep Home unchanged and leave Privacy/404 plain. Desktop/mobile crop positions need review during implementation; they are not browser-verified here.

## About

- Image: `src/images/fsg26/RrVMnCc-20260811_09-49-47_9860_seizinger.jpg`
- Credit: ©FSG / Paul Seizinger
- Source: https://media.formulastudent.de/2026/Hockenheim/20260811-Tuesday/i-RrVMnCc
- Selection / crop: Rhea in the garage: engineering and preparation. Keep the car center/right and place text on the darker lower-left area.

## Team

- Image: `src/images/fsg26/44D8HNC-20260813_17-33-33_0458_grobe.jpg`
- Credit: ©FSG / Axel Grobe
- Source: https://media.formulastudent.de/2026/Hockenheim/20260813-Thursday/i-44D8HNC
- Selection / crop: Wide group portrait with the car. Preserve faces with a lower crop focus; heading remains below faces.

## Subteams

- Image: `src/images/fsg26/hXms2vh-20260812_10-01-47_0108_Kai.jpg`
- Credit: ©FSG / Shengkai Sun
- Source: https://media.formulastudent.de/2026/Hockenheim/20260812-Wednesday/i-hXms2vh
- Selection / crop: Landscape technical inspection scene. Keep people center/right; text overlays the lower-left foreground.

## Cars

- Image: `src/images/fsg26/N9RbS3Z-20260815_18-05-34_9884_partenfelder.jpg`
- Credit: ©FSG / Max Partenfelder
- Source: https://media.formulastudent.de/2026/Hockenheim/20260815-Saturday/i-N9RbS3Z
- Selection / crop: Car racing on the right, with open track on the left for the title.

## Sponsors

- Image: `src/images/fsg26/TsSMnd4-20260816_12-54-33_2038_vanstokkom.jpg`
- Credit: ©FSG / Ronja van Stokkom
- Source: https://media.formulastudent.de/2026/Hockenheim/20260816-Sunday/i-TsSMnd4
- Selection / crop: Side-profile competition shot showing the car livery. Focus the crop on the car, not the event sponsor banners; do not imply event sponsors are team partners.

## Join

- Image: `src/images/fsg26/m8xTqQC-20260815_21-41-14_9654_vanstokkom.jpg`
- Credit: ©FSG / Ronja van Stokkom
- Source: https://media.formulastudent.de/2026/Hockenheim/20260815-Saturday/i-m8xTqQC
- Selection / crop: Team celebrating together on stage. Keep faces visible and put text over the lower portion with a dark fade.

Selection-pass notes (before implementation): all six selected files exist and were visually inspected locally. A portrait inspection candidate was rejected for the wide-hero crop. Missing candidates 27ZRC7v and fJwMmzx were skipped; no unavailable file is selected. No raster edits, browser tests or application changes performed.

## Implementation scope and acceptance
- Add an optional photo prop to PageHero, backed by typed metadata for these six selections. Plain heroes remain available; Home, Privacy and 404 are unchanged.
- Keep existing title/subtitle/eyebrow text, links and slots. Retain the roughly 50svh content-driven hero height and existing spacing, with image cover rendering and the shared cinematic overlay fading into black.
- Use desktop/mobile object-position values per photo; contain the photo inside the hero and render the matching photographer credit near it. Images use Astro assets, responsive widths and eager loading for the first viewport.
- Use the existing six photos without raster edits, mirroring or added animation.
- Verify six generated hero images/credits and existing links/content, asset existence and a production build. Visual crop/text overlap on desktop/mobile is left to the user; no browser/server/commit/push.
- Files: PageHero.astro, page-hero-photos.ts, the six page frontmatters/hero props and this spec. Preserve unrelated background and lightbox working changes.

## Verification
Production build passed (9 pages); generated-page checks passed for all six hero selections/credits, responsive asset files, shared fades, crop metadata and one h1 per page. Existing hero text/actions and Home/Privacy/404 source are unchanged. git diff --check passed. No browser testing or deployment performed. User review: face/car visibility, title contrast, mobile crops and button wrapping.

## User image/label revisions
Cars hero now uses Nm3VZrx; Subteams hero uses jxKTp85, with Paul Seizinger credits. About’s body team photo (Axel Grobe, not its hero) now uses qd82Dcw. Remove all small green eyebrow labels from inner-page heroes, including Join; preserve primary headings, descriptions, actions and other in-page labels. Build and generated content checks; user reviews crops.

Recruitment-flow update: /join was subsequently removed at user request. Its hero selection is now historical; all recruitment links open the existing Google Form in a new tab. Other photo heroes remain active.
