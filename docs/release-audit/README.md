# GardenPlus final release audit

4 December 2026 · Asia/Karachi

**Verdict — NOT READY TO DEPLOY**

The local redesign preserves the 83 URLs from the audited commit and passed production build, lint, type, interaction and responsive checks in the audited scope. Release-critical gates remain. The public site now exposes 132 sitemap URLs, including 49 additions absent from this older-base candidate. Real Resend delivery and the exact Vercel production deployment and rollback target could not be verified. A simulated form success is evidence of request handling only.

## Readiness score

**78 / 100.** This is a weighted audit score for the local candidate, with production gaps deducted. A P0 gate prevents release regardless of the score.

| Area | Points |
| --- | ---: |
| Visual quality and media | 18 / 20 |
| SEO and route preservation | 14 / 20 |
| Accessibility and interactions | 14 / 15 |
| Performance | 11 / 15 |
| Security and build | 14 / 15 |
| Contact and analytics | 6 / 10 |
| Production and rollback verification | 1 / 5 |

## Release gates and remaining issues

| Severity | Finding | Required action |
| --- | --- | --- |
| **P0** | Shipping this candidate directly would remove 49 currently listed public URLs, including live plant, area-audience and service pages. The original 83 are intact in the candidate. | Reconcile the current live scope and the approved coming-soon redesign in a local review branch. Recheck the full live sitemap against the exact integrated release commit. |
| **P0** | Actual Resend sender verification, Production/Preview variable presence and inbox delivery cannot be confirmed. | Administrator verifies project settings, sends a uniquely marked enquiry in protected Preview, and confirms provider delivery and receipt in the intended inbox. |
| **P0** | The connected Vercel account does not expose the serving deployment, domain binding, build project or eligible rollback target. | Record the actual project, branch, serving deployment and rollback ID before release. The public frontend confirms Vercel hosting but cannot prove these settings. |
| **P1** | Homepage main-thread work increased in the equivalent browser lab. LCP and CLS remained usable in this sample. | Resolve or explicitly accept the measured interaction regression on the reconciled Preview, and test a representative physical phone and Safari. |
| **P1** | Search Console property and analytics dashboards were unavailable. | Record the 28- and 90-day baseline exports and verify event receipt in the intended accounts. |
| **P2** | Unverified third-party service availability over time, source-photo rights and host-level abuse controls. | Confirm publication rights for identifiable properties, and verify rate-control and monitoring settings with the administrator. |
| **P3** | A working shop and official WhatsApp automation remain deliberately deferred. | Handle them as separately approved projects. |

## Confirmed issues fixed

- Closed audited dependency findings with a patched lockfile.
- Corrected Shop's missing pots and planters inquiry while retaining the 3D composition.
- Removed personal fallback draft details from the analytics-readable link URL, prevented duplicate pending submissions and provider retries, recognized actual provider acceptance, bounded input, and sanitized failure logging.
- Reduced speculative route downloads above the fold while preserving every destination and the approved hero.
- Kept the important server-rendered content visible if scroll observation fails. Added no-script contact recovery, an explicit Reel pause control, a marquee pause control and an accessible permanent underline for the cost-guide telephone link.

## Report and evidence

- [Page review, desktop and mobile screenshots, media and Living Garden](01-pages-and-media.md)
- [Original 83-route SEO audit and current production drift](02-seo.md)
- [Measured performance](03-performance.md)
- [Deployment and rollback runbook](04-release-and-rollback.md)
- [Contact, security and analytics](05-contact-security-and-analytics.md)
- [Complete changed-file list against the audited Git baseline](changed-files.txt)

The audit is local. The release candidate is preserved on `codex/gardenplus-release-candidate` for review.
