# LinkedMSP - GitHub / Netlify review deployment checklist

## Purpose
Deploy V15 to a temporary Netlify review URL only. Do not change the live linkedmsp.com DNS, SiteGround hosting, or custom SSL certificate during client review.

## Repository
1. Create a **private** GitHub repository named `linkedmsp-website` (or preferred name) with no pre-populated README/.gitignore/license.
2. Extract this package into a clean folder; the project root is the folder containing package.json, index.html, netlify.toml and src/.
3. In a terminal opened in that folder, run:

   git init
   git branch -M main
   git add .
   git commit -m "LinkedMSP V15 staging review"
   git remote add origin https://github.com/YOUR-GITHUB-USERNAME/linkedmsp-website.git
   git push -u origin main

   Replace YOUR-GITHUB-USERNAME with the actual GitHub account or organization owner. The GitHub CLI/web UI must create the remote repository before push.
4. Don't commit WordPress SQL exports, private SSL certificates/keys, wp-config.php, environment secrets, or local build outputs.

## Netlify
1. Add new project -> Import an existing project -> GitHub, then select the private repository.
2. Set build branch main, build command `npm run build`, publish directory `dist`, and base directory repository root (unless you nested the project).
3. Publish to a temporary `*.netlify.app` hostname. **Do not attach linkedmsp.com yet.**
4. Review the build log, homepage, all inner pages, mobile layouts, active threat, forms, links, videos, and 404 terminal.
5. The repository contains a `netlify.toml` SPA fallback. Unknown URLs display the React terminal, but currently respond with HTTP 200. Fix real HTTP 404 responses before the final production switchover.
6. Enable Netlify Forms detection in the dashboard and deploy again if needed. Submit a test form on the review site, check the Forms dashboard, email notifications, thank-you redirect, spam handling, and urgent-option preselection. Notify the client that the staging form is a test, not a live emergency intake service. If the form does not detect, confirm that the rendered index.html contains the static hidden form blueprint and its fields match the React form.
7. Configure staging privacy/access control if available; password protection depends on the Netlify plan. Regardless of access control, do not advertise or link the preview publicly. If needed, set an X-Robots-Tag noindex header on the review site only and remove it before launch.

## Review handoff
Share only the temporary Netlify URL, explain this is a visual/functional review, and ask the client to report differences. Keep the real site unchanged until approval and separate production testing.

## Known blockers from previous iterations
- This environment could not complete npm install/build (npm registry dependencies unavailable offline). Netlify's first deploy is the first full hosted build test.
- Forms still need end-to-end verification on the Netlify URL.
- The first News article image is screenshot-derived because the source media file was missing; replace with the original resolution asset if located.
- The terminal 404 currently returns HTTP 200 due to the SPA rewrite rule.
- John needs custom third-party SSL access at cutover; verify Netlify role permissions and externally generated CSR/certificate upload before promising that access.
