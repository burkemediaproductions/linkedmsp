# LinkedMSP V9 — focused comparison release

- Built from **V8**, with homepage React and styling kept untouched.
- News index: original left-aligned translucent text panel with the full live reference wording; photographic featured + stacked articles using the four original article records and their real URLs.
- News images: article featured-image mappings reconstructed from WordPress SQL: 2214 -> `dskjbf_23fh.jpg`, 2216 -> `dflknf_3b.jpg`, 2220 -> `hgfuyb_65e-1.jpg`. Post 2212 originally references `_thumbnail_id=2279` (`2019/08/cyber-security-1.jpg`), absent from supplied files; a local cybersecurity image is used as a **temporary visual fallback** rather than a missing image or off-site URL. Replace with original attachment for exact fidelity.
- Cybersecurity: restored arrow separators in the six-part approach; adjusted introductory picture and copy panel arrangement; picture first on mobile.
- Service group CTA: replaced airplane picture with original `lets-get-started.webp` blue keyboard button. Copy retained from V8 pending exact WordPress block-level comparison.
- Get Started hero: retained original autoplay video but converted centered overlay into bottom-left translucent content panel and restored body wording from page export (`content.json`).
- All newly added styling scoped to inner pages. The homepage is intentionally not modified.

## Still required before production

1. Browser visual review at desktop and mobile widths; this environment may not be able to run Vite dependencies.
2. Compare every blog image against live; recover the 2019 first-post attachment from WordPress media.
3. Finish the exact WordPress CTA block text/spacing and form submissions on deployed Netlify.
4. Validate live route/SEO comparisons, all pages and Netlify certificate permissions.
