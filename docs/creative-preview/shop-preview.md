# GardenPlus Shop preview

[Open the local Shop](http://127.0.0.1:4180/shop). The Shop is a full-screen coming-soon reveal. The olive tree and planter sit in a layered alcove with a stone-look plinth, and the scene tilts with the pointer on desktop. The homepage collection still sits immediately before the contact section.

## Screenshots

| View | Desktop | Mobile |
| --- | --- | --- |
| Shop | [1440 × 900](screenshots/shop-reveal-desktop.jpg) | [390 × 844](screenshots/shop-reveal-mobile.jpg) |
| Homepage collection | [1440 × 900](screenshots/home-shop-desktop.jpg) | [390 × 844](screenshots/home-shop-mobile.jpg) |
| Replaced first gallery image | [1440 × 900](screenshots/home-pavilion-desktop.jpg) | |

## Photography

- [Shop reveal planter](../../public/gardenplus-work/creative/planter-reveal.webp) was created with native ImageGen as a transparent cutout.
- [Planter collection concept](../../public/gardenplus-work/creative/planter-collection-concept.webp) was created with native ImageGen for GardenPlus and appears with a concept label on the homepage.
- [Poolside pavilion](../../public/gardenplus-work/creative/poolside-pavilion.webp) is the user's upload, converted to a web-sized WebP. It replaces the first image in “Beauty in the details” and is captioned as inspiration.

### Homepage concept prompt

> Use case: photorealistic-natural. Generate an original premium landscape design studio collection inspiration photograph for the GardenPlus website. A natural contemporary Pakistani courtyard with a warm pale-beige limestone wall, softly irregular large stone paving and the shadow of light garden foliage. Four contemporary fibreglass outdoor pots and planters form the clear main subject, grouped with enough separation to see each silhouette: warm textured sand beige gently tapered cylinder, chalk white low rounded vessel, matte charcoal tall subtly ribbed cylinder, earthy muted clay-toned medium bowl. Use deceptively simple convincing lightweight fibreglass finishes with thin clean rims, microtexture and low sheen, not glazed ceramic, concrete blocks or patterned stone. A couple of the vessels have understated hardy greenery, a silver-green shrub or upright grass, with at least one unplanted vessel clearly showing the rim. Authentic lived-in architecture with a quiet warm daylight atmosphere, restrained colors, softly directional late-morning daylight, believable contact shadows, editorial architectural photography with a realistic eye-level 40–50mm view. The planter vessels should fill the middle horizontal 70% of a landscape 3:2 composition, bases and tops well inside the frame, keeping the composition legible in a shallow home feature crop and a slightly taller mobile crop. No text, watermark, brands, people, signage, pricing, product cards, extravagance, mirror reflections, overly lush planting, exaggerated depth of field or computer-rendered aesthetic. This is a concept photograph for an upcoming collection.

### Shop reveal prompt

> Use case: photorealistic-natural. Generate a single premium photorealistic cutout of an original tapered contemporary fibreglass planter with a softly rounded base and a small airy silver-green olive tree. Landscape-design showroom editorial style for GardenPlus. The tall vessel has fine vertical fluting through its lower body, a smooth broad band and a clean thin rim, a real-looking warm sand-beige limestone-matte fibreglass finish (no literal stone chips), three-quarter front view with the gently elliptical mouth barely visible. The planter is roughly 36% of the cutout height, and a slender natural trunk and gracefully asymmetric silver-green branches spread above, with discernible individual leaves. Natural warm soft left light, deeper shade on the right, believable material grain. One planter and one tree only. Entire object visible upright with breathing room. True transparent alpha around the whole object, no room, floor, walls, surface, pedestal, ground shadows, vignettes, text, labels, logos, watermarks, other objects, or artificial glow. Portrait 3:4 composition. Suitable as the foreground object on a separately built 3D showroom plinth.

## Verification

The production build and ESLint passed. Chrome verified the layout at widths of 320, 390, 768 and 1440 pixels, the pointer tilt and reset, reduced motion and the reveal without JavaScript. Axe found no automated violations on the Shop page at 390 and 1440 pixels. The floating WhatsApp link disappears on entry to the Shop and returns on exit. The sitemap still contains the same 83 URLs, and the coming-soon page is marked `noindex, follow`.
