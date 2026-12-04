# Integration performance

The preserved candidate and integrated application ran as separate production builds. The homepage lab used three fresh Chromium contexts per viewport, a 390 × 844 touch viewport or 1440 × 900 desktop viewport, 4× CPU throttling, 150 ms latency, 1.6 Mbps download and 0.75 Mbps upload. Caches in the browser were disabled and external images and analytics were blocked consistently. Results are medians. The click probe is a synthetic menu or next-slide action measured to the second animation frame. It is not field INP.

| Profile | LCP preserved → integrated | CLS | Blocking time | JS transferred | Synthetic click latency |
| --- | ---: | ---: | ---: | ---: | ---: |
| mobile | 1092 → 1468 ms | 0 → 0 | 133 → 224 ms | 199.0 → 199.2 KiB | 55 → 139 ms |
| desktop | 1060 → 1116 ms | 0.0028 → 0.0028 | 160 → 172 ms | 199.0 → 199.2 KiB | 77 → 53 ms |

The integrated build did not request Living Garden images or the portrait Reel during the initial view. The garden remains separately loaded near its section. Its two canvases use visibility-aware, frame-limited loops. The portrait video retains its viewport-driven source and pause behavior, with no added preload. The hero already deferred secondary images until needed. Its rotation timer now stops when the entire hero leaves the viewport. The approved client marquee also pauses offscreen and retains its manual pause control. In a 7.2-second offscreen check, the preserved carousel moved to slide 2 and its marquee reported running. The integrated carousel stayed on slide 1 and the marquee paused. Returning to the hero resumed and advanced the carousel. [Offscreen verification](evidence/integration-offscreen-behavior.json)

Scroll reveals now use server-rendered content and one shared observer, removing individual client-side reveal wrappers. Direction, duration, delay, and the approved focus and reduced-motion behavior are maintained. A matched short Chrome trace recorded 295 → 161 ms in FunctionCall scopes, 193 → 131 ms in Layout and 231 → 141 ms in stylesheet/layout-tree updates. Trace scopes overlap and one trace is diagnostic. The repeated lab did not show an overall initial load win. Mobile LCP, blocking, and click timing were higher in the integrated runs. The project retains the verified visibility guards and records the remaining startup variance for Preview and physical-device review. No delivery claim is based on the trace or lab alone.

[Raw benchmark runs and trace summaries](evidence/integration-performance.json)
