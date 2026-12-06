# LinkedMSP migration — integrated review build

This review package was reconstructed using the provided WordPress XML exports, the SQL database and the accessible `Website(9).zip` media/source package. The previously discussed V5 ZIP could not be retrieved from the working files, so its exact homepage cannot be guaranteed unchanged. The homepage is included as a faithful approximation and should be compared with the user's approved V5.

## Implemented for review

- Rebuilt responsive header with dropdowns, phone icon and Active Threat CTA
- Homepage hero, sections, media and animations
- About page: its original hero image, four core values, three commitments, founder image, original founder biography, related factoids and jump navigation
- Why Outsource IT: original feature image, six reasons, factoids and jump navigation
- Four main service group pages and underlying individual service URLs, populated from WordPress custom post meta
- Active Threat methodology; Contact and Get Started pages; News and article content
- Seven location pages, with city-specific ACF copy and original imagery
- Shared responsive designs and intersection-based scroll animation, with reduced-motion support
- Matching source URLs for original posts, services and location records wherever present in content.json
- Basic Netlify-compatible contact form markup with anti-spam honeypot; production submissions remain UNVERIFIED

## Still needs acceptance testing before any DNS/SSL change

1. Verify visual matching of desktop and mobile for *every* page against live WordPress, especially the current approved V5 homepage.
2. Test form submission on an actual staging Netlify deployment, including email notifications and thank-you redirect. Do not assume local dev submissions work.
3. Confirm every link, asset, animation, responsive menu, legal page and service section.
4. Confirm deployment build runs with a fresh `npm install` on a compatible development machine; source JSX syntax was validated here but the full Vite build was blocked by the Rollup native optional dependency missing from the uploaded Windows node_modules.
5. Compare live sitemap with migrated routes; install any necessary redirects and confirm SEO titles, canonical URLs and metadata.
6. Confirm custom SSL private key and certificate chain are handled only through secure hosting configuration, never committed to the repository.

## Local preview

Extract the ZIP, open the `Website` folder in VS Code, then:

```powershell
npm install
npm run dev
```

Open http://localhost:5173 in Chrome.

The live WordPress website and its hosting settings were not changed.
