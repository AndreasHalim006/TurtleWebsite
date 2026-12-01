# Aristurtle Website | Pending & Active Features

Tracker for review items and team leader notes.

Latest pass: [Full-image lightbox](SPEC-lightbox-full-image.md). Earlier: [Round two feedback](SPEC-feedback-round-two.md). Previous pass: [Pending feedback implementation](SPEC-pending-feedback-implementation.md).
Browser review is left to the user; no changes have been pushed in this pass.

---

## Active & Pending Features

---

### 17. Car thumbnails in garage
* **Status:** Pending ? graphic designer needed
* **Current State:** White-linework trial rejected; previous original-color drawings and light angled frames restored.
* **Action Needed:** Get help from a graphic designer to create consistent, high-quality car thumbnails with transparent backgrounds.
* **Notes / Input:** Car thumbnails in garage (make them transparent background with white lines or something better). User requested graphic designer assistance after reviewing the trial.

---



### 19. Organize the subteams
* **Status:** Implemented (Awaiting user browser review)
* **Current State:** Ten subteams in the user-specified order, with full English translations of the PDF explanations, paragraphs and bullet lists, without editorial additions or invented headings. Existing alternating layout retained; category eyebrows and short introductory explainers removed. Large names have green underlines; detailed explanations appear directly with More/Less only when text exceeds the preview. Shared Join list, Home links and Team count updated.
* **Action Needed:** Review all ten sections and expandable details on desktop/mobile.
* **Spec:** [Ten-subteam organization](SPEC-subteam-reorganization.md).
* **Notes / Input:** Names and order supplied by user; source PDF copied to specs/sources/Meet the subteams 2026.pdf. Source-page mapping is in SUBTEAM-CONTENT-SOURCES.md.

---

## Completed & Closed Features

* [x] **2. Πιο σκούρο πράσινο?** — Updated `--color-brand-orange` in `src/styles/global.css` to `#00A651` (classic racing green).
* [x] **11. No achievments in /cars** — Removed the placeholder achievements column from `/cars`; specifications table now spans full width cleanly.
* [x] **12. In /sponsors cto button on top** — Added "Become a Partner" and "View Current Partners" CTA buttons in the hero header of `/sponsors`.
* [x] **13. /theses for next version** — Shelved from active navigation and footer links.
* [x] **14. /blog no** — Deleted `/blog.astro` and purged all site references.
* [x] **15. /video no** — Deleted `/videos.astro` and purged all site references.
* [x] **16. /sponsor portal no** — Deleted `/sponsor-portal.astro` and purged all site references.

---

### 4. Photos apo subteams (Photos from subteams)
* **Status:** Completed & closed (accepted in round two)
* **Current State:** Replaced CAD imagery with credited FSG pool photos on Home department tiles, /subteams, and /team subdivision cards. Captions describe the actual competition scenes without claiming department identities.
* **Action Needed:** None.
* **Notes / Input:** use photos from the fsg pool

---

### 7. Photos in about (Photos on About page)
* **Status:** Completed & closed (accepted in round two)
* **Current State:** Preserved the completed four-photo gallery. Purpose/vision now shares a full-width FSG racing photo with a dark fade, open columns, and credited source; About intro uses a fully visible FSG team photo.
* **Action Needed:** None.
* **Notes / Input:** it's done. Make the background of the "Our Purpose Our Vision" section better

---

### 8. Subteam page (Dedicated `/subteams` page)
* **Status:** Completed & closed (accepted in round two)
* **Current State:** All eight subteams now have native expandable detail sections with activities adapted from `RECRUITMENT_2026.pdf`, found in the old local checkout. PDF page references and the seven-to-eight department mapping are documented in `SUBTEAM-CONTENT-SOURCES.md`.
* **Action Needed:** None.
* **Notes / Input:** I want the user to be able to click and see more info about the subteams. You can get the information from the pdf (maybe it is in the old folder)

---

### 9. Photos in /team page are cropped (Member portrait crop fix)
* **Status:** Completed & closed (accepted in round two)
* **Current State:** Every season hero photo now renders at its natural aspect ratio with `block h-auto w-full`, without aspect-ratio or object-cover cropping. Member portrait framing is unchanged.
* **Action Needed:** None.
* **Notes / Input:** I want the big team photo in every year to never be cropped

---

### 1. Φωτο απο fsg fss (Photos from FSG & FSS)
* **Status:** Completed & closed (accepted 2026-11-21)
* **Current State:** Retained FSG photo attribution after checking the source usage notice: it requires copyright source and photographer inside or near the photo. Removed repeated podium credits together with the removed tile images.
* **Action Needed:** None.
* **Notes / Input:** Download all the images from the fsg website and use them as the main pool of images for everythin (https://media.formulastudent.de/keyword/GR%20Thessaloniki%20U;fsg26 the keywords matter)
* **Round Two Input / Outcome:** Are credits necessary? Yes: source usage notice checked; discreet nearby credits retained.
* **Download Location:** All 117 photos are in `src/images/fsg26/` (132.4 MB, public display resolution up to 2048px). Source/original URLs, photographer names and hashes: `src/data/fsg-media-manifest.json`. Curated site imports: `src/data/fsg-media.ts`.

---

### 6. Pages to be on nav (Pages in navigation menu)
* **Status:** Completed & closed (accepted 2026-11-21)
* **Current State:** Direct navbar now hides after deliberate downward scrolling and reappears when scrolling upward. It remains visible near the top and while keyboard focus is inside it; tiny direction changes do not flicker.
* **Action Needed:** None.
* **Notes / Input:** I don't want a pages dropdown. I want all the pages to be on the navbar ready to be clicked
* **Round Two Input / Outcome:** Use the familiar show-on-scroll-up navbar effect.

---

### 10. Photos in /cars should open (Lightbox on click)
* **Status:** Completed & closed (accepted 2026-11-30)
* **Current State:** Full image fits the available viewport with explicit constrained image dimensions and object-fit:contain. Minimal visible controls: left/right arrows, X and car name. Counter is screen-reader-only. Full-gallery navigation, keyboard controls, loading/error feedback and stale-request protection remain.
* **Action Needed:** None.
* **Notes / Input:** it is a bit buggy: I see the previously selected image for a subsecond and I want to be able to navigate to the next images when zoomed
* **Round Two Input / Outcome:** Leave unfinished; do not change it in round two.
* **Latest Input (2026-11-21):** Show the entire image with only left/right arrows, X and car name; resume item 10.
* **Accepted (2026-11-30):** User confirmed item 10 is finished.

---

### 3. Achievments podiums apo g (Achievements & podiums from garage/history)
* **Status:** Completed & closed (accepted 2026-11-30)
* **Current State:** Text-only podium tiles in justified flex rows, preserving newest-first order and rank emphasis. Removed tile images and their credits. Uses the user-selected FSG 2025 photo fcvvbwW at 8% opacity, with a single nearby photographer credit. Each result shows only the year inline beside its competition name.
* **Source:** https://www.formulastudent.de/teams/fse/details/tid/738
* **Spec:** [Homepage podium results](SPEC-podium-results.md), superseding item 3 in the earlier team leader review spec.
* **Action Needed:** None.
* **Notes / Input:** I want them to be in a cool grid similar to google photos with the 1st places to be bigger and then the 2nd places and then the 3rd places smaller. Try to keep the newest to oldest in general if possible
* **Round Two Input / Outcome:** Remove tile images; use a different very faint section background; eliminate the empty right-hand grid gap.
* **Accepted (2026-11-30):** User confirmed this item is finished.

---

### 5. Last section of home to not be scrolled (Home car timeline unpinned)
* **Status:** Completed & closed (accepted 2026-11-30)
* **Current State:** Replaced the carousel with one large Calypso photo (user-selected latest car in the current garage), plus seven older cars as styled name/year links. Removed carousel controls and its unused script.
* **Action Needed:** None.
* **Notes / Input:** One dominant car photo, with part of the next slide visible so visitors immediately understand they can swipe.
Year and car name over a dark fade, using the site’s existing typography and green accent.
A thin, clickable year timeline below to show progress and let visitors jump directly to a car.
Keep previous/next controls visible on mobile as well as desktop.
Move “Explore Our Cars” beside the section heading, replacing the empty “next up” slide.
Keep natural vertical scrolling, manual swiping, and restrained transitions.
* **Round Two Input / Outcome:** Show only the latest car large; show the other cars through their names. User selected Calypso rather than Rhea.
* **Accepted (2026-11-30):** User confirmed this item is finished.

---

### 18. Add Rhea
* **Status:** Completed & closed (accepted 2026-11-30)
* **Current State:** Rhea (2024–2026) added first in the garage with its original side drawing, four supplied gallery photos, confirmed specifications and a short introduction. Home now features Rhea with a photograph; Calypso is in the archive links.
* **Action Needed:** None.
* **Spec:** [Add Rhea](SPEC-add-rhea.md).
* **Notes / Input:** Uses the supplied rhea_side.png, four selected photos, specs/rhea_notes.md and confirmed four motors at 35 kW each.
* **Accepted (2026-11-30):** User approved Rhea, including the mythology-inspired introduction.
