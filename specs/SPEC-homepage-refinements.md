# Homepage refinements: items 20?26

Authorized 2026-12-01. Items 17 and 19 are explicitly excluded.

Visual thesis: retain the existing image-led dark homepage, with cleaner result labels and accurate team/car information.
Content plan: mirrored hero photo; approved team identity and 200+ historical students; thirteen concise podiums; unchanged three discipline cards without the redundant CTA; corrected car generations; selected final recruitment photo.
Interaction thesis: preserve existing reveals and links. Fit podium text to available width at load, after fonts load and on container resize; introduce no animation or controls.

## Acceptance criteria
- Mirror only the homepage hero image horizontally, leaving source assets and text normal.
- Use exactly: Aristurtle is the electric and driverless Formula Student team of the Aristotle University of Thessaloniki. Since 2013, more than 200 students have been part of Aristurtle. Retain the historical count audit and its recalculation guidance; remove 00 student/major placeholders.
- Keep all 13 podiums newest-first with unchanged ranks/disciplines/dates. Display FS for Formula Student and FSAE for Formula SAE. Keep competition and year together.
- Every podium placement, discipline and competition/year paragraph stays on one line. Measure actual available text width and reduce only overflowing text, restoring original sizes on wider containers. No ellipsis, clipping or horizontal overflow. User checks at 320px and 1280px; browser testing is not authorized.
- Source link reads View competition results ? and retains its exact URL and safe external-link attributes.
- Remove only the Get to Know Our Cars button below disciplines and its wrapper. Keep the nav and car-section links.
- Store explicit generation metadata: Rhea 8, Calypso 7, Persephone 6, Nemesis 5, Thetis DV 4, Thetis 4, Iris 3, Eve 2, Electra 1. Render archive numbers 07,06,05,04,04,03,02,01 without index arithmetic. Keep all destinations/order.
- Use LBkhj7c-20260815_21-41-17_0125_Kai.jpg for final recruitment CTA, with ?FSG / Shengkai Sun credit. Preserve existing fades and CTA actions; other photo usages unchanged.
- Mark 20?26 implemented awaiting user browser review, with this spec linked. Do not mark accepted or touch 17/19.
- Build, generated HTML/content checks and local text-fitting logic checks pass. No dev server, browser, commit or push.

Files: index.astro, site.ts, fsg-media.ts, PodiumGrid.astro, podium-text.ts, garage.json, cars.ts, CarJourney.astro and this tracker/spec. Preserve unrelated working changes.

## Verification
- Production build passed: 10 pages. git diff --check passed.
- Generated homepage checks passed: mirrored hero class/style, approved identity/historical-count copy, 13 ordered podiums and 39 fitting hooks with FS/FSAE/year labels, exact source URL and link wording, removal of only the redundant CTA, eight archive links with the specified generation numbers, selected recruitment image/credit and preserved main CTA actions.
- Local tests of the actual transpiled text-fitting code passed for long-label shrinking, restoring default size when more space is available, refitting on resize, unchanged text and ignoring height-only ResizeObserver changes. These use simulated element measurements; they do not establish browser appearance at specific viewport widths.
- Existing car data is unchanged apart from generation metadata; excluded tracker items 17/19 unchanged. No source images modified.
- Browser review left to user: mirrored hero framing, all podium lines at 320px and 1280px (including after resize), archive numbering and final photo crop. No browser, dev server, commit or push.

## Align podium labels (2026-12-01)
User requests third-place labels at the same vertical position within each flex row. Keep fixed line boxes for the rank, discipline and competition text so fitting a long discipline does not change content-block height. Retain bottom-aligned tiles, rank emphasis, single-line fitting and result order. User accepted items 20?26 as finished; leave 17/19 unchanged.

## Maximize discipline titles (2026-12-01)
User wants the black uppercase discipline titles as large as possible. Use responsive inline SVG text with the existing Sansation bold font, fitting each whole word to 98% of the card content width through textLength/spacingAndGlyphs. Keep the text centered and inside its frame at every width, preserve a semantic h3 and accessible name, and leave all topic links/photos unchanged. No JavaScript fitting or motion needed.

Final discipline-title direction: revert the black/stretched SVG trial. Use ordinary white Sansation bold uppercase h3 headings at 24px, centered at the top of each card, with the original photo fade. No short descriptions.

Discipline title update: use normal white bold Sansation text, sized per word to fill the card content width. Measure intrinsic text width at a reference size and scale only font-size, keeping normal glyph proportions. Refit after fonts load and on width changes; no SVG, stretching, wrapping or truncation.

## Reference cut-out panels (2026-12-01)
User supplied a visual reference clarifying the intended effect: white rectangular title panels with the existing photograph visible through the lettering. Apply white backgrounds and black text with screen blending inside each isolated photo card; black text reveals the backdrop while the white panel remains opaque. Preserve normal bold Sansation proportions, semantic h3 headings, uppercase/full-width fitting, topic links and credits. Keep the upper image area lightly shaded so photo detail remains visible through the letters, with a dark lower fade for links. Text fitting must subtract panel padding. No raster edits or SVG text. Build/local checks; user reviews the compositing in the browser.

## Accepted discipline-title treatment
User approved removing the white cut-out panels in favor of large white uppercase titles directly over the photos, with normal proportions and a thin green underline. Keep titles centered at the top, existing fit-to-width behavior and topic links below. Restore the original photo fade for contrast. This supersedes the reference cut-out panel trial.

Discipline header refinement: fit Mechanical once and apply the exact same font size to Electrical and Software, recalculating after font load/resize. Add an Explore Our Subteams arrow button beside the section heading at the top right, using the existing car-section button style and base-aware /subteams link; allow the header to wrap on mobile.

Car header alignment correction: user screenshot shows the eyebrow, heading/button group and description distributed horizontally despite the intended source layout. Replace nested header flex markup with explicit grid areas for eyebrow, title, explore button and summary. Desktop button shares and vertically centers within the title row; eyebrow is above the title and description below. At narrow widths, stack elements. No browser check authorized; validate emitted layout rules locally.
