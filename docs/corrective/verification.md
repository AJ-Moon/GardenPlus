# Corrective release checks

This is evidence for local design review. Production served the baseline captures from [gardenplus.pk](https://gardenplus.pk/). The corrective captures used the local production-mode build. Chromium ran both sets at 1440 × 900 and 390 × 844, density 1 and reduced motion. Heroes start at scroll position zero. The two regional captures keep the same offset beneath the fixed header, and the About timeline captures use the same offset from its heading. Full-page captures warm the original scroll reveals in both builds before capture. Remote photographs and analytics were blocked identically. Compare source-backed images and interactions rather than the appearance of blocked remote media.

## Build and search

- `npm run lint` and `npm run build` passed, including TypeScript. The [per-URL results](seo-routes.csv) and [summary](seo-results.json) compare the production and restored pages.
- All **83** sitemap URLs returned HTTP 200 in both builds. Their titles, descriptions, canonical URLs, hreflang, search/social metadata, heading sequences and JSON-LD matched. The closed inquiry panel’s title is excluded from the content heading check.
- Sitemap entries, image sitemap locations and robots text matched. No previous rendered image source or alternative text was removed. Every original internal destination remained, and all **4,853** tested combinations of linking page, target page and fragment resolved. The homepage retained its 57 original internal destinations.
- `/residential`, `/commercial`, `/corporate` and `/mega-projects` still return 308 to the same four sections in `/services`. Unknown routes still return 404, including `/shop`.
- The original and restored homepage both measure 7,720 px on the desktop capture and 13,218 px on mobile. The [baseline measurements](layout-production.json) and [restored and option measurements](layout-restored.json) also record the height of the regional block. The isolated options each keep the same 31 original anchor elements, headings, key copy and the two Lahore addresses. They do not add production routes.

| Regional section height (CSS px) | Desktop | Mobile |
| --- | ---: | ---: |
| Original and restored | 833 | 1,970 |
| Option A | 808 | 1,508 |
| Option B | 687 | 1,319 |
| Option C | 799 | 1,585 |

The measurements use each option’s default state. Option B was also exercised by keyboard without JavaScript. See the [standalone interaction checks](options-verification.json).

## Accessibility and enquiry

- The [browser and axe results](accessibility-results.json) record focused keyboard checks, baseline and restored scans, no-script evidence, and carousel clearances at 320, 390, 768 and 1440 px.
- The keyboard test covered menu and inquiry focus on open, Escape, focus return and the homepage skip link. The carousel was tested with a keyboard, with reduced motion, and with default auto-rotation. The original statistics count up when motion is allowed. With JavaScript disabled all homepage headings and four video elements stayed visible, with direct menu and WhatsApp links.
- The initial hero loaded one photograph and one image preload and made no MP4 request. The first visible carousel image stays in place until the requested slide has decoded. About and gallery video playback remains available when reached.
- The inquiry tested residential, commercial, farmhouse, maintenance, irrigation, water features and accessories presets. It opens the existing number in a source-marked draft. The browser recorded a panel open and a click rather than a confirmed enquiry. A synthetic contact-form submission reached the existing POST endpoint and displayed the source-marked fallback after a local 503 without mail credentials. The test stopped at the draft link. It did not submit to the production form, send a WhatsApp message, or exercise the linked Mac.
- The restored homepage, open mobile menu and open inquiry panel reported no automated violations in the tested WCAG 2.1 A and AA rules. The production client-name contrast and logo link label findings no longer reproduced. The automated checks still flag areas that still require manual verification, including contrast over photographs and whether any meaningful audio needs captions. They do not establish full conformance. Field performance, actual form delivery, WhatsApp receipt and search rankings are outside this local assessment.
