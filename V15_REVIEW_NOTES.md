# LinkedMSP V15 — Original terminal-style 404

Replaced the generic 404 component with a React recreation of the original WordPress Tangible HTML/CSS/JS supplied by the site owner.

- Reproduces the dark terminal, three window-control dots, Linked MSP Console title, typewriter-style 404 messages, blinking cursor, automatic help menu, keyboard prompt, and scrollable output.
- Implements `help`, `list`, `contact`, `threat`, `start`, `factoid`, and `clear` commands.
- The `list` command uses the exported service groups; links open their real React routes.
- The `factoid` command uses 49 usable text/source pairs exported from the WordPress SQL backup. The original runtime requested 90 randomly selected entries; only 49 source-backed factoids were extractable from this dump.
- Uses React text rendering instead of interpolating untrusted input into `innerHTML`.
- Normalized the typo in the supplied contact phone text to (833) 546-5336, as used across the existing website.
- Existing React pages and homepage remain unchanged.

## Before production

The Netlify SPA fallback currently rewrites unknown paths to `/index.html` with HTTP 200, even when the React 404 console displays. Verify whether an actual HTTP 404 is important for your SEO/crawl policy. If so, configure edge/server routing or a purpose-built static 404 response before launch. 

The visual build still requires browser QA across desktop and mobile; also test the terminal commands and navigation with keyboard and touch devices.
