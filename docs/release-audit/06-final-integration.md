# Final release integration

Date: 4 December 2026 · Asia/Karachi

## Integration

| Ref | Commit |
| --- | --- |
| GitHub `AJ-Moon/GardenPlus` main fetched for integration | `a48627068f826946854f5219a0cf80771fae2fcd` |
| Preserved approved candidate | `bfe60b7d50604e128a1b5110610b02cbf4ad3de3` |
| Integrated runtime source | `9fa20cbe7cded511acec779f249298e82b12170a` |
| Final local release ref | `codex/gardenplus-release-integration` |

The integration starts from the fetched main. Git merged the complete approved candidate without a conflict. Navigation was the only production-modified file touched by both histories. The merge automatically retained the Plants link, the redesigned Shop link, focus management, the responsive drawer and the homepage prefetch policy. The original candidate branch still points to the recorded commit.

The existing plant hub, category pages and individual guides retain their URLs, metadata, copy, media and direct plant-supply WhatsApp requests. The overseas page and three newer services retain their content and structured data. All four restored templates use the approved typography, shared banner treatment, navigational shell, footer and skip target. The three new service routes inherit the already approved service template. The existing grouped homepage directory now places the restored links in the corresponding sections. The newer planters service opens the existing Pots and planters inquiry.

The Shop retains its approved 3D Coming Soon treatment. It uses a self-canonical and `noindex, follow` and is intentionally outside the sitemap. The searchable plant directory remains separate. The reopened paths do not add checkout or change the existing plant-supply business.

## Release route checks

- Two live sitemap requests returned the same 132-route set. The prior 132-route evidence contained the same URLs. The candidate serves all 132 at HTTP 200 and also serves `/shop` at HTTP 200, for 133 public content routes. All 49 routes absent from the older candidate are restored.
- All 132 preserve live titles, descriptions, canonicals, H1s, index directives, page JSON-LD, audited social fields and locale alternates. Sitemap rows, image entries and last-modified values match live. The renderer verified the newer production content rather than reverting to the 83-route snapshot.
- The candidate crawl found no unavailable same-host destinations or missing fragments. The four legacy redirects retain their destinations. Robots, the existing public verification/token file, and both LLM utility files are unchanged. The approved homepage places the two complete office addresses in styled lists rather than standalone paragraphs. Its only other paragraph differences are the already approved labels About Us, What We Do and Our Work. Restored templates preserve the normalized heading and paragraph content.
- Two transient live DNS lookups were retried successfully. The exact public sitemap and route-by-route comparisons are saved below. Green GitHub deployment status is evidence of a completed build, while the currently serving alias remains a private hosting fact.

[Final route inventory](evidence/integration-route-inventory.csv) · [Metadata, link and utility checks](evidence/integration-seo-results.json) · [Latest live sitemap capture](evidence/integration-live-sitemap.xml)

## Visual and interaction evidence

| Area | Desktop | Mobile |
| --- | --- | --- |
| Homepage | [Desktop](screenshots/integration-home-desktop.jpg) | [Mobile](screenshots/integration-home-mobile.jpg) |
| Plant directory | [Desktop](screenshots/integration-plants-desktop.jpg) | [Mobile](screenshots/integration-plants-mobile.jpg) |
| Palms category | [Desktop](screenshots/integration-plants-palms-desktop.jpg) | [Mobile](screenshots/integration-plants-palms-mobile.jpg) |
| Areca palm guide | [Desktop](screenshots/integration-plants-palms-areca-palm-desktop.jpg) | [Mobile](screenshots/integration-plants-palms-areca-palm-mobile.jpg) |
| Overseas landscaping | [Desktop](screenshots/integration-landscaping-for-overseas-pakistanis-desktop.jpg) | [Mobile](screenshots/integration-landscaping-for-overseas-pakistanis-mobile.jpg) |
| New planters service | [Desktop](screenshots/integration-services-plant-pots-planters-lahore-desktop.jpg) | [Mobile](screenshots/integration-services-plant-pots-planters-lahore-mobile.jpg) |
| Shop Coming Soon | [Desktop](screenshots/integration-shop-desktop.jpg) | [Mobile](screenshots/integration-shop-mobile.jpg) |
| Living Garden at night | [Desktop](screenshots/integration-living-garden-desktop-night.jpg) | [Mobile](screenshots/integration-living-garden-mobile-night.jpg) |
| Our Story 9:16 Reel | [Desktop](screenshots/integration-home-story-reel-desktop.jpg) | [Mobile](screenshots/integration-home-story-reel-mobile.jpg) |

## Final regression evidence

The integrated runtime commit passed a production build, TypeScript, ESLint, and the official npm audit with zero advisories. The Chromium sweep recorded 290 cases at seven widths and 52 automated accessibility scans with no findings. The browser also exercised 11 inquiry contexts, local form rejection and fallback, simulated provider acceptance, duplicate prevention, day/night position retention, desktop drag, mobile swipe, reduced motion, fullscreen and the 9:16 Reel. The restored palms layouts were visually checked after their existing images loaded through the image optimizer. [Browser matrix](evidence/integration-browser-matrix.json) · [Form and inquiry tests](evidence/integration-contact-checks.json) · [Reel, navigation and pause controls](evidence/integration-section-interactions.json) · [Existing image checks](evidence/integration-existing-plant-images.json)

Native Safari 17.5 on macOS opened Plants, Palms and Areca Palm, then exercised the Shop category selection and the Living Garden arrow, day/night toggle and fullscreen. The settled garden slider stayed at 776 after a toggle. Automated Safari was unavailable because Remote Automation was disabled. A separate headless WebKit run did not complete, so mobile Safari coverage still needs an iPhone for inline autoplay, touch swiping, and fullscreen. [Native Safari evidence](evidence/integration-safari-native.json)

## Production-controlled gates

The GitHub status for the fetched main is successful and names the `garden-plus` Vercel project under `ahmad-junaids-projects`. The Vercel connector returned unavailable or forbidden for the exact project, deployment, domain alias, deployment list and environment metadata. No variable values were read. The project's production root, build settings, serving deployment, serving commit, provider setup and eligible rollback target still require an administrator check.

The contact flow retains the previous validation, request limits, idempotency, timeout and WhatsApp fallback. The protected-preview email test is pending. A local mock exercises provider acceptance and the failure states. That test does not send or verify email delivery. Do not submit secrets in chat or test the form through the public production site.

[Deployment, environment and rollback checklist](04-release-and-rollback.md)
