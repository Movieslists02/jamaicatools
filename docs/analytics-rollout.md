# Consent-aware audience measurement

The optional GA4 integration uses the public production measurement ID G-TQ6XRGT74K (configured in .env.production). Without a valid measurement ID it is disabled. It only runs on the canonical origin (https://jamaicatools.com), after express first-party Analytics consent. It sends manual page views only for recognized public routes without query strings or fragments. It does not instrument tool input, file content, contact-form fields or search fields. On recognized canonical pages it also records a small allowlist of static business action names, after explicit Analytics consent and tag activation. No document values or personal details are included. See launch-and-growth.md for the GA4 custom dimension and interpretation. Cross-tab withdrawal pauses collection and attempts to clear standard GA cookies. Consent version 2 asks returning visitors to make a fresh choice when the new provider is introduced.

## GA4 settings before activation

- Standard Google Analytics 4 property for JamaicaTools; Jamaica reporting time zone and JMD.
- Web data stream for https://jamaicatools.com.
- Turn off all enhanced measurement, including automatic browser-history page views. Manual page views in the SPA are already managed by the integration.
- Do not enable Google signals, user-provided data collection, advertising personalization or product linking for this analytics rollout.
- In the web stream's data-redaction settings, keep email redaction enabled and review query parameter redaction.
- The verified production stream uses `VITE_GA_MEASUREMENT_ID=G-TQ6XRGT74K` in the tracked `.env.production`. This is a public measurement destination, not a secret or API credential. Do not override it with a fake/test ID on Netlify.
- Keep the existing Google-certified advertising consent messaging. GA4 is optional and independent of the existing AdSense tag; the integration does not replace the advertising consent system.

## Local checks

```sh
npm ci
npm test -- --run
npm run lint
npm run audit:site
npm run audit:adsense
npm run build
npm run test:analytics:browser
npm run test:browser
```

For an isolated alternative build, set VITE_GA_MEASUREMENT_ID during the build and ANALYTICS_TEST_ID to the same ID when running the analytics fixture. The analytics browser fixture intercepts all network requests, serving local built files and a stub Google tag. It must not create artificial Analytics activity on the live property. If Playwright's bundled Chromium is unavailable, install a supported Chromium and set CHROMIUM_EXECUTABLE to its actual executable path.

## Release gate

Review both browser test suites, the updated policies and the GA4 settings before the single planned Netlify release. On the deployed site, verify the Analytics tag is absent before opt-in and after reject, present after explicit opt-in on a known canonical URL, and silent following withdrawal. Check Google Analytics Realtime for a real consented verification visit; don't repeatedly generate sessions or traffic to inflate metrics. Verify that the crawlable build, consent choices, AdSense CMP and all existing tools still work. Analytics measures real use; it does not guarantee AdSense approval.
