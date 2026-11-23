# Team and Driverless photo replacements

User request, 2026-11-23. Copy originals from Downloads; do not alter Downloads.

- Use 20190807_16-52-14_7987_klein.jpg for the 2018-2019 season hero.
- Use 913991779_1772796160479931_3496543463276856427_n.jpg for the Driverless subteam main image.
- Store copies in src/images/team-seasons/2018-2019.jpg and src/images/subteams/driverless-main.jpg.
- Import through Astro's image pipeline, especially the 9.3 MB season original.
- Preserve full natural aspect ratio for the season photo. Other season photos remain unchanged.
- Keep accurate plain-text credits from embedded IPTC: Johannes Klein (season),
  Ronja van Stokkom (Driverless), both Formula Student Germany.
- Scope: season content/schema, team.astro hero image support, subteams.astro local override,
  and the two new assets. Do not replace the global FSG pool or other subteam photos.
- Build and local reference checks; user handles browser review. No server or push.

Verification: build passed (10 pages). Both copied file hashes match Downloads originals.
Generated HTML references the new optimized images in the requested season/subteam,
with natural-height season rendering and accurate plain-text photographer credits.
No browser test or server launched. User review: 2018-2019 team photo and Driverless image.
