# Deployment and rollback runbook

## Current evidence

The connected GitHub account can read `AJ-Moon/GardenPlus`. The repository's remote default branch is `main`. No GitHub Actions workflow or tracked Vercel project file directs a separate deployment in the candidate. The production site at `gardenplus.pk` returned Vercel headers. The final live sitemap contained 132 URLs, including the 83 original ones. The expanded live content matches the scope of the newer GitHub main revision. The deployment-to-commit link was not verified. The Vercel connector's visible workspace returned no GardenPlus project and could not resolve the apex alias. It did not expose the currently serving deployment ID or Git SHA, project settings, Preview protection, domain mapping or environment presence. A public DNS record or matching page fingerprint cannot establish any of those private settings.

The release candidate is a local snapshot. `docs/`, the disconnected `gardenplus-cms/` and the local corrective checkout are excluded from Vercel uploads by `.vercelignore`. They are outside `public/`. The sample CMS data and historic audit artifacts are retained for provenance. The intermediate 4:3 loop is a workspace backup and is excluded from the candidate. The original production media remains in `public/`, including the original walkthrough and poster. No mock provider, synthetic test settings, local server output or dependency directory belongs in a release build.

## Administrator handoff

| Variable or system | What is required |
| --- | --- |
| `RESEND_API_KEY` | A server-only sending key on the approved Resend account. Review presence and target scopes without exporting the value. Configure Production and only the protected Preview environments where test mail may be sent. |
| `CONTACT_FROM_EMAIL` | Sender mailbox on a verified Resend domain. In Resend Domains, check the status and validate the DNS records for the actual sender domain. Public DNS probes for typical record names cannot establish provider verification. |
| `CONTACT_TO_EMAIL` | Explicitly set the approved, monitored recipient in Production. The code has the existing business email as its default. Use an administrator-controlled test inbox for a protected Preview where appropriate. |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Optional public GA4 identifier. Confirm the existing property and event configuration in the correct environment. Route QA traffic away from production reporting. |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, `NEXT_PUBLIC_BING_SITE_VERIFICATION` | Preserve the existing tokens if configured. Existing DNS or file verification might be how ownership is currently established. Capture property ownership in the administrator's private record. |

## Release sequence after approval

1. In Vercel, select the project that lists `gardenplus.pk` as a production domain. Verify the Git connection is `AJ-Moon/GardenPlus`, the production branch and root directory, the Node version, installation and build commands, and the routing of apex and www. Confirm the existing production deployment is Ready and actually holds the apex alias. Write down its immutable deployment ID, generated deployment URL and full Git commit. Record the previous environment configuration in Vercel without copying secret values into Git or the report.
2. Reconcile the candidate with the current `main` commit in a separate review branch. Resolve the plant and service scope explicitly. Preserve any already indexed URLs. Run the route audit against the resulting tree and repeat the browser smoke, form and performance checks on that exact commit. Review the sanitized full diff and the lockfile. Do not substitute a force push or deploy this older-base snapshot as a replacement for main.
3. After approval to create a protected Preview, use the verified project's Git integration from the non-production branch. Verify the Preview uses its intended access policy and its own environment settings. Keep it out of index discovery. Confirm the actual compressed upload and Vercel function trace sizes in the deployment view.
4. Make one uniquely identifiable synthetic enquiry in the protected Preview with an administrator-controlled recipient. In the response and Resend Emails, record the accepted email ID. Confirm the provider reports delivery, then confirm the message is in the intended inbox, including junk if applicable. Verify Name, Email, Phone, Project type, Message and Reply-To in HTML and plain text. Open a result draft or intentionally test a controlled failure in Preview and verify the WhatsApp fallback. A provider ID alone is only acceptance. [Resend Send Email API](https://resend.com/docs/api-reference/emails/send-email)
5. Once the site owner explicitly authorizes release and the go/no-go gates are closed, release the verified commit using the project’s established production workflow. Check the apex alias, app status, key canonicals, sitemap, four legacy redirect targets, contact form and monitored test inbox. Record the deployment and start the 28/90-day Search Console comparison with the exported baseline.

## Rollback

The intended target is the immutable Ready deployment serving the apex immediately before release. Its ID **could not be verified** from this connection. The historical source commit `6202289d` is an audit reference and cannot substitute for a verified rollback ID. Capture the target during Step 1 and confirm it is eligible for rollback.

If live contact submission or inbox delivery fails, important routes change status or canonical, a critical UI fails, or a deployment error affects customers, pause promotion and restore the prior production deployment in Vercel using Instant Rollback. Confirm the alias was reassigned and verify the homepage, service routes, sitemap and contact actions afterward. Reconcile Git with the rollback and fix the issue via a new reviewed commit before promoting again. [Vercel Instant Rollback](https://vercel.com/docs/instant-rollback)
