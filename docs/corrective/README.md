# GardenPlus corrective homepage review

The original audited commit, `6202289d43b4f38484d2c0704fbda7572fa401a0`, is the visual baseline. This branch restores that design and applies only targeted engineering and accessibility improvements. The rejected Phase 1 branch remains available at `595c63e`. The restored preview runs at [localhost:4179](http://127.0.0.1:4179/) while the local server is active.

The live regional services section still has its original design and content. Options A, B and C below are independent review assets under `docs/` and are absent from the app routes, sitemap and production bundle.

| View | Desktop | Mobile |
| --- | --- | --- |
| Production homepage baseline | [Full page](screenshots/production-desktop-home.jpg) · [Hero](screenshots/production-desktop-hero.jpg) | [Full page](screenshots/production-mobile-home.jpg) · [Hero](screenshots/production-mobile-hero.jpg) |
| Restored homepage | [Full page](screenshots/restored-desktop-home.jpg) · [Hero](screenshots/restored-desktop-hero.jpg) | [Full page](screenshots/restored-mobile-home.jpg) · [Hero](screenshots/restored-mobile-hero.jpg) |
| Side-by-side comparison | [Hero](screenshots/compare-desktop-hero.jpg) · [Entire page](screenshots/compare-desktop-home.jpg) | [Hero](screenshots/compare-mobile-hero.jpg) · [Entire page](screenshots/compare-mobile-home.jpg) |
| Current regional section in the restored page | [Lahore and Pakistan](screenshots/restored-desktop-regional.jpg) | [Lahore and Pakistan](screenshots/restored-mobile-regional.jpg) |
| Original and restored About timeline | [Before and after](screenshots/compare-desktop-about-timeline.jpg) | [Before and after](screenshots/compare-mobile-about-timeline.jpg) |
| Inquiry and navigation | [WhatsApp panel](screenshots/restored-desktop-whatsapp.jpg) | [WhatsApp panel](screenshots/restored-mobile-whatsapp.jpg) · [Original-style menu](screenshots/restored-mobile-menu.jpg) |

| Regional option, for approval | What it changes | Preview |
| --- | --- | --- |
| A. Compact directory | A small set of visible categories, followed by a single band with national coverage and both addresses. Easiest to scan when a visitor knows the service name. | [Desktop](screenshots/option-a-desktop.jpg) · [Mobile](screenshots/option-a-mobile.jpg) · [Standalone HTML](options/option-a.html) |
| B. Interactive service discovery | Native expandable service groups with a visible coverage and address area. All 31 original links remain in the HTML and the groups work from the keyboard with JavaScript disabled. The best choice if shortening the mobile section is the priority. | [Desktop](screenshots/option-b-desktop.jpg) · [Mobile](screenshots/option-b-mobile.jpg) · [Mobile interaction](screenshots/restored-mobile-option-b-interaction.jpg) · [Standalone HTML](options/option-b.html) |
| C. Services and coverage with photography | Groups the service links next to a forest-green coverage panel, with a short crop of an existing garden fountain photograph. No location or named project is attributed to the photo. | [Desktop](screenshots/option-c-desktop.jpg) · [Mobile](screenshots/option-c-mobile.jpg) · [Standalone HTML](options/option-c.html) |

[Review and regression results](verification.md) · [Nine-photo comparison and decisions](media-review.md) · [Later portfolio plan](portfolio-notes.md) · [Prior site audit](../site-audit/README.md) · [Prior media audit](../media-audit/README.md)

## Functional improvements retained

- The original visual menu now uses a native dialog. It sets focus on open, closes on Escape, returns focus, and has a no-script path to the same navigation links. The decorative monogram is hidden from assistive technology so the logo link’s accessible name matches its visible wordmark.
- The carousel keeps its original text, buttons, photography, arrows and indicators. Mobile arrows move below the copy. The first image is preloaded; subsequent images are requested as needed and decoded before a transition. Keyboard focus pauses rotation and the browser’s reduced-motion setting prevents automatic rotation by default.
- Existing scroll reveals remain active for visitors who allow animation. Headings, core content, and four playable video elements are available without JavaScript. The original client list and marquee remain, with stronger contrast for the client names. Service cards keep the same layout and imagery and use a more accurate responsive image size for the homepage.
- The recognizable floating WhatsApp button opens a category panel in the original palette. Service and legacy segment pages set the initial category. The draft uses the existing number and a source marker. Direct WhatsApp works without a script. Opening the panel and clicking through are separate events. The existing email form and its WhatsApp fallback remain, and the fallback now clearly explains the user must send the draft in WhatsApp.
- ESLint works again without adding a runtime dependency. The site still uses the existing Next.js architecture.

## Rejected visual changes left out

The corrective branch uses the original logo, menu layout and hero proportions, the original Cormorant Garamond and Inter scale, the photography-led service cards, the ambient About preview and company story, the client credibility strip, the named project register, the animated statistics, the visible videos, the centered CTA, and the existing footer. The About page retains its values, chronological milestone cards and alternating Our Journey layout. The rejected editorial stylesheet, oversized heading scale, asymmetrical gallery, text-only replacement for the service cards, collapsed video presentation and pots preview are absent. The shop is deferred entirely.

The approval decision is limited to the restored homepage and to selecting A, B or C for the regional block. The remaining page templates have not been redesigned.
