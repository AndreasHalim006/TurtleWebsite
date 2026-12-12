# ARISTURTLE launch audit · 12 December 2026

## Local release checks

- Built production for https://www.aristurtle.gr/ and preview for /TurtleWebsite/. Checked eight HTML pages per build for local links, fragments, asset paths, unique IDs, heading count and indexability. The seven public pages have canonical URLs and social metadata. The 404 is excluded from the sitemap. No editor files are published.
- Inspected the Rhea sharing image. Checked the page hero, home, about, subteam and car gallery credit rendering in source. Reviewed public text for placeholder markers, common spelling errors and stale labels. The covered ninth car is intentional. Thetis and Thetis DV share a generation.
- Astro diagnostics passed. All seven consent regression tests passed. The archive packaging script checks the production origin, rejects preview HTML and verifies the ZIP entry list and CRCs.
- Chromium tested all eight pages at widths 375, 390, 430, 768, 1280, 1440 and 1920. No page overflow, unexpected console errors or uncaught exceptions were detected. These were desktop browser viewports, without physical phones or Safari.
- Tested keyboard skip navigation, header hide and return, reduced motion, recruitment and contact anchors, season switching, More/Less, Rhea filtering, next photo, Escape, Show all and a preview car deep link. Intercepted requests on a simulated production host. No tracker loaded initially or after rejection. Acceptance requested the mocked tracker once. Withdrawal persisted rejection and did not request another tracker.

## Public links

The initial audit checked 74 public HTTP(S) destinations. IT.AUTH now uses its working homepage. The final sponsor revision uses the AUTh English homepage, rc.auth.gr, ece.auth.gr and the Greek HIT page at www.imet.gr/index.php/el/. All four replacement destinations returned HTTP 200. The standalone request client could not verify the HIT certificate chain, but Chromium loaded the Greek page successfully. The Bronze listing now uses the supplied HITlogoGR.png.

The site owner confirmed ABB and Navios work. Their original links remain in place. The former CERTH link was replaced by HIT. Sponsor tiers still require team confirmation.

The recruitment form opened with the 2026–27 title. No submissions, emails or calls were made. Email syntax was checked. Contact ownership, inbox delivery and the form's submission flow remain unverified.

## Before publishing

- Confirm the 2024–25 archive cutoff, team leader details, sponsorship tiers and subteam approvals. No newer roster was available locally. The current car thumbnails remain in use.
- Follow [the Plesk guide](PLESK-LAUNCH.md) and test the selected server rules on the host. Review actual device rendering and the final www domain after staging. No DNS, deployment or server changes were performed.
