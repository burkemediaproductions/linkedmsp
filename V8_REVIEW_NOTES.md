# LinkedMSP V8 – Service-Group Page Fidelity Pass

## Source of truth
All four service-group hero introductions are taken verbatim from the original `pja_termmeta.page_welcome` fields in the supplied WordPress SQL backup. The original service descriptions in V7 are retained; the four Compliance entries are now assigned to the correct group. The Cybersecurity six-part method content and image mappings use `5-part-approach` posts and postmeta from the original WordPress backup, retaining the original wording, media, and ordering. No copywriting changes were applied to the approved homepage.

## Restored layouts and content
- Outsourced IT Support: all eight original service entries, long descriptions and factoid panels, gray background, white offset cards, and custom bullet artwork.
- Market-Specific Solutions: all eight industry entries and original “Other Industries We Have Helped” list.
- Compliance: CMMC, NIST, HIPAA, and PCI with original prose, source links, badges/graphics and images.
- Cybersecurity: “The Linked MSP 6-Part Approach,” six sections (Govern, Identify, Protect, Detect, Respond, Recover), original framework graphic, and supporting risk/cost content.
- Service-group CTA: a two-column gray-background feature with original Get Started photo and group-specific explanatory text. The prior generic centered CTA has been removed from these pages.
- Mobile: image extends toward the right viewport edge, with media elevated above white content panels and the overlapping factoid card.
- Section tab links target original service slugs and Cybersecurity section IDs.

## Limitations and checks before publishing
- This is a staging review, **not production-approved**.
- The build could not be run here: offline npm install failed because the dependency cache is empty. Run `npm install && npm run build` on your machine.
- Visual comparison against live WordPress is still needed at the same 1440px and 390px widths, including every service section and the approved homepage.
- Confirm that the Cybersecurity risk/cost sections match the live imagery, graph/chart components, and copy (we restored the prominent text but not every dynamic chart behavior).
- Recheck all outbound links, contact form delivery on Netlify, metadata, redirects, accessibility and SSL certificate process before DNS cutover.
- WordPress live site was not modified.
