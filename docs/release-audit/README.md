# GardenPlus final release audit

4 December 2026 · Asia/Karachi

**Verdict — PRODUCTION ON HOLD**

[Current launch handoff and deployment instructions](08-launch-handoff.md) · [Partner changes and intended rollback target](09-partner-preservation-and-rollback.md)

The local integration closes the missing-route blocker. It preserves all 132 routes in the current live sitemap and adds the separate, unindexed Shop Coming Soon page for 133 public content routes. The remaining gates are project access, a verified serving deployment and rollback target, protected Preview review, and explicit production authorization. The administrator deferred Resend delivery verification until after launch. WhatsApp is the primary form path for launch.

## Release candidate

| Item | Result |
| --- | --- |
| Local release branch | `codex/gardenplus-release-integration` |
| Fetched GitHub main | `a48627068f826946854f5219a0cf80771fae2fcd` |
| Prior approved candidate, preserved | `bfe60b7d50604e128a1b5110610b02cbf4ad3de3` |
| Verified integrated runtime commit | `9fa20cbe7cded511acec779f249298e82b12170a` |

[Final integration, screenshots and SEO checks](06-final-integration.md) · [133-route inventory](evidence/integration-route-inventory.csv) · [Deployment and rollback runbook](04-release-and-rollback.md)

## Readiness score

**85 / 100.** This is a weighted assessment of the integrated local candidate. Production gates prevent release regardless of the score.

| Area | Points |
| --- | ---: |
| Visual quality and media | 18 / 20 |
| SEO and route preservation | 20 / 20 |
| Accessibility and interactions | 14 / 15 |
| Performance | 10 / 15 |
| Security and build | 15 / 15 |
| Contact and analytics | 6 / 10 |
| Production and rollback verification | 2 / 5 |

## Remaining gates

| Severity | Finding | Administrator action |
| --- | --- | --- |
| **Deferred** | Resend sender-domain and inbox delivery verification. | Verify later with the administrator. The WhatsApp-first form is the launch path. |
| **P0** | The scoped Vercel connection could not read the serving deployment or configuration. GitHub identified the `garden-plus` project link, but it does not establish the currently serving or eligible rollback deployment. | Confirm the production domain, Git settings, build configuration, current serving commit and immutable rollback deployment in the project dashboard. |
| **P1** | Script/layout scopes decreased in a Chrome trace, while median integrated mobile startup and interaction timing varied upward in the cold-cache lab. | Repeat the lab against the protected Preview, test on a physical iPhone, and review the difference before promoting. [Measured results](07-integration-performance.md) |
| **P1** | Search Console, analytics dashboards and production attribution were outside the available account scope. | Export and record the 28- and 90-day search baselines and verify live event receipt in the intended dashboard. [Export instructions](02-seo.md#search-console-export) |

## What was verified locally

All 132 live titles, descriptions, canonicals, H1s, index directives and structured-data graphs matched. The sitemap entries and legacy redirects were preserved. The crawl found no broken internal links or fragments. Production build, TypeScript, ESLint and the dependency security audit passed. Chromium completed 290 layout cases at seven widths, including 52 automated accessibility scans without findings. Shop, contact fallback, the portrait Reel and Living Garden interactions were exercised. Native Safari checked the plant directory, Shop inquiry and Living Garden. Full device checks remain for iOS Safari playback, swipe and fullscreen.

The previous audit is retained for evidence of the baseline and the older candidate's fixes. Its 49-route release gate was resolved by this integration. [Earlier page and media review](01-pages-and-media.md) · [Earlier SEO audit](02-seo.md) · [Earlier performance audit](03-performance.md) · [Contact and security background](05-contact-security-and-analytics.md) · [Full baseline change inventory](changed-files.txt)
