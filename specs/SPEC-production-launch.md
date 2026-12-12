# Production launch

Preserve the full-bleed photography, Sansation typography and current section order. Use the existing wordmark over a dark car photograph for sharing. Keep existing reveals and keyboard navigation, including reduced motion. Retain the ninth-car teaser, roster and contacts.

## Acceptance

- Build seven indexable pages at https://www.aristurtle.gr/ with distinct descriptions, canonical URLs, social cards using a 1200 × 630 image, organization data, robots and sitemap. Exclude the 404 and mark all GitHub preview pages noindex. Neither build publishes the editor.
- Check both root and /TurtleWebsite/ builds for broken links and assets. Run Astro diagnostics, consent tests and public URL checks without submitting forms.
- Test all eight pages at widths 375, 390, 430, 768, 1280, 1440 and 1920 for overflow and browser errors. Exercise navigation, reduced motion, consent with mocked tracking, seasons, subteams and car galleries.
- Package root build contents in a ZIP. Provide Apache and nginx redirects, 404 handling, deployment and rollback instructions separately. Record unresolved checks. No live upload or DNS changes.
