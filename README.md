# JamaicaTools

A React/Vite application maintained by Betterworks Communication for people in Jamaica and the Caribbean.

## Development and verification

Use the Node version required by the installed Vite release (Node 22.12+ or a supported later even-numbered LTS).

```sh
npm ci
npm test -- --run
npm run lint
npm run audit:site
npm run audit:adsense
npm run build
npx playwright install chromium
npm run test:browser
npm audit
```

The build produces one complete HTML file per canonical URL in `dist`, the JavaScript/CSS assets, sitemap, robots.txt, ads.txt and a separate 404.html. It does not deploy or contact a live site. Browser checks run against a local HTTP server, use synthetic files, and block external requests. For an already-installed Chromium, set CHROMIUM_EXECUTABLE.

## Release scope

The public catalog contains six calculators, six image utilities and thirteen PDF utilities. The PDF and image operations use the device's browser; files are not sent to a JamaicaTools processing server. The catalog intentionally excludes the previous background remover, Office conversion tools, PDF encryption/decryption, OCR, repair and AI Studio until those are fully implemented and tested. Their original source code remains in the repository. The legacy AI function defaults to disabled; do not enable it without reviewing rate limits, cost controls, privacy and functionality.

All estimates are informational. Salary and income-tax tools support the 2026 calendar year and the scheduled 2027 calendar-year allowance, with published source links. Verify the 2027 rate before relying on it. Currency conversion can use an entered provider quote; test the external rate API separately.

## Production release checklist

1. Do not merge to the production branch until the owner approves a single Netlify deployment. If branch deploys are enabled, disable them before publishing a test branch to prevent unnecessary credits.
2. Confirm the Netlify build command is `npm run build` and publish directory is `dist`. Keep the existing environment variables private. Do not change DNS or domain registrar for this release.
3. Confirm real canonical URLs (including direct visits to nested routes) return 200, with one page-specific canonical URL; removed and nonexistent URLs return HTTP 404, not a green success status. Test reported aliases in Netlify: /tools/loan, /tools/bmi, /tools/currency, /tools/pdf, /tools/images.
4. Confirm Netlify's contact-form handling, SSL, apex/www redirects, sitemap.xml, robots.txt and ads.txt on the actual domain. The local server is not a substitute for Netlify's edge or form behavior.
5. Test live exchange rates and consent settings. Configure Google's certified consent management platform where required for personalized ads (EEA, UK, Switzerland). The custom cookie settings alone do not demonstrate certification. Review Auto ads exclusions for low-content pages and forms; never place ads too close to download controls.
6. Submit the corrected sitemap in Search Console if needed, monitor validation and indexing, and review actual traffic and usage. Don't reapply for AdSense until public deployment and checks are clean. No local audit guarantees approval.
7. Maintain source-based local guides, retest tools periodically with small and large files, respond to user feedback and update financial assumptions when official rules change. Do not buy or artificially inflate traffic.

Google's public guidance: https://support.google.com/adsense/answer/10015918 and https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics . Consent requirements: https://support.google.com/adsense/answer/13554116 .
