# Direct recruitment form links

Authorized 2026-12-11.
- Delete src/pages/join.astro and stop generating /join.
- Keep the existing Google Form URL as the single recruitment destination in site.ts. Header Join Us, footer Join Us, both Home recruitment buttons, Team CTA and both Subteams recruitment buttons open that exact URL with target=_blank and rel=noopener noreferrer.
- Keep internal navigation base-aware; never prefix the external form URL with the site base. The external Join item is never marked aria-current.
- Remove unused Join-only benefits and hero photo metadata/import; preserve actual image files and unrelated sections/work in progress.
- Build with the GitHub Pages base, then check every recruitment link's exact URL/target/rel and ensure no generated /join route or local links remain. Browser testing remains with user; no server or push.

Verification: GitHub Pages subpath build passed (8 pages). All 21 recruitment links across generated pages use the exact form URL, target=_blank and noopener/noreferrer; the Join navigation item has no aria-current. No /join route or local links remain. Browser review left to user; no deployment.
