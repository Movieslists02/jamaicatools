# JamaicaTools: launch and three-level growth plan

## 1. Launch the tools people can use today

The production release adds a Business hub at https://jamaicatools.com/business, the quotation and invoice workflow, work-hours tracking and bill splitting alongside the existing everyday tools. Calculations and exports run in the browser, with no new recurring paid infrastructure. Keep the free tools useful without registration. Do not create near-duplicate tool pages merely to target keywords.

Check the production homepage, Business hub, invoice PDF, timesheet CSV, quotation conversion, contact inquiry, sitemap and a real missing URL. Submit the existing sitemap in Search Console only if it is missing or cannot be fetched; a sitemap is a discovery aid, not an indexing guarantee.

## 2. Attract genuine visitors at no advertising cost

Use existing Betterworks Communication social accounts. No paid campaigns, purchased traffic, automatic refreshing, incentivized visits or solicited ad clicks. Publish where community rules permit. Use the canonical URLs below; arbitrary tracking queries are intentionally excluded by the site's consent-aware analytics.

**Day 1 — Freelancers and small businesses**

> Still making invoices from scratch? JamaicaTools lets you create a quotation, turn it into an invoice and download a PDF without an account. Try the free tool: https://jamaicatools.com/tools/invoice-generator

**Day 3 — Hourly workers and independent contractors**

> Worked different shifts this week? Calculate paid work hours, deduct breaks, export a timesheet and transfer the total to an invoice draft. Free: https://jamaicatools.com/tools/work-hours-calculator

**Day 5 — Everyday international users**

> Splitting a restaurant bill? Calculate the tip and divide the total between your group. Choose the currency you use. Free calculator: https://jamaicatools.com/tools/tip-calculator

**Day 7 — Local businesses and creators**

> Need a QR code for your menu, website or printed sign? Create a static QR code in your browser and download the PNG. https://jamaicatools.com/tools/qr-code-generator

Use short screen recordings with fictional examples, not real client records. For a 20-second invoice demonstration: show a quotation with two sample line items, download the PDF, convert the quotation, review the new invoice date/number, and show the download. For a timesheet demonstration: show two shifts, deduct breaks, calculate, export, and transfer to an invoice. Mention that users must confirm actual billing details and retain their own records.

## 3. Measure and prioritize

Use Search Console Performance to compare new pages and query impressions/clicks by country at 7 days, then at 30 days. Compare Analytics reports only for consented visitors; these are not total visitor counts. Do not interpret the absence of initial data as proof of zero visitors. Check the GA4 data stream's enhanced measurement remains disabled to avoid duplicate automatic SPA events.

For aggregate interactions, in the JamaicaTools GA4 property, register the event-scoped custom dimension **Business action**, event parameter `action_name`, if it is not already registered. The event is `business_action`. Use Reports or Explorations to review the allowed action names; wait for normal processing. Never send customer names, invoices, money amounts, time entries, form fields or uploaded files to Analytics. The browser fixture uses a stub tag and does not populate the property's live reports.

Treat `invoice_pdf_prepared` and `timesheet_csv_prepared` as preparation events, not verified file saves. `premium_interest_opened` records a link click, not a signup; use actual voluntary contact inquiries to assess demand. Review page impressions, organic clicks, consented repeat usage, document preparation and genuine feature requests before deciding what to build.

## 4. Grow the operation at three levels

- **Free tools:** acquisition through useful, international everyday tasks.
- **Business workflows:** free quotations, invoices, timesheets and QR codes, giving independent workers a reason to return. Improve the workflows based on genuine feedback.
- **Premium:** research in the current release, with an inquiry through the existing contact form. No charges, subscriptions, paid APIs, signups, databases or online customer records are activated yet.

If genuine users ask for persistent records, prioritize a secure customer and quotation/invoice register with reusable templates, payment status, export, backup and deletion. Validate the need and operating cost first. Then evaluate recurring invoices and project timesheets. Use authenticated, access-controlled storage only after an intentional security design and a cost decision. Do not collect business records via analytics or introduce payment processing until the owner approves the service, pricing, terms and recurring costs.

Search visibility, traffic, revenue and AdSense approval depend on outside factors and are not guaranteed by this release.
