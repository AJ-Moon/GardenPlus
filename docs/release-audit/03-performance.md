# Measured performance

Historical baseline and earlier candidate evidence. [See the final integration](07-integration-performance.md).

This is a Chromium browser lab comparison with actual timings, rather than a Lighthouse score or a field Core Web Vitals report. The original audited commit and candidate ran as independent production builds on localhost with their respective framework versions. Each row uses three cold browser contexts, 150 ms emulated latency, 1.6 Mbps download, 0.75 Mbps upload and 4× CPU throttling. Mobile used a 390 × 844 touch viewport. The homepage was also measured at 1440 × 900. The comparison blocked third-party images and tracking, making it suitable for comparing local app paths and reducing unrelated variability.

| Mode | Page | LCP original → candidate | CLS original → candidate | Blocking time original → candidate | JS transfer original → candidate |
| --- | --- | ---: | ---: | ---: | ---: |
| mobile | `/` | 1240 → 1084 ms | 0 → 0.0028 | 24 → 202 ms | 206 → 199 KiB |
| mobile | `/services` | 2172 → 2108 ms | 0 → 0 | 12 → 109 ms | 212 → 199 KiB |
| mobile | `/services/garden-design-lahore` | 1624 → 1788 ms | 0 → 0 | 15 → 100 ms | 220 → 223 KiB |
| mobile | `/blog/landscaping-cost-by-plot-size-marla-kanal` | 1132 → 1256 ms | 0 → 0 | 21 → 35 ms | 199 → 208 KiB |
| mobile | `/contact` | 1452 → 1496 ms | 0 → 0 | 111 → 112 ms | 204 → 213 KiB |
| desktop | `/` | 1200 → 1004 ms | 0.0028 → 0.0028 | 14 → 141 ms | 208 → 199 KiB |

The final homepage change deferred automatic route prefetch in the above-fold navigation and hero. In the same lab, the candidate homepage blocking time improved from 494 to 202 ms on mobile and from 359 to 141 ms on desktop. Homepage transfer fell from approximately 546 to 489 KiB on mobile and 920 to 753 KiB on desktop. Deferred route requests removed about 24 KiB of transferred JavaScript from the mobile homepage and 93 KiB on desktop. The final measurements preserve the carousel, hero composition, images, typography and destination links.

A remaining device-lab interaction gap is visible. The original homepage menu or carousel click reached the second animation frame in a median 33 ms on mobile and 27 ms on desktop. The final candidate measured 77 ms mobile and 105 ms desktop. These script-generated timing probes are useful for diagnosis but are not INP measurements. The original and candidate medians are reported as observed even when individual runs varied. Services was faster to LCP on the final candidate, while the representative detail, article and contact pages showed modest increases.

The live host spot check used the same browser throttling profile but ran over the public network, with CDN and server timing added. The median was 2,516 ms mobile LCP for the homepage and 3,352 ms for Services. One live homepage request reached 6,304 ms and spent 3,858 ms before the first response byte. These are diagnostic numbers and do not substitute for the paired local comparison or field reporting. [All runs](evidence/performance-runs.json) · [Comparison CSV](evidence/performance-medians.csv)

## Loading, bytes and resource use

- None of the measured cold first-view loads fetched the portrait Reel or Living Garden. The Reel starts near its section. Living Garden JS and the day scene load on approach, and the night scene loads after Night is selected. The mobile resource sample transferred 195 kB for day and 173 kB for night through the image optimizer.
- The Living Garden five-second main-thread sample was 216 ms with the daytime fall active, 197 ms at night and 54 ms offscreen. End-of-window JS heap ranged from 9.4 to 10.6 MiB in that short session. The offscreen sample did not show heap growth. This was a short Chromium session covering the page's main thread and JS heap, without a GPU trace or sustained leak measurement. [Living Garden resource sample](evidence/garden-resource-use.json)
- Candidate responsive photos use Next image optimization. The main Reel original is approximately 2 MB. The original 3D-design walkthrough is about 9 MB and is an intentional, manually played below-fold asset. The hero selects portrait or desktop imagery and prioritizes it. Font transfer was approximately 85 KiB in the sampled routes, with the existing Inter and Cormorant families retained.
- Generated static chunks were approximately 1.6 MiB on disk and the public source directory approximately 42 MiB, including original backups. These are local build and source sizes. A verified Vercel Preview must supply the deployment and compressed function sizes. The public site showed Vercel cache headers, but the authenticated hosting project and asset TTL settings were unavailable.

Use the exact reconciled Preview to repeat mobile interaction and performance checks. A production-like Preview with the final asset CDN, fonts, Vercel cache and analytics settings is needed before deciding whether the residual main-thread delta is acceptable.
