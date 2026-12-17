# Team portrait quality

- Verify all 273 unique portrait paths across 275 season entries. Preserve the existing top-aligned 3:4 crop, member assignments and team photos.
- Use the matching pre-compression sources from the parent of ae1b83b for 216 portraits. Leave the 57 already matching files untouched.
- Preserve original JPEGs byte for byte. For PNG sources, generate a high-quality version in the existing site format without upscaling or reducing the current pixel dimensions.
- Check all portrait links in the built Team page and compare decoded images against the sources at portrait display sizes.

## Responsive portraits

- Generate top-aligned 3:4 WebP images at 240, 360, 480 and 672 pixels wide, quality 92, for every distinct local member photo. Retain the original URLs as fallbacks.
- Keep original images in the two-column phone layout. Use responsive sources from 768px and match the four- and six-column grid in the sizes attribute. Keep lazy loading and remove hover scaling and transform transitions from portraits only.
- Confirm each of the 275 entries references four valid files and each generated file has the expected dimensions.

## Member contact and hover

- Keep all portraits stationary. On hover or keyboard focus, draw a thin green line along the bottom of the portrait and highlight the email. Respect reduced motion.
- Show a visible mailto link below the member details for each of the 166 nonempty email records. Allow wrapping on narrow screens. Leave the 109 empty records without a link.
- Verify each destination against its season record and preserve all 275 portrait entries.
