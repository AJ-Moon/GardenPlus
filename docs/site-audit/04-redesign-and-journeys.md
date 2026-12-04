# Redesign proposal and customer journeys

## Visual direction

Keep GardenPlus’s name, garden photography and G/leaf identity. Start with deep forest `#1A3A2A`, ivory `#F7F6F1`, stone `#E9E2D4`, muted sage `#B7C98B`, and dark ink `#203128`. Use sage and stone mainly for surfaces and accents. Verify final contrast rather than using a light sage for small text. Retain Cormorant Garamond for editorial display and Inter for navigation, labels and body. Use Cormorant at a slightly more substantial weight than the current light headings. Make body text at least 16 px at common phone widths, use a practical measure of around 60–70 characters in articles, and vary section spacing by importance rather than repeating the same padding everywhere.

Use editorial features, modest radii, quiet rules and edge-to-edge images only where the original supports them. Set responsive gutters around 20 px mobile and 32–56 px on larger screens. Use content-driven sizes and an accessible solid header. Let the mobile hero image sit beneath text, not behind essential words. Give dark photographic areas short captions on a readable surface. Avoid decorative badges, artificial gradients, autoplay and generic rounded card grids. Animate only optional UI affordances and honor reduced motion. This can fit Tailwind and the current type assets with a handful of reusable layout components.

## Proposed sitemap and navigation

| User-facing label | Route and primary role |
| --- | --- |
| GardenPlus wordmark | `/`, home. |
| Services | `/services` with direct paths to residential, commercial/office, farmhouse and ongoing care, plus design, irrigation and other capabilities. Keep `#residential`, `#commercial`, `#corporate`, `#large-scale` and all 26 service pages. |
| Work | `/portfolio` with an approved still gallery, 3D design section, optional videos and the existing project register. |
| About | `/about` with a clear link to `/clients`, owner-approved history and proof. Keep Clients in footer navigation. |
| Journal | `/blog`, all 26 existing article URLs. |
| Shop | Add `/shop` as a clear coming-soon page after approval. Existing accessories service stays in Services. See [shop proposal](05-inquiry-and-shop.md#future-shop). |
| Contact | `/contact`, WhatsApp and Call, optional email. Footer exposes both addresses. The header can integrate Contact with a primary “Enquire on WhatsApp” action; desktop can show a secondary compact “Call” text link. |
| Coverage, pricing and FAQ | Keep `/landscaping-lahore`, `/landscaping-pakistan`, all 20 location pages, `/landscaping-cost-lahore` and `/faqs`. Link contextually from Services, homepage, journal and footer. Coverage can sit under a Services disclosure without creating a new route. |

Show Services, Work, About, Journal, Shop and Contact in desktop/site menu, with logo returning home. Keep direct links in HTML on all widths. Mobile header needs a named menu trigger and a compact call/WhatsApp action area where room allows. A single fixed mobile contact strip can replace the pulsing bubble if it includes call and WhatsApp, respects safe area and does not obscure content, menu, cookie/permission prompts or form controls. Call from service and contact pages should remain available without opening a panel.

Footer layout: first row brand, short description, distinct Gulberg office and Mustafa Abad site details, confirmed hours, directions, phone and maintained email. Second row company links and compact Services, Lahore areas and Pakistan locations lists. Carry over existing useful hrefs and link labels. A native details control is acceptable for long lists on phones if the anchors remain in the initial HTML, work by keyboard, and there is a direct visible path to both hubs. Use explicit lists with useful names, not repeated calls to quote. Only show confirmed social profiles.

## Homepage structure

| Order | Content and implementation notes |
| --- | --- |
| 1. Site header | Stable wordmark, primary navigation and WhatsApp/Call. Sticky on small screens only if it does not consume too much usable height. Desktop bar and mobile menu share accessible names, active-route state and focus affordances. |
| 2. Hero | Keep the SEO H1 “GardenPlus: Landscaping Company in Lahore, Pakistan” as the visual heading. Add a short design, construction and ongoing care summary. The existing “Grow Beautiful. Live Green.” can be a small brand line if it adds value. Primary “Discuss your project on WhatsApp,” secondary “View our work.” Use an approved native-width garden image with focal-point crop. Show only one hero image and no autoplay. |
| 3. Proof and audience choices | One line for “Based in Lahore · Founded in 1990 · Projects across Pakistan” after verifying claims. Use 3 clear entry rows for Home gardens, Commercial and offices, and Farmhouses, then shorter links to Garden maintenance, Irrigation and fountains, and Pots and planters. Keep a browse-all link. Visitors who know the category can take a direct route or open that category in the panel with one action. |
| 4. Lahore services directory | Retain H2 “Gardening and Landscaping Services in Lahore,” the substantive intro, all 23 destination links and key current service descriptions. Lead with 3–4 compact featured capabilities using the strongest photos, then render a text index grouped into planning/build, maintenance/water, plants/garden elements and project/budget links. Section anchors let users jump and permit crawl without interaction. Use one or two desktop columns per group and a one-column mobile flow with padded links. See exact grouping below. |
| 5. Selected work | 4–6 approved stills with short factual feature captions. Mix a strong garden overview, one hardscape detail and water/planting views. Show only verified and permission-cleared names when mapped. Link to the project register on Work. A still labelled “3D landscape design” may link to a separate design example without occupying a completed-project slot. |
| 6. Pakistan coverage | Retain H2 “Landscaping Services in Pakistan,” current language about design, construction and care, and direct national hub. Mention projects coordinated from Lahore and assessed for feasibility. On desktop use a short narrative and Lahore contact details on one side, then a clean city list on the other; on mobile stack intro, cities and address details. Retain all six current city anchors in content, and the other four in the hub/footer. Both Lahore addresses continue to be visible with Contact. No map stock or city imagery required. |
| 7. Studio and guides | One short founder/story block and one approved garden detail, linked to About/Clients. Use a static factual proof line after approval. Add 2–3 contextual journal links such as cost by plot size, site visits or maintenance. Do not prescribe a fresh-content schedule. Keep videos on Work with optional play; no homepage video wall is required. |
| 8. Pots preview and inquiry | A compact plain-text invitation for garden pots and planters with two options, learn about the planned collection and ask on WhatsApp. Keep the existing accessories service destination in the services directory. Finish with a brief project prompt, labeled phone, WhatsApp and footer. |

The 23 existing Lahore index destinations can be grouped without losing their anchors:

| Group | Existing link text to retain |
| --- | --- |
| Design and build | Garden design; Hardscaping & tuff tiles; Fountains & water features; Lawn grass installation; Artificial grass; Farmhouse landscaping; Commercial landscaping. |
| Care and water | Mali & gardener service; Garden maintenance; Lawn care & grass cutting; Drip & sprinkler irrigation; Garden hose pipes & watering; Tree pruning & cutting. |
| Plants and garden elements | Plant nursery & plant delivery; Tree plantation; Indoor plants; Vertical gardens; Rooftop gardens; Kitchen gardens; Pots, planters & garden accessories. |
| Coverage and budget | Landscaping in Lahore; Landscaping in Pakistan; Landscaping cost in Lahore. |

## Other templates

- **Service detail.** Breadcrumb, current H1 and local promise in the first screen, category-specific WhatsApp and visible Call. Follow with where this service fits, current scope, preparation and process, one or two substantiated examples when available, FAQs, relevant areas and related services or guides. Preserve existing metadata, linked articles, and image and FAQ signals. Use text-led pages if no proof asset applies. For local labour vs projects, make service limits and visit feasibility explicit after owner confirmation.
- **Service hub.** Let people choose by project type first and capability second. Show four legacy audience anchors and clear Maintenance access, then group the 11 core services plus the deeper service links. Keep price/coverage guide links. Move optional videos to Work or a more relevant service page.
- **Location.** Keep exact intents and unique details. Use breadcrumbs to the relevant hub, concise local context, a city-prefilled inquiry path, standard phone link, and local trust only if mapped. On the Pakistan hub make the full 10-city list easy to scan next to process and availability. On the Lahore hub keep all 10 neighbourhoods and both addresses. Preserve practical local FAQs in HTML.
- **Work.** Separate “Selected completed landscapes,” “3D landscape designs” and “Completed project record.” Use a responsive photo grid and simple accessible expand controls only if needed. No project subpages are required. Portfolio metadata can remain as served while the presentation improves. A small owner-edited photo-to-project table with permission and caption is sufficient. No obligation to map every record to an image.
- **About and Clients.** One strong opening, dated facts only as supplied and affirmed, a small “how we work” section, GardenPlus project/coverage proof and CTA. Keep `/clients`. Confirm milestones and testimonial permissions. Existing rows remain useful without fabricated quotes or stock portraits.
- **Journal.** Use editorial topics like “Planning & costs,” “Garden care,” “Planting,” and “Outdoor features.” Reuse the current posts and URLs, keep author/date and accessible filters, and ensure all unfiltered links are reachable in HTML. Article page keeps one H1, introduction/short answer where already present, scannable headings, appropriate image credit, index for long posts, and one relevant conversion action. Preserve technical and editorial references.
- **Contact.** Compact type-led page. First screen has clear WhatsApp/Call and guidance. Give email as the alternative, show both addresses and verified hours, and make maps optional. If a confirmed email form is retained, only ask for contact method and the minimum needed request, and provide a fallback. No account, CAPTCHA wall, automatic chatbot or manual duplicate form.
- **Shop.** Small editorial page with declared range and inquiry path. Preserve the current service pages for gardening/plant supply. See the [shop specification](05-inquiry-and-shop.md#future-shop).

## Journeys

| Visitor and typical entry | Next action and information |
| --- | --- |
| Residential from Home, Lahore hub or local service | Show gardens and design/build options, then “Discuss a home garden.” Ask for city or area, approximate outdoor size in marla/kanal/sq ft, new build or renovation, and optional 2–3 photos in WhatsApp. Keep a View work and a direct Call path. |
| Commercial, office, developer | Route to commercial and corporate content or related scope. Prefer “Discuss a commercial site” over a generic free quote. Ask for city, site type, rough area, desired scope, opening or handover timeline, and plans/photos if available. Verified approved references only. |
| Farmhouse | Retain the farmhouse service route and mention scale and phasing. Ask for city/area, plot size, existing condition, planting/water/structures as needed, optional site photos. |
| Maintenance or mali | Link to maintenance contract, lawn care or gardener service according to the user’s need. Ask for area, garden size, one-off vs recurring frequency, current concerns and an optional photo. Confirm practical coverage from Lahore. |
| Irrigation, fountains and other services | Deep link to exact service. Prefill irrigation, water features or other landscaping with the source slug. Ask for existing vs new system, issue, approximate area, water/power when relevant and optional photographs. Always offer Call for people who prefer a quick discussion. |
| Pots and planters | Let visitors land on existing accessories page or `/shop`; both can open Pots and planters. Ask for city, indoor/outdoor use, approximate size, quantity or photos of the desired style. Do not claim it is in stock or accept payment at launch. |
| General inquiry | Contact or footer goes directly to a panel or phone. General opens by default outside service pages. City and one-line purpose are sufficient. The visitor can send a chat without completing extra fields. |
