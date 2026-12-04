# Living Garden preview

[Open the local Living Garden](http://127.0.0.1:4180/#living-garden). The viewer follows the original Our Story section on the homepage. The About page still carries the full story and Our Journey timeline.

| Review | Desktop | Mobile |
| --- | --- | --- |
| Daylight | [1440 × 900 viewport](screenshots/desktop-section.jpg) | [390 × 844 viewport](screenshots/mobile-section.jpg) |
| Evening mode | [Desktop](screenshots/desktop-evening.jpg) | [Mobile](screenshots/mobile-evening.jpg) |

The integration uses the supplied panorama unchanged. The water overlay samples the actual decoded image dimensions, adds downward texture movement and soft glints at the pool edge, and stops when the fall leaves the viewport or the tab is hidden. Scene controls include drag and swipe, arrows, a range slider, keyboard Home and End, and seven hotspots linked to the corresponding services. Fullscreen uses the browser’s native mode where available and an expanded view with keyboard focus management elsewhere.

The viewer bundle and artwork load on approach or on request. With JavaScript disabled, visitors have a static panorama and direct links to each featured service. The existing GardenPlus WhatsApp number is used for the garden enquiry link.

The supplied HTML was run before implementation. The integration was checked in Chromium desktop and mobile emulation, including vertical scrolling, animation pause and resume, fullscreen, its fallback at 320 px, reduced motion, keyboard focus, accessible names, and the JavaScript-free view. The baseline comparison preserved the pre-existing homepage markup, About markup, homepage metadata, and all 83 sitemap URLs. The review images show the full section with the fixed site header and floating WhatsApp button hidden only for the captures.
