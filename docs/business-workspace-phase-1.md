# JamaicaTools — Business management, phase 1

## Delivered
The public Business page links to a separate, noindex workspace for a single browser profile. It supports a business profile, customer records, draft and finalized quotations and invoices, quote-to-invoice conversion, downloadable PDFs, manual payment records, and per-currency totals. Finalized documents preserve their snapshots. Recorded payments cannot exceed the original outstanding balance. This is an internal record-keeping tool; it does not collect customer payments.

## Storage and privacy
- HTTPS (or local loopback development) and browser Web Crypto are required.
- An AES-GCM vault uses a PBKDF2-SHA-256-derived, nonextractable 256-bit key (600,000 iterations), a random salt and fresh nonce on every write.
- Only encrypted envelopes are stored in IndexedDB. Restore requires the original passphrase, and an empty workspace. Save backups regularly; no account, server or recovery service can retrieve a lost passphrase.
- Concurrent tabs use an atomic compare-and-swap check. A stale tab must lock/reopen before continuing.
- The standalone document excludes Google Analytics and AdSense, has a restrictive content security policy, and is excluded from the public sitemap. No external API, paid service, or new runtime dependency is required.
- Encryption protects stored records, not a compromised browser, device, extension, malicious same-origin script, or unlocked session. Downloaded invoice/quotation PDFs are ordinary readable files. Lock the workspace when leaving it. This implementation is not independently security audited.
- Storage is device/browser-specific and is not guaranteed durable. Clearing site data, uninstalling the browser or losing the device may destroy the vault. Encrypted backups are essential.
- Phase 1 limits: 500 customers, 1,000 documents, 200 payment entries per document, and a 2 MB plaintext payload cap. There is no automatic subscription charging, remote synchronization or multi-user access.

## Verification
Run from the repo root:
```sh
npm test -- --run
npm run lint
npm run audit:site
npm run audit:adsense
npm run build
npm run test:workspace:browser
npm run test:business:browser
npm run test:everyday:browser
npm run test:analytics:browser
npm run test:browser
```
Browser tests need Playwright Chromium or a compatible executable specified via CHROMIUM_EXECUTABLE. Tests use fabricated records and do not send live customer data. Verify PDF formatting and layout on device before production use.

## Next paid-product milestones (not active)
1. Gather real user feedback and validate demand for recurring billing and record management.
2. Design authenticated accounts, tenant-isolated database access, secure authorization and export/deletion workflows; test cross-tenant access protections, recovery and backups.
3. Add recurring invoices, payment reconciliation, client/project records and timesheets incrementally.
4. Only after explicit budget and provider approval, design subscription checkout and webhook signature/idempotency checks. Do not represent the local vault as a hosted account or promise any paid service is free at scale.
