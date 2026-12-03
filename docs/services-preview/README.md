# GardenPlus Services refinement

[Open the local Services page](http://127.0.0.1:4180/services). The original section order, 11 service cards, responsive grid, headings, descriptions, and destinations are retained. The green header treatment frames the existing fountain scene. The cards use warm off-white surfaces, quieter borders, restrained shadows, and a more defined service link.

## Desktop and mobile review

| View | Desktop | Mobile |
| --- | --- | --- |
| Updated full page | [1440 × 900 viewport](screenshots/after-desktop-page.jpg) | [390 × 844 viewport](screenshots/after-mobile-page.jpg) |
| Before and after | [Full page](screenshots/compare-desktop-page.jpg) | [Full page](screenshots/compare-mobile-page.jpg) |
| Page header | [Before and after](screenshots/compare-desktop-header.jpg) | [Before and after](screenshots/compare-mobile-header.jpg) |
| Service-card grid | [Before and after](screenshots/compare-desktop-grid.jpg) | [Before and after](screenshots/compare-mobile-grid.jpg) |

The paired screenshots use matching viewport widths, reduced motion, and equivalent positions at the top of the page or grid. [All 11 image pairs](screenshots/photo-comparison.jpg)

## Image treatment

The card images are conventional, source-derived WebPs. The original files and URLs remain available, and the detail pages keep their original media. The two replacements use GardenPlus photos already in the site. This pass used no generated imagery.

| Card | Image used and treatment |
| --- | --- |
| Landscape Design & Planning | `design-planning.jpg`. Lifted midtones, cooled the colour cast slightly, and sharpened at the native 640 × 480 size. The original resolution limits fine detail. |
| Landscape Development | `development.jpg`. Lifted garden shadows, held back bright sky, softened the yellow-green cast, and tightened the crop around the established trees. |
| Landscape Civil Works | `civil-works.jpg`. Lifted shaded paving and warmed the paving’s cool cast. Kept the wide grid and its vanishing point. |
| Landscape Lighting | Replaced `lighting.jpg` with `maintenance.jpg`, an existing dusk photograph showing lit planting. Lifted low mids, controlled bright lamps, and cropped closer to the illuminated path. |
| Hard & Semi-Hard Landscaping | `hardscape.jpg`. Cropped in toward the pavilion and water feature, and brought the cool stone closer to neutral. |
| Soft Landscaping | `soft-landscaping.jpg`. Balanced the lawn and stepping stones with a light midtone lift and restrained greens. |
| Water Bodies & Water Play | `water-bodies.jpg`. Lifted dark reflections, compressed highlights, and softened pink and purple saturation. Kept the bridge and water in view. |
| Irrigation Systems | `irrigation.jpg`. Tightened the crop toward the lawn and established palms and recovered some shaded detail. The photo illustrates the garden outcome. |
| Garden Structures & Special Effects | `garden-structures.jpg`. Tightened the symmetrical front-on view, lifted the gazebo shadows, and moderated the sky colour. |
| Bill of Quantities (BOQ) | `boq.jpg`. Used a centred 4:3 crop and moderated the warm cast. The image continues to show landscape scope. |
| Landscape Maintenance | Replaced the dusk image with `flower-beds.jpg`, an existing service-gallery photo. Refined the path framing, softened the magenta cast, and kept the planting texture. |

The header uses the previously graded `creative/fountain-garden.webp`. The original `services-hero.jpg` and the grade’s `fountain-garden.jpg` source are identical GardenPlus files.

## Motion and verification

- Cards fade in and rise once as they enter the viewport. A 75 ms stagger repeats across groups of three, with a half-second reveal.
- Pointer hover lifts a card by 4 px, zooms the image by 4%, and advances the CTA arrow by 4 px. Only fine pointers with motion enabled receive those effects.
- Keyboard focus exposes the card immediately and shows a clear outline. Reduced-motion and no-JavaScript visitors can read the cards without waiting for a reveal.
- All 11 card photos loaded in the desktop and mobile review. Chrome checked widths of 320, 390, 768 and 1440 pixels. Axe reported no automated violations on Services at the desktop and mobile capture sizes.
- The local baseline comparison matched all 83 sitemap URLs plus `/shop`, metadata, canonical URLs, existing page text and headings, structured data, internal links, robots.txt, and four legacy redirects. The 11 card titles, descriptions, anchors, and 33 links matched in Chrome. Build and lint passed.
