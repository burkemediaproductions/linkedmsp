# LinkedMSP V12 — design fidelity and forms review

## Changes
- Restored the original server-room image (`jhsdh3ubf.jpg`) in **The Cost of Cyberattacks**, with a landscape frame and overlapping source card closer to the live WordPress design.
- Rebuilt the footer to follow the original site's centered copyright/contact line, three link columns, and BurkeMedia branding.
- Restored the *Active Threat* hero's distinctive lower-left translucent panel rather than the generic centered/blue-overlay hero.
- Added an expanded Contact/Active Threat inquiry form, including separate first/last names, company, phone, email, reason radios, conditional urgency and services sections, message, and consent options.
- Form has a Netlify-compatible hidden HTML form for deployment detection. `?reason=urgent`, `?type=active-threat`, and Active Threat route can preselect urgent assistance. Localhost form submission intentionally displays a warning instead of pretending to send.
- Restored the Contact page hero, contact info/representative image, and form layout using source media.
- About and Services are dropdown-only navigation parents, with About Linked MSP and Contact Linked MSP links under About.
- Preserved the existing methodology card style and increased spacing above its call-to-action.

## Testing still required before live cutover
- Full npm build and visual browser comparison across desktop/tablet/mobile.
- Live Netlify form detection/submission, recipient notifications, anti-spam, privacy consent, urgent routing; this ZIP is not an operational emergency reporting channel yet.
- All page content and meta tags against WordPress, all routes, accessibility (including keyboard menus), SSL/certificate access, redirects, analytics, and search-engine indexing.

## Local preview
Run `npm install` and `npm run dev` in `Website`, then open the URL Vite prints.
