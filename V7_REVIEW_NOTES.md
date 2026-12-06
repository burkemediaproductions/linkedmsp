# LinkedMSP V7 — Page Hero / Mobile Layout Review

Built from the exact user-supplied LinkedMSP Integrated Review V6 (1).zip. No changes were made to the live WordPress website.

## Changes
- Kept the approved homepage React structure and its styles unchanged.
- Parent / inner page heroes now fill the available browser height up to the original WordPress maximum of 760px; responsive adjustment for tablet and mobile.
- Hero section anchor links no longer display red/orange underlines unless hovered, focused, or pressed.
- About page's Core Values section uses a pale gray section background and white content cards, like WordPress.
- About Core Values mobile image / factoid layout uses a deliberate overlapping card with correct stacking and no clipped shadow. Similar stacked cards within gray sections share the correction.
- Each service-group hero now uses its original WordPress service-group featured image according to database termmeta (Outsourced IT Support ID 2277, Cybersecurity Services ID 2353, Market-Specific Solutions ID 2276, Compliance ID 2843).
- News page uses its own News-Page.webp asset, rather than the About hero.
- Get Started page embeds original get-started.mp4 hero video, muted autoplay loop playsinline, with the original get-started-still.webp poster/background fallback.

## Still requires review before deployment
- Run `npm install` and `npm run dev` on your computer; this environment could not finish dependency installation, so a completed Vite build or browser visual check was **not** verified here.
- Compare desktop and mobile at matching browser sizes, especially About and all service groups; card overlap and hero crops can vary by viewport.
- Visually inspect the original WordPress service-category hero photo vs the image stored as that category's featured image. The direct WordPress term featured images are used here.
- Netlify form processing, accessibility and SEO, SSL certificate management, and complete content fidelity are not production-approved.
- Do not replace the live WordPress website until those validations are complete.
