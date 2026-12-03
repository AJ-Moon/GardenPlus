# GardenPlus designer accents

Open the [local homepage](http://127.0.0.1:4180/) or the [Shop reveal](http://127.0.0.1:4180/shop). The Shop carries the full layered scene. The homepage and inquiry panel use the same palette and architectural framing at smaller scale.

## Review images

| Area | Desktop | Mobile |
| --- | --- | --- |
| Shop reveal | [1440 × 900](screenshots/desktop-shop.jpg) | [390 × 844](screenshots/mobile-shop.jpg) |
| Homepage collection preview | [Desktop](screenshots/desktop-collection.jpg) | [Mobile](screenshots/mobile-collection.jpg) |
| Closing call to action | [Desktop](screenshots/desktop-cta.jpg) | [Mobile](screenshots/mobile-cta.jpg) |
| Lahore service directory | [Desktop](screenshots/desktop-lahore.jpg) | [Mobile](screenshots/mobile-lahore.jpg) |
| Pakistan coverage and Lahore addresses | [Desktop](screenshots/desktop-pakistan.jpg) | [Mobile](screenshots/mobile-pakistan.jpg) |
| WhatsApp inquiry panel | [Desktop](screenshots/desktop-whatsapp.jpg) | [Mobile](screenshots/mobile-whatsapp.jpg) |

The homepage collection panel reuses the existing planter concept photo. The closing call to action frames the original GardenPlus planting photo inside a low-lit arch. Lahore retains the real fountain photo and native service directory, with the darker treatment used for the Pakistan coverage band. The inquiry panel concentrates the new palette in the header and retains the existing controls and flow.

## Verification

- Build and lint passed. Browser checks covered widths of 320, 390, 768, 1024, and 1440 pixels. Axe found no automated violations in the captured areas at desktop and mobile review sizes.
- Verified Shop tilt and reduced motion, the native service directory without JavaScript, inquiry focus and Escape, the service-page inquiry preset, the existing WhatsApp number and draft text, and the click event. The check intercepted outbound WhatsApp navigation.
- The local baseline comparison matched the 83 sitemap URLs plus `/shop`, metadata, canonical URLs, page text, headings, structured data, internal links, robots.txt, and four legacy redirects. All 32 regional links and both Lahore addresses matched, as did the homepage hero copy, discovery section, story preview, clients, project gallery, statistics, and films.
