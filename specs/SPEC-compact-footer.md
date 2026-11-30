# Compact footer

User approved the proposed footer simplification, 2026-11-30.

Visual thesis: restrained charcoal contact area, small logo, thin dividers, green hover states.
Content plan: two areas (identity/contact and social/actions), followed by copyright/privacy.
Interaction thesis: standard links and existing hover/focus styles; no new animation.

Scope: Footer.astro and unused footer navigation data only. Do not change the header,
analytics consent controls, contact data used elsewhere, or page content.

Acceptance criteria:
- Left: existing Aristurtle logo, Aristotle University of Thessaloniki, Thessaloniki/Greece,
  and team email. No team leader, phone, full postal address or placeholder legal number.
- Right: exactly three existing social links plus Join Us and Become a Partner (/sponsors).
- Remove General and Explore navigation lists; bottom row retains copyright/privacy link.
- Two columns from md breakpoint; single stacked column on mobile. Site gutters/fonts remain.
- Reduce main padding from 64/96px to 40/48px; links retain clear focus and 44px touch targets.
- Internal links honor BASE_URL; external social links retain safe new-tab attributes.
- Production build/local checks pass. User handles browser review; no server or push.

## Verification
- Production build passed (10 pages); `git diff --check` passed.
- All 10 built footers contain the logo/home link, email, three external social links,
  Join Us, Become a Partner and analytics privacy. Social link safety attributes retained.
- Removed link-list headings, leader/phone/address/placeholder number from the footer.
- Removed unused footerColumns data and three obsolete footer placeholder tracker rows.
- No browser/server started. User review: compact desktop/mobile layout and link spacing.

## Revised layout (2026-11-30)
User rejected the logo/two-column treatment and approved a layout closer to the original.
This supersedes the earlier visual/content criteria:
- Three left-aligned columns: Contact (email + city), Links (Join Us + Become a Partner),
  Follow (three social links). Single stacked column on small screens.
- Remove logo/university block, arrows and all link underlines; keep plain muted links
  with green hover/focus, Sansation and the existing charcoal background.
- Retain small copyright/privacy row and reduced padding. Do not restore personal
  details, full address, repeated sitemap lists or placeholder organization number.
- Only Footer.astro changes; build/local checks, no browser/server or push.

## Contact and location additions (2026-11-30)
User requests Team Leader Georgios Stefanidis and bold (+30) 6937690641 in Contact,
plus a Location column containing Aristotle University of Thessaloniki, Greece and
the supplied Google Maps link. Preserve existing email, action/social/privacy links.
Update shared current contact fields only; historical season-member data is unchanged.
Phone is a clickable tel:+306937690641 link; Maps opens safely in a new tab.
Layout: one column on mobile, two on small screens, four on desktop. No browser/server/push.
