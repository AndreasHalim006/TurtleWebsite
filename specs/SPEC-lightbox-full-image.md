# Full-image car lightbox

User feedback, 2026-11-21. Supersedes the deferred status of item 10.

Scope: cars.astro lightbox markup/CSS, scripts/car-lightbox.ts, pending tracker.
Visual thesis: entire photograph on a dark canvas, minimal controls.
Content plan: car name, X, left/right arrows; no visible count or per-photo caption.
Interaction thesis: preserve keyboard arrows, Escape, focus return, gallery scoping,
and stale-request guards. No new animations.

Acceptance criteria:
- Constrain image to the available viewport with explicit width/height and object-fit:contain;
  grid/flex tracks allow shrinking (min-height:0/minmax(0,1fr)). No cropped image or overflow.
- Only car name, X and two arrow symbols remain in the normal visible interface.
- Keep accessible labels and a screen-reader-only photo count; loading/error feedback remains.
- Mark 1 and 6 completed, document all 117 downloads at src/images/fsg26/ and manifest path.
- Run build/local checks; browser test is left to user; no server or push.

## Local verification
- Production build passed (10 pages); isolated lightbox TypeScript check passed.
- Generated markup has exactly three icon buttons and a screen-reader-only count;
  all 115 gallery records include the car name. `git diff --check` passed.
- Browser verification remains with the user: check full landscape/portrait images,
  mobile/desktop viewport fit, arrows, X, car name and keyboard navigation.
- Items 1 and 6 moved to completed; download paths documented under item 1.

## Gallery follow-up (2026-11-21)
Render every available gallery thumbnail on /cars, removing the six-photo limit.
Keep lazy loading, responsive thumbnail sizing and existing lightbox behavior.
Current collection: 109 gallery thumbnails across eight cars.
The loader now also includes the existing animated GIF and renders its original
file to preserve animation. Build passed; generated HTML contains all 109 items.

Car thumbnails now use the first available gallery image through the shared car data,
falling back to the original main image only for an empty gallery. GIF thumbnails retain
animation. This also updates the featured car image on Home.

## Match legacy thumbnail/grid split (2026-11-21)
Supersedes the earlier inclusion of the main thumbnail in the gallery grid:
use gallery[0] as the main image, and show every remaining gallery image in the grid.
Grid count excludes the main image; lightbox retains all images and source-based indexing.
Restore Screenshot-2022-01-09-131814-1.png (Nemesis) and Screenshot-356.png (Thetis DV)
from the read-only old checkout into src/images/garage/gallery/, so both drawings
remain the intended first images. Expected gallery grid: 103 images across eight cars.
