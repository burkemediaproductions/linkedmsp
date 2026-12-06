# LinkedMSP migration audit

Source: user-provided WordPress ZIP and MySQL export.

- 57 published public-content records extracted: {'page': 11, 'service': 35, 'post': 4, 'location': 7}.
- 1666 public media assets copied (213.8 MB).
- Original custom LinkedMSP CSS saved in `reference/`.
- Website uses a custom child theme, Tangible Blocks, Advanced Custom Fields, Gravity Forms, and SEOPress.
- **This is a conversion starter, not a pixel-perfect or production-ready replacement.** Dynamic Tangible block templates, ACF relationships, custom post type routing, and Gravity Forms need review against the live website.
- Original WordPress SQL dump and private content are **not** included in the output.
- The live WordPress site is unchanged.

## Outstanding migration steps

1. Visually compare every page with linkedmsp.com, rebuild bespoke Tangible layouts as React components.
2. Map all custom service/market detail URLs and parent/child navigation; verify canonical URLs using a sitemap crawl.
3. Implement server-side form processing (Netlify Forms or Functions), spam protection, email delivery, consent, and end-to-end test.
4. Prerender each route as HTML for SEO and verify metadata, links, OG tags, sitemap and redirects.
5. Configure certificate and John’s least-privileged access in Netlify; confirm plan restrictions and resale terms. Never place certificate private keys in Git.
6. QA desktop/mobile, perform DNS cutover, monitor and roll back if needed.

## Data privacy

Raw SQL may contain contact submissions, users and security logs. Keep it private and do not commit it to GitHub. The output site includes public content only.
