# Next generation car teaser

Add the unnamed newest car using the supplied covered-car render. “Coming Soon” is a temporary descriptive label, not an announced car name. No dates, class, technical specifications or performance values are supplied.

## Scope

- Copy `C:\Users\andre\Downloads\ARISTURTLE_veil_teaser_front34.png` unchanged to `src/images/garage/gallery/next-generation-teaser.png`.
- Add the teaser first in the garage data and feature it in the existing Home car section. Rhea becomes the first archive link, retaining generation 08.
- Support teaser artwork separately from the historical drawing treatment. Preserve the existing car entries and gallery behavior.

## Acceptance criteria

- Cars selector and car sections include Coming Soon before Rhea.
- The new entry displays “In development”, the original render and brief reveal copy, with no dates, empty specification headings or fabricated figures.
- The teaser has no drawing filters, mirroring or image cropping, and is excluded from the gallery/lightbox like all main thumbnails.
- Home features the teaser with “To be revealed” and links to its Cars entry; all nine existing car entries remain accessible.
- At 320, 390 and 639 CSS pixels wide, the Home teaser starts with the full-width, uncropped render at its natural aspect ratio. The caption starts 1.25rem below it, aligned with the archive heading. The image and caption share one link.
- At 640px and above, retain the existing Home teaser overlay. Other car features keep their existing layout.
- Production build passes. Browser review is performed by the user.

## Future content

Replace the temporary label and add dates, technical details and gallery photos when supplied by the team.
