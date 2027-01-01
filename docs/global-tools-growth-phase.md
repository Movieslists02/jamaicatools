# International growth phase — 2027-01-01

## Product scope and cost guardrails

The next three additions solve distinct, recurring tasks: invoice generation, weekly work hours, and tip/bill splitting. All calculations and file generation run locally in the user's browser. No new dependencies, server calls, paid APIs, user database, subscription or payment service are introduced. Existing hosting limits still apply to normal site traffic.

Ten everyday tools are now available: the previous seven and these three. The homepage deliberately highlights six rather than adding a card for every tool. Each public tool has a working implementation, specific metadata, guide, example and related links. The new hourly-work invoicing guide connects practical workflows.

## Search-demand validation

The selection is based on recognizable worldwide search intentions, not a forecast of ranking or revenue. Before investing in more tools, compare Search Console queries, countries, pages and clicks after launch. Avoid adding regional clones or near-duplicate pages for keywords.

## Release gate

Run the complete regression suite before one authorized production release:

- npm test -- --run
- npm run lint
- npm run audit:site
- npm run audit:adsense
- npm run build
- npm run test:browser
- npm run test:everyday:browser
- npm run test:business:browser
- npm run test:analytics:browser

Keep the release non-production while verification is in progress. Do not initiate Netlify preview or production deployments solely to test individual changes.

## First 30 days after publication

1. Verify the new public URLs and the existing sitemap. Check Search Console for indexing or canonical errors; avoid submitting unchanged URLs repeatedly.
2. Publish helpful demonstrations through Betterworks Communication's existing social accounts. Lead with the actual use case: convert your work hours into a client invoice, download a PDF, or split a bill exactly. Share in relevant communities only where their rules allow it. Do not purchase traffic, solicit ad clicks, or promise approval.
3. Review Search Console queries and pages, and consented GA4 aggregated page visits and engagement. Compare countries, tool discovery and return visits. Do not send invoice/customer data, form inputs or generated file contents to analytics.
4. Improve the tools that show legitimate use. If invoicing and timesheets demonstrate sustained demand, evaluate optional saved customer profiles, reusable branded templates, recurring invoices and project time histories as a subsequent product—only after actual customer feedback and a sustainable cost/security assessment.

No AdSense approval, search ranking, specific traffic volume or subscription conversion is guaranteed. The objective is genuine repeat usefulness, not page count.
