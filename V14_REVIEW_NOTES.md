# LinkedMSP V14 Review Notes

- Home Latest News now uses the same photograph-led large-feature-and-three-side-articles layout as the live website.
- All four News articles keep original WordPress titles, categories and authors. Individual article pages now show a date/byline/category bar separately from the original featured image, plus More News and related items.
- First article's original image is **not in the supplied WordPress uploads**. The correct visible image was cropped from the screenshot supplied on December 5, 2026, for review fidelity. Replace with the full-quality WordPress file before production if available.
- Desktop active/hover underline turns coral after the header becomes dark on scroll. Mobile nav unaffected.
- Scroll-to-top button appears after 300 px, and uses smooth scroll.
- Branded 404 page in React. **The live WordPress 404 page could not be retrieved** for exact comparison. The current Netlify SPA rewrite returns HTTP 200 for unknown paths (soft 404): a production 404 response requires routing review before launch.
- Visible Netlify mention removed from local form submission message. Hidden form registration is retained for actual Netlify submission collection. Form delivery and redirect behavior still require post-deployment tests.
- Preserve prior V13 homepage text and existing service pages.
- This is a review build until npm build and browser visual checks succeed.
