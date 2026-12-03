# GardenPlus Shop preview

[Open the local Shop](http://127.0.0.1:4180/shop). The collection is visible in the desktop and mobile menus and on the homepage immediately before the final contact section. The dedicated WhatsApp button opens a prefilled pots and planters inquiry on the existing number. The floating inquiry panel also preselects pots and planters on this page.

## Screenshots

| View | Desktop | Mobile |
| --- | --- | --- |
| Shop | [1440 × 900](screenshots/shop-desktop.jpg) | [390 × 844](screenshots/shop-mobile.jpg) |
| Homepage collection | [1440 × 900](screenshots/home-shop-desktop.jpg) | [390 × 844](screenshots/home-shop-mobile.jpg) |
| Replaced first gallery image | [1440 × 900](screenshots/home-pavilion-desktop.jpg) | |

## Photography

- [Planter collection concept](../../public/gardenplus-work/creative/planter-collection-concept.webp) was created with native ImageGen for GardenPlus and appears with a concept label in both placements.
- [Poolside pavilion](../../public/gardenplus-work/creative/poolside-pavilion.webp) is the user's upload, converted to a web-sized WebP. It replaces the first image in “Beauty in the details” and is captioned as inspiration.

### ImageGen prompt

> Use case: photorealistic-natural. Generate an original premium landscape design studio collection inspiration photograph for the GardenPlus website. A natural contemporary Pakistani courtyard with a warm pale-beige limestone wall, softly irregular large stone paving and the shadow of light garden foliage. Four contemporary fibreglass outdoor pots and planters form the clear main subject, grouped with enough separation to see each silhouette: warm textured sand beige gently tapered cylinder, chalk white low rounded vessel, matte charcoal tall subtly ribbed cylinder, earthy muted clay-toned medium bowl. Use deceptively simple convincing lightweight fibreglass finishes with thin clean rims, microtexture and low sheen, not glazed ceramic, concrete blocks or patterned stone. A couple of the vessels have understated hardy greenery, a silver-green shrub or upright grass, with at least one unplanted vessel clearly showing the rim. Authentic lived-in architecture with a quiet warm daylight atmosphere, restrained colors, softly directional late-morning daylight, believable contact shadows, editorial architectural photography with a realistic eye-level 40–50mm view. The planter vessels should fill the middle horizontal 70% of a landscape 3:2 composition, bases and tops well inside the frame, keeping the composition legible in a shallow home feature crop and a slightly taller mobile crop. No text, watermark, brands, people, signage, pricing, product cards, extravagance, mirror reflections, overly lush planting, exaggerated depth of field or computer-rendered aesthetic. This is a concept photograph for an upcoming collection.

## Verification

The production build and ESLint passed. Chrome checks covered page fit at widths of 320, 390, 1024 and 1440 pixels, mobile navigation with and without JavaScript, and the WhatsApp draft and click event without sending a message. Axe found no automated violations on the Shop page at 390 and 1440 pixels. The sitemap still contains the same 83 URLs, and the coming-soon page is marked `noindex, follow`.
