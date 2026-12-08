# Linked MSP forms and favicon deployment check

## Forms
- Distinct forms in Netlify Forms dashboard: `contact`, `get-started`, `active-threat`, `get-it-help-now`.
- `index.html` contains four hidden static definitions (`<form name="..." netlify ...>`), including all conditional field names.
- React forms submit URL-encoded data to `/` using `fetch` and include matching hidden `form-name`.
- Spam: Netlify honeypot field `bot-field` on each form; Akismet is provided by Netlify.
- UI success/error message appears only after a successful/failed HTTP response; local Vite previews do not send messages.
- Active Threat / Get IT Help Now preselect urgent help. Call (833) 546-5336 for emergencies.

## Netlify configuration and live QA (required)
1. Push this project to the connected repo, confirm a successful production deploy.
2. In Netlify project > Forms, enable automatic form detection. Confirm all four names appear after deploy.
3. Submit one realistic test via each form; verify fields appear in Verified submissions and check the Spam tab too.
4. Set **form notification email** in Netlify for each desired form; form processing alone does not guarantee John will receive emails.
5. Test active-threat and `?reason=urgent` selection, honeypot rejection, and mobile validation.
6. Confirm favicon and install icons across browsers; clear browser icon caches as needed.
7. Leave production DNS/SSL untouched until launch authorization.

## Notes
Client-side AJAX reports an HTTP response, but you must verify that submissions are actually accepted by Netlify. If Netlify form detection is disabled, these forms may not be processed.
