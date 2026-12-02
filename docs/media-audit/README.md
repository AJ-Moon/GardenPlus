# GardenPlus media audit and review shortlist

Baseline: `6202289d43b4f38484d2c0704fbda7572fa401a0`, 3 December 2026 (Pakistan time). The media assessment uses originals already present in Git. It does not use downloaded stock or website image files. The six JPGs below are audit contact sheets only. The originals, references and public URLs were left intact.

| Evidence | Scope |
| --- | --- |
| [Asset inventory](asset-inventory.csv) | All 71 source media files with an exact path, dimensions, file size, hash, disposition, source or privacy notes and production use. Rendered image counts cover HTML `img` elements. Posters, icons and click-to-play media also have source reference columns. |
| [GardenPlus work A](01-gardenplus-work-a.jpg) and [work B](02-gardenplus-work-b.jpg) | All 27 stills under `public/gardenplus-work/`. |
| [Existing stock service illustrations](03-stock-service-illustrations.jpg) | 11 credited illustrations under `public/services/`. See [repository credits](../../public/services/PHOTO-CREDITS.md). |
| [Editorial and site assets](04-editorial-and-site-assets.jpg) | Three local article illustrations, five brand icon files and five template placeholders. The SVG icon lists its viewBox. |
| [Strapi starter assets](05-strapi-starter-assets.jpg) | All 14 image files in the disconnected starter and its seed uploads, including two different favicons. |
| [Public video contact frames](06-video-contact-frames.jpg) | All six MP4s. Three unmodified frames per asset, with filename, video dimensions and duration. |
| [External image references](../site-audit/external-image-references.csv) | Existing production references and their page placements. External image binaries were not retrieved or visually assessed. |

The public folder contains **51 still images** and **6 videos**, plus a stock credit file and a verification text file. The entire media inventory has **11 Excellent**, **15 Good**, **4 Poor**, **7 Duplicate or redundant**, and **34 Unsuitable or uncertain ownership**. Quality ratings apply to a proposed placement and do not grant permission. Twelve hundred pixels across can work in a content column; the same image is not suited to filling a large desktop screen. Hero candidates below are deliberately limited to what the file can support.

## Asset choices by placement

| Placement | Candidate and guardrail |
| --- | --- |
| Homepage hero | First choice `public/gardenplus-work/homepage-hero.jpg`, retaining the recognizable gazebo, lawn and mature planting. Use it in a split hero or contained editorial frame so a 1024 px source remains credible. Confirm the property's clearance and whether the sky or color was previously composited. Alternate `public/gardenplus-work/soft-landscaping.jpg` at a similar size with a clear garden focal point. |
| Services | `soft-landscaping.jpg` or `flower-beds.jpg` for planting. `hardscape.jpg` for hardscape, `fountain-garden.jpg` for water, `maintenance.jpg` for garden care outcomes, `garden-structures.jpg` for structures. Show `landscape-design-3d-poster.jpg` with a visible “3D landscape design” label. Use an honest text treatment for irrigation hardware, BOQ and other services with no relevant approved image. |
| Portfolio | Start with six images across demonstrable subjects: `soft-landscaping.jpg`, `stepping-stones.jpg`, `fountain-garden.jpg`, `water-bodies.jpg`, `hardscape.jpg` and `garden-structures.jpg`. `garden-pergola.jpg` or `pool-landscape.jpg` can substitute after approval. Group views of the same site as one set. Pair photos with names or places only once the owner maps the image to an existing record and clears publication. Otherwise caption the visible feature and leave the owner-supplied project list separate. |
| About | `development.jpg` as an image of a completed landscape after clearance, with `stepping-stones.jpg` as an alternative where it has not already appeared. The portrait `garden-walkthrough.mp4` is optional proof below the fold. The photos do not show staff, and the page should not imply that they do. |
| Pots collection | No suitable product asset. `garden-water-wall.mp4` shows fixed decorative vessels and `garden-structures.jpg` contains incidental garden pots. Neither documents a product GardenPlus sells. Use a type-led Shop preview with a WhatsApp inquiry. Leave product imagery slots empty until a real item has an approved photograph. |
| Blog | Preserve the three existing 1600 × 900 illustrations on their articles if rights are confirmed. The article data identifies them as AI illustrations. Give them a visible editorial credit on reuse. A photo-free article header is preferable for the remaining posts when an approved image adds no context. |

## Duplicates, quality and rights

- SHA-256 confirms that `boq.jpg` equals `homepage-hero.jpg`, `services-hero.jpg` equals `fountain-garden.jpg`, and the two 32 × 32 dark/light brand PNGs are identical. For image search and existing references, leave URLs live during the redesign. If later consolidating files, inventory every sitemap image, preload, link and known search/referral before choosing an alias or replacement.
- `civil-works.jpg`, `hardscape.jpg` and `landscape-courtyard.jpg` show the same distinctive paving and pavilion setting or closely related views. `irrigation.jpg` and `design-planning.jpg` show related silver palms and raised borders. `water-bodies.jpg` repeats the gazebo and pond scene in the garden pond poster and video. Related scenes are visual findings, not verified project identities. Keep the higher-quality still for the grid and retain only functional posters for their players.
- `design-planning.jpg` is 640 × 480. The three portrait clips and their posters are 464 or 480 px wide. Use them at native proportions in small or mobile treatments. `garden-seating.jpg` appears soft, `lighting.jpg` loses detail across bright and dark areas, and `water-fountain.jpg` includes a video player UI. Hold these from new prominent placements.
- The code attributes the work folder and five registered clips to GardenPlus. There is no file-level permission register or photo-to-client mapping in Git. Check private facades, house numbers, vehicle plates, faces, logos and any site-specific clues at full resolution before approval. Use owner-approved crops to exclude sensitive details. Keep exact private addresses, names and image pairs out of new captions until cleared. Unmapped `public/1.mp4` and the Strapi photos should stay out of the redesign.
- The 11 files under `public/services/` are credited stock. They may illustrate categories only if their licences and placement are confirmed. Use an unillustrated layout for any new placement where authentic evidence is missing. The disconnected Strapi example portraits do not represent GardenPlus staff or customers.

## Enhancement shortlist for owner review

All JPG filenames here are in `public/gardenplus-work/`. “Keep” is a proposed original for comparison. These are approval candidates, not editing instructions already carried out.

| Priority | File to approve | Proposed change |
| --- | --- | --- |
| 1 | `homepage-hero.jpg` | Keep the 16:9 original. Test a roughly 4:5 mobile crop centered on the gazebo and nearby greenery, without stretching the frame. Lift foreground mids selectively and moderate sunset saturation only if the source permits it. Use a layout with adjacent H1 text before considering enhancement or enlargement. |
| 2 | `hardscape.jpg` | Level the courtyard grid and gently correct verticals. Lift shadowed paving and reduce a slight cool cast. Keep the vegetation, paving pattern, pavilion and water exactly as captured. |
| 3 | `water-bodies.jpg` | Crop for 4:3 or 3:2 around bridge, gazebo and reflected planting. Bring down bright sky cautiously and retain natural water color and reflections. Prefer this still to a video frame. |
| 4 | `garden-structures.jpg` | Crop small edge distractions if privacy review allows. Lift shadows under the pavilion while retaining texture and actual materials. |
| 5 | `development.jpg` | Crop at a natural 4:3 for the About page. Ease bright sky contrast and shade under trees. Do not depict it as an office or a team photo. |
| 6 | `maintenance.jpg` | Retain a dusk treatment. Lift the middle tones on the path and watch yellow clipping and shadow noise. Use only as a finished garden detail. |
| Optional | `garden-pergola.jpg`, `pool-landscape.jpg` | Straighten architecture and moderate color. Clear visible property details and use as supporting images only. |

`soft-landscaping.jpg`, `stepping-stones.jpg`, `flower-beds.jpg`, `fountain-garden.jpg` and `landscape-courtyard.jpg` require placement and rights approval only. Serve appropriately sized versions through the existing Next.js image pipeline. Inspect 390, 768 and 1440 px crops and compare side by side with the original. Measure quality and bytes before selecting export settings. If a separate approved derivative is needed, keep the original and record source filename, crop, adjustments, export dates and allowed placement. Preserve planting, architecture, weather, scope and site condition. Avoid generative fill, adding planting, changing the sky or making a low-resolution crop look like native detail. Review embedded metadata for location before publishing any derivative. A JPEG EXIF scan found metadata on ten files and no standard GPS IFD tags. This does not clear visual identifiers or alternate metadata.

## Gaps we can design around

| Gap | Launch treatment | Asset brief if the owner already has authorized material |
| --- | --- | --- |
| Real product catalogue views | Text-only Shop preview, no product cards or substitutes. | For one real pot, get a level 3/4 view and a side/profile on a neutral ground. Use 4:5 portrait frames, at least 1600 px on the long edge, consistent lighting and a scale reference in a separate detail shot. Obtain finishing, dimensions, colour, availability and permission together. |
| Recognizable commercial, office, industrial and specifically mapped farmhouse proof | Use the existing owner-supplied project record and explain project scope. A courtyard image may show paving craft, not a named or assumed commercial commission. | If an approved archive photo turns up, choose a wide establishing shot with a simple mapped record and one feature detail. Avoid staff, facility identifiers and security-sensitive detail. |
| Actual maintenance crew, irrigation hardware, installation process and representative night lighting | Use a scope list, simple process diagram or photo-free spread. `maintenance.jpg` shows an outcome; the current irrigation lawn and daytime lighting rock do not show the systems. | If archives allow, capture a maintenance task, fixed irrigation component, real in-progress installation and a dusk fixture scene, each with descriptive caption and approval. |
| Studio/team or work in progress | Tell the documented story with a garden detail and process text. | A genuine owner-cleared portrait in a landscape, or hands over an anonymized plan, would be enough. |
| High-resolution hero and region-specific photographs | Use the proposed contained hero. Design city pages with editorial headers and contextual text; do not imply a reused lawn was built in that city. | One natural horizontal garden photograph with room around the focal subject and an optional native portrait companion would be especially useful. |

Native **ImageGen generation and reference-image editing are available** in this Codex session. Tool presence was confirmed without making a generation or editing request. Conventional cropping and tone correction are sufficient for the shortlist. There is an existing 3D concept for the design service, and the Shop preview works without a visual. No new AI image is needed for launch. If a concept is ever commissioned, approve the scope first and visibly label it “Concept illustration” away from completed work and products.
