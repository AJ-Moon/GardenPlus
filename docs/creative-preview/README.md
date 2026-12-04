# GardenPlus homepage creative preview

This local Next.js preview starts from the corrective build at `c2a2c57`. The attached prototype and desktop and mobile references guided the photo-led discovery cards and the layout of the Lahore service directory. The preview keeps the existing full-screen hero, logo and navigation, About story and video, client strip, project records, animated statistics, three visible homepage videos and centered closing call to action. The full company history and Our Journey timeline remain on `/about`.

## Review the homepage

Run `npm run build` and `npm run start -- --hostname 127.0.0.1 --port 4180`, then open [the local preview](http://127.0.0.1:4180/). The screenshots use Chromium at 1440 × 900 desktop and 390 × 844 mobile, 1× device scale and reduced motion. Before-and-after images use the matching production baseline already captured in the corrective audit. The regional comparison aligns the start of the section in each viewport.

| Review | Desktop | Mobile |
| --- | --- | --- |
| Full homepage | [Preview](screenshots/desktop-home.jpg) · [Before and after](screenshots/compare-desktop-home.jpg) | [Preview](screenshots/mobile-home.jpg) · [Before and after](screenshots/compare-mobile-home.jpg) |
| Hero | [Before and after](screenshots/compare-desktop-hero.jpg) | [Before and after](screenshots/compare-mobile-hero.jpg) |
| Customer journeys | [Preview](screenshots/desktop-discovery.jpg) | [Preview](screenshots/mobile-discovery.jpg) |
| Services | [Preview](screenshots/desktop-services.jpg) | [Preview](screenshots/mobile-services.jpg) |
| Lahore and Pakistan | [Before and after](screenshots/compare-desktop-regional.jpg) · [Pakistan coverage](screenshots/desktop-coverage.jpg) | [Before and after](screenshots/compare-mobile-regional.jpg) · [Pakistan coverage](screenshots/mobile-coverage.jpg) |
| Company story and video | [Preview](screenshots/desktop-story.jpg) | [Preview](screenshots/mobile-story.jpg) |
| WhatsApp inquiry | [Preview](screenshots/desktop-whatsapp.jpg) | [Preview](screenshots/mobile-whatsapp.jpg) |

## Review the decisions

The homepage gives families, businesses and farmhouse owners an early way into the relevant service pages. Standard service links are carried by a photographed feature and four compact service rows. The Lahore service directory uses native disclosures with normal HTML anchors. Pakistan coverage follows with six city links and both Lahore addresses. Scrolling farther reveals GardenPlus photographs, then the original completed-project register.

The desktop preview is longer because it adds early customer journeys and a GardenPlus photo gallery. The mobile preview is shorter because the new regional layout compresses a previously long list. The approved contact routes and WhatsApp panel remain available. The prototype is limited to the homepage and uses the current production application and dependencies. [Photography, concepts and clearance](media.md)

## Verification

- Live HTML comparison against all 83 existing sitemap URLs held titles, descriptions, canonical URLs, structured data, sitemap image entries, robots.txt and four legacy redirects constant. All 27 original homepage headings are present. The new headings describe the additional discovery and photography sections. Across 4,853 internal route-and-anchor pairs, the test found zero missing original targets or broken local destinations. [SEO report](seo-results.json) · [Route-by-route results](seo-routes.csv)
- Browser checks covered the carousel by keyboard, reduced motion, animated statistics, menu and WhatsApp focus restoration, service-category selection, direct WhatsApp fallback and native Lahore disclosure without JavaScript. Each viewport requested one first-slide source at initial render and started with no MP4 requests. [Browser results](browser-results.json)
- The four homepage MP4s contain video tracks only. Axe reported no automated violations at either review viewport and flagged photo-overlay contrast for manual review. The verification checked the WhatsApp draft and phone destination without sending a message or submitting the contact form.
