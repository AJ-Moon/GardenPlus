# Partner changes and intended rollback

The administrator confirmed that production currently serves `main` commit `a48627068f826946854f5219a0cf80771fae2fcd`, **Add plant catalogue and Semrush-led service pages**. A new fetch and remote ref lookup confirmed that `AJ-Moon/GardenPlus` still points to that commit on `main`. The integrated runtime is `3854d5ddd8cc4f912b2971a859b9645077195162` on `codex/gardenplus-release-integration`.

## Exact preservation checks

The audit ran separate Next.js production builds of the partner commit and the integrated runtime. The refreshed live sitemap matched the stored 132 entries, including their dates and image URLs. All 132 returned HTTP 200 in both local builds. The candidate also serves the separate, unindexed Shop Coming Soon page.

- All 49 additions are present. They include 45 plant routes, the overseas landscaping page and three service guides. The comparison of content headings, paragraphs and list copy found no omissions across the new pages and partner-updated service pages.
- Page titles, canonical URLs, metadata, locale alternates and JSON-LD matched on all 132 pages. The candidate sitemap matches the partner build, including its image entries and dates.
- All 5,571 newly introduced source-page, link destination and link-label combinations survived exactly. Shared navigation includes the Plants and Shop destinations.
- `app/sitemap.ts`, `lib/plants.ts`, `lib/seo-service-pages.ts` and `lib/service-links.ts` are identical to the partner commit. The restored page templates use the approved shared styling and accessible skip target. The checked runtime retains the approved redesign and WhatsApp-first contact changes.

[Per-route evidence](evidence/partner-commit-route-checks.csv) · [SEO, copy and link evidence](evidence/partner-commit-preservation.json) · [Previous launch checks](08-launch-handoff.md)

## Rollback record

| Item | Status |
| --- | --- |
| Intended target | Deployment serving `gardenplus.pk` from `main` at `a48627068f826946854f5219a0cf80771fae2fcd`, as confirmed by the administrator |
| Deployment details reference | GitHub's successful Vercel check links to the `garden-plus` deployment page below |
| Exact Vercel deployment ID | Pending confirmation from the deployment record. The link identifier is a reference only. |
| Instant Rollback eligibility | Pending verification in the authenticated project dashboard. The current session returned 404. |

Before promotion, an administrator should open the production deployment that holds the apex domain, use **Copy Deployment ID**, and record its generated deployment URL, Ready status, Production target and commit. Confirm retention and rollback eligibility in the project dashboard. After an authorized promotion, this is the deployment to select for Instant Rollback if a critical regression occurs. Recheck that the apex alias returns to this deployment and verify the sitemap, representative routes and contact path. [Vercel deployment check from GitHub](https://vercel.com/ahmad-junaids-projects/garden-plus/6FakSnkNJvaEvJErW81tTTobm11m) · [Vercel Instant Rollback](https://vercel.com/docs/instant-rollback)

Resend delivery verification remains deferred until after launch. The protected Preview, physical iPhone review and final production authorization remain open.
