# Emit lightbox image assets

2026-12-11. Rhea's final two lightbox URLs reference absent build artifacts even though optimized thumbnails exist. Reproduced by comparing JSON URLs in built cars HTML with dist files.

- Generate static lightbox images through Astro getImage instead of serializing raw imported metadata URLs alone, so files are registered/emitted by the asset pipeline.
- Preserve source files, gallery order/counts, alt text and car names. Keep original GIF URLs/animation unchanged; verify any retained raw URL is present in build output.
- Preserve thumbnail-to-viewer index mapping after optimized URLs change. No lightbox UI or interaction redesign.
- Scope cars.astro; no unrelated background changes reverted.
- Build with SITE_BASE=/TurtleWebsite/ and verify every gallery JSON URL resolves to a nonempty image file in dist, including all four Rhea photos. Check each trigger index matches its source ordering. No browser testing, server or push.

Verification: production build with SITE_BASE=/TurtleWebsite/ passed (9 pages). All 106 lightbox URLs resolve to nonempty emitted files, all files passed Pillow image verification, all trigger indices are valid and cover each gallery, and all four Rhea photos are included. git diff --check passed. No browser testing or deployment performed.
