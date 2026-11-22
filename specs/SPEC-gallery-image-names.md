# Identify gallery images by car

User request, 2026-11-21. Rename all files in src/images/garage/gallery/ and update references.

## Naming
- First gallery image: `<car>-thumbnail.<original extension>`.
- Remaining images: `<car>-gallery-01.<extension>`, continuing in current gallery order.
- Lowercase hyphenated car names; use `thetis-dv` to distinguish the driverless car.
- Keep a crosswalk of old/new names and SHA-256 hashes in src/data/gallery-image-renames.json.

## Acceptance criteria
- Rename all 111 existing files, with no missing files, collisions or unused originals.
- All eight gallery arrays retain their order, lengths and exact file contents.
- Every first entry is clearly named thumbnail, so current drawing selection is unchanged.
- Preserve image formats, GIF animation and all image metadata; no raster processing.
- Update garage.json references; glob-based loaders and drawing bounds need no path changes.
- Limit filesystem moves to the verified workspace gallery directory.
- Production build and reference/hash checks pass. No browser/server/commit/push.

## Verification
Renamed all 111 files; SHA-256 comparison confirms unchanged contents.
All eight gallery orders and first-image selections are preserved, all references resolve,
and the generated page still contains 103 gallery controls. Production build passed.
No browser testing or server started; no commit or push.
