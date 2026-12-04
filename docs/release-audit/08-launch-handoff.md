# GardenPlus launch handoff

**Status: Local candidate verified. Protected Preview and production verification are pending project access.**

The local release branch is `codex/gardenplus-release-integration`, based on `AJ-Moon/GardenPlus` main at `a48627068f826946854f5219a0cf80771fae2fcd`. A fresh fetch found no newer main commits. The earlier branch head `1cd84e31e4eea892dca69dda683da1e6f1faeef7` differed from the tested runtime `9fa20cbe7cded511acec779f249298e82b12170a` only under `docs/`. The current behavioral change is confined to the contact form and its server-side option. Build, lint, TypeScript, targeted contact tests and the full route comparison ran again.

## Inquiry handling at launch

- The contact form opens a WhatsApp draft for `+92 300 8450025` by default. It preserves the entered name, email, optional phone and project type, and full message. Customers must press **Send** in WhatsApp. The handoff does not claim or track a successfully delivered inquiry.
- **Resend verification is explicitly deferred until after launch.** The existing `/api/contact` integration, credentials and server-side safeguards are preserved. The new server-side `CONTACT_EMAIL_DELIVERY_VERIFIED` option defaults to off. Keep it unset during launch. When the administrator is ready later, verify the sender and real inbox delivery in a protected environment, then set this flag to `true` for the environment where verified email should be used and rebuild. Missing credentials still use WhatsApp. An email provider failure still opens the existing fallback flow.
- No production settings were edited. Preserve all current environment entries and their scope, including `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL`, `NEXT_PUBLIC_GA_MEASUREMENT_ID`, `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` and `NEXT_PUBLIC_BING_SITE_VERIFICATION`, where present. The existing site verification file remains in the repository.

[Contact interaction checks](evidence/launch-contact-checks.json) · [Route verification](evidence/launch-route-checks.json) · [132 live routes and Shop inventory](evidence/integration-route-inventory.csv)

## Protected Preview

The earlier GitHub build status points to `ahmad-junaids-projects/garden-plus`. The scoped Vercel API returned 404 for the project, domain and alias, and 403 for the rollback-candidate list. The signed-in dashboard also returned 404. The project binding, effective protection, environment entries, serving deployment and rollback target could not be verified. A Preview was not created. [Vercel project dashboard](https://vercel.com/ahmad-junaids-projects/garden-plus)

1. With a project account that can see the dashboard, verify the production domain is `gardenplus.pk`, the Git repository is `AJ-Moon/GardenPlus`, and the production branch is `main`. Confirm root directory, build settings and scope of existing environment entries in Project Settings. Record the commit SHA and immutable deployment ID currently serving the apex. Check that this deployment is eligible for Instant Rollback after promotion and record the exact target ID.
2. Confirm Vercel Authentication covers Preview deployment URLs before triggering a build. From the integration worktree, publish only the non-production branch through GitHub with a normal push. Do not update production branches, domains, or environment entries. In Vercel, verify the Ready Preview uses the final commit and that the generated URL challenges an unauthenticated visitor. Give that URL to the reviewers. [Vercel Git workflow](https://vercel.com/docs/git) · [Deployment Protection](https://vercel.com/docs/deployment-protection)
3. Review the protected Preview on desktop and a physical iPhone. On the iPhone, check Living Garden swiping and fullscreen, inline autoplay and offscreen pausing for the portrait Reel, the mobile menu, and the WhatsApp app handoff through the draft screen. Earlier desktop Safari and Chromium checks passed. The earlier mobile lab measured higher startup timing on the integrated release, and this pass intentionally did not retune it. Obtain explicit production authorization after the review.

## Production release after authorization

1. Re-fetch the latest `main` and the production sitemap. If either has changed, carry those changes into the candidate and recheck the affected routes before release. Confirm the rollback ID again while the current deployment still holds the production domain.
2. Merge the reviewed branch through the existing GitHub pull request workflow after authorization, allowing the linked Vercel project to build from `main`. Confirm the Ready deployment's commit is the reviewed release or its corresponding merge commit and that the apex alias points to that deployment.
3. Immediately smoke-test the live homepage, sitemap, plant directory and one guide, representative service pages, Shop, Living Garden day/night and fullscreen, mobile menu, the category-specific inquiry panel and the contact form's prefilled WhatsApp draft. Sending an actual customer-facing message is outside the smoke test. Recheck analytics and search verification settings without changing them.
4. For a critical regression, use Vercel Deployments → select the previously recorded eligible deployment → Instant Rollback. Verify the apex alias is serving the rollback deployment, then repeat the critical smoke tests. The launch cannot safely rely on an unverified rollback ID. [Vercel Instant Rollback](https://vercel.com/docs/instant-rollback)
