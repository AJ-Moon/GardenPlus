# Living Garden preview

[Open the local Living Garden](http://127.0.0.1:4180/#living-garden). The viewer follows the original Our Story section on the homepage. The About page carries the full story and Our Journey timeline.

## Browser previews

| View | Desktop | Mobile |
| --- | --- | --- |
| Day, centered on the waterfall | [1440 × 900 viewport](screenshots/desktop-section.jpg) | [390 × 844 viewport](screenshots/mobile-section.jpg) |
| Night, at the same position | [Desktop](screenshots/desktop-evening.jpg) | [Mobile](screenshots/mobile-evening.jpg) |
| Left edge in daylight | [Desktop](screenshots/desktop-day-pavilion.jpg) | [Mobile](screenshots/mobile-day-pavilion.jpg) |
| Right edge at night | [Desktop](screenshots/desktop-night-pond.jpg) | [Mobile](screenshots/mobile-night-pond.jpg) |

## Artwork

- The original 2,172 × 724 WebP remains intact at `public/experiences/living-garden.webp` and serves the JavaScript-free view.
- `living-garden-wide.webp` uses that approved daytime center and native ImageGen outpainting at the edges. A short blend joins the new seating nook, pathways, pottery and pond bank to the center. The final canvas is 2,912 × 724, about 34% wider at the same height.
- `living-garden-night.webp` combines two matched ImageGen relights of the same composition. The center holds the original architecture and camera framing. The night plate adds warm light inside the pavilion, around the paths, under the planting and beside the bridge, with lit falling water and reflecting highlights on the pond.
- The scene pans to finite edges. The source is a flat architectural image, so its physical field of view is uncalibrated. The viewer uses gentle perspective and a separately moving shade for depth.

## Interaction and loading

The unmarked garden stays open for pointer dragging, touch swiping, keyboard navigation and the two arrows. A curved position indicator follows the movement and works as a keyboard-accessible range control. Service selections and ordinary service links sit below the scenery.

The viewer and day panorama load near the section or on demand. The night plate loads on first use and crossfades without moving the scene. Separate feathered canvas crops animate the waterfall and actual pond reflections. They pause outside the viewport, in a background tab or at the visitor’s request. Reduced motion disables easing, inertia, perspective and the initial water animation. Fullscreen uses the native browser mode where available and a keyboard-managed expanded view elsewhere.

## Verification

Chromium desktop and mobile emulation covered image loading, day/night position retention, horizontal gestures, vertical touch scrolling, easing, keyboard navigation, ripple animation, fullscreen, the 320 px reduced-motion fallback and JavaScript-free service links. The screenshots hide the site header and floating WhatsApp button only during capture.

The generated homepage outside the viewer, the About page and timeline, homepage metadata, all 83 sitemap URLs and the original panorama matched their baselines.
