# WhatsApp inquiry and future shop specification

## Inquiry panel

Use the existing WhatsApp account on **+92 300 8450025** with URL number **923008450025**, and the existing call link `tel:+923008450025`. The website opens a prefilled draft. The visitor sends it, adds photos if useful, and the owner or administrator replies in the normal WhatsApp app or on the linked Mac. No additional login, WhatsApp service, automation, chatbot or inbox is needed for launch. Click-to-chat format and behavior are documented by [WhatsApp Help Center](https://faq.whatsapp.com/5913398998672934/).

1. A labeled WhatsApp action opens a panel on desktop or an accessible sheet on mobile. Inline Contact can reuse the same content without opening a dialog. Opening from a service or area passes a stable category and optional city hint. Global Home/Contact defaults to General unless a specific entry selected a category. User can change the category. Maintain a direct Call link outside the panel.
2. Show one explicit select or radio set and 2–3 short instructions that change with the selection. Optional city/locality and approximate size can help the draft. Ask submitters to add photos, exact address, name, phone, budget and further private details in WhatsApp as needed. Never collect uploads on the site. Give visitors an obvious optional “Continue to WhatsApp” link even if they leave optional inputs blank.
3. Generate and, if space permits, preview the draft from category configuration. Encode once with `encodeURIComponent` and use an actual anchor to `https://wa.me/923008450025?text=...`. During open tell users “You’ll review and send the message in WhatsApp.” Provide a Copy message button with a clipboard confirmation and show the number/Call if the app cannot open. Use a static source-marked WhatsApp anchor and contact links as the default experience when JavaScript is unavailable. Do not put an enquiry in a page query, cookies, localStorage, form endpoint or marketing log.
4. If implemented as a modal, set accessible name, place focus into it, constrain Tab, support Escape, block background interaction, preserve scrolling and return focus to the trigger. Give the selector and guidance clear labels. Support zoom, small widths, keyboards and mobile browsers. A non-modal inline version remains available on Contact. Do not automatically focus text inputs and bring up a mobile keyboard when the panel opens.

| Category and route defaults | Guidance shown and details requested in draft |
| --- | --- |
| Residential `residential`, from `/services#residential` and home-design links | Tell us your city, approximate garden size in marla, kanal or sq ft, and whether you are starting fresh or reworking a garden. Add 2–3 photos in chat if available. |
| Commercial / offices `commercial`, from commercial, corporate and large-scale service entries | City and site type, approximate size, desired work and opening/handover timing. If allowed, share site photos or plans in chat. |
| Farmhouse `farmhouse`, from `/services/farmhouse-landscaping-lahore` | City and plot size, existing site, intended areas or phases and site photos if useful. |
| Garden maintenance `maintenance`, from maintenance contracts, mali and lawn care | Area and garden size, one visit or recurring, current problem or desired frequency and one optional photo. |
| Irrigation `irrigation`, from irrigation and watering services | Area size, new or existing sprinkler/drip, water source if known and photo of affected area or equipment. |
| Fountains and water features `water_features`, from water features/fountains | Installation, repair or care, approximate size/water access, and optional photos. |
| Other landscaping `other_service`, from discrete services such as civil works, structures, plants or lighting | Known service and city, quick scope, rough area if relevant, plus optional image. Use the real source service label in the draft. |
| Pots and planters `planters`, from accessories and Shop | City, indoor or outdoor use, approximate size/quantity and reference photo in WhatsApp. Only discuss availability with a person. |
| General `general`, default for Contact and global CTA | One-line reason and city if relevant. No size or photo requirement. |

Use explicit route/slug mapping and pass category per CTA. If a path has mixed intent, the exact link can choose a category and the generic header stays General. A future `InquiryDraft` can be a small shared representation with category, source path, optional service key, optional area/size, optional reference and version. Category rules and message formatting can be pure shared functions. Keep the click-to-chat adapter separate from formatting and measurement. This creates a clean boundary for an owner-approved future official API adapter and inbound webhook without introducing either now.

Example for a visitor starting from Farmhouse:

```text
Hi GardenPlus, I’d like to discuss farmhouse landscaping.

City / area: Lahore, near Bedian Road
Approximate plot size: 2 kanal
I can share site photos and tell you what work I have in mind.

Source: GardenPlus website / Farmhouse landscaping
```

For missing optional details omit empty lines and keep the appropriate prompt, e.g. “I can share the city, approximate area and photos in this chat.” Use a consistent marker such as `Source: GardenPlus website / Farmhouse landscaping` across handoffs, including global and fallback entry. Optionally add an opaque short `GP-XXXXXXX` reference generated once per panel session and shown in the copy if the owner wants a way to reconcile chat counts. Generate it with platform randomness and keep it in memory. It is a reference for staff, not an order number, authentication token or proof of delivery. Website attribution can be edited or deleted before sending.

## Tracking and actual inquiries

| Signal | Owner meaning and data contract |
| --- | --- |
| `inquiry_panel_open`, optionally `inquiry_category_selected` | Optional measurement of friction. Include only `page_path`, initial/final category, entry placement and a coarse service key. Do not send names, numbers, draft text, exact locations, photos, query strings or URLs containing `text=`. Do not wait for analytics to complete before a handoff. |
| Existing `click_whatsapp` | Reuse one event for outbound panel handoff and existing direct anchors, adding `entry_point` and `category`. One event per click. Update the delegated listener to identify panel links without adding a second event at the component. Category remains coarse. Link opening is not conversation initiation or send confirmation. |
| Existing `click_call`, `click_email`, `quote_whatsapp_fallback` | Separate clicks/offered fallback, no receipt or answered-call claim. A successful, accepted Resend submission remains `generate_lead` as quote form method if kept. Confirm whether the inbox received it separately. |
| Confirmed WhatsApp inquiries | Track a received (and optionally qualified) website-marked inbound chat in an owner-controlled weekly tally by category. Read/reply manually on the existing linked Mac. Count one request per thread/reference in the agreed reporting period and acknowledge unmarked chats cannot be reliably attributed. If the owner needs no reconciliation, use marker-only tally without individual chat identifiers. Do not create a website conversion event from the browser. |
| Future official API | Separate later project. A webhook could confirm a marked inbound message, deduplicate platform event IDs and report confirmed leads without counting clicks. Before introducing it, check owner requirements and current official number/client coexistence and consent rules. Do not assume the offline number, device link or operating routine will migrate unchanged. |

Check GA4 enhanced outbound tracking and any Vercel analytics enrichment so the complete prefilled link is not sent as `link_url`. Keep manual event data nonsensitive and avoid automatically collecting visitor-provided text. Review current consent and analytics configuration with the owner. Use fabricated values only in tests and confirm the browser opens a draft without sending a message.

## Future shop

Launch can add a single, tasteful **GardenPlus Shop: Coming Soon** page at `/shop`. Explain the planned collection of fibreglass pots, decorative pots and planters, with a few related accessories only after approval. No plants, prices, product placeholders, checkout or payment collection. Add one `Ask about pots and planters` action opening the Pots category, and link back to gardening and landscaping. Type and material names can carry the page visually. Do not use decorative landscape vessels to imply exact products. Consider `noindex,follow` and exclusion from the initial sitemap for the temporary page, while keeping it reachable through navigation. Revisit indexing when the page has useful factual catalogue content. The existing `/services/garden-accessories-lahore` remains indexable at its own URL and serves its broader search intent.

| Stage | Shape |
| --- | --- |
| Coming soon | Only `/shop`. Text-led and connected to the inquiry panel. No empty item pages, duplicate collections or fake prices. |
| Real catalogue later | `/shop` houses a short collection and category navigation. Use stable `/shop/products/[slug]` for actual items. Add `/shop/collections/[slug]` only when the catalogue is large enough for distinct collection pages. Until volume requires change, maintain a small validated TypeScript or JSON catalogue in the repo. Product fields can include stable ID/slug, label, type, material, dimensions, colors, actual images and alt, approved price and availability state if displayed. Keep images tied to an approved SKU, support sold out/unavailable states, and add product schema only from real fields. |
| Checkout later | Optional cart at `/shop/cart` and checkout at `/shop/checkout`. Use the server to validate SKUs, quantities, inventory/availability, shipping region and current PKR totals. Guest checkout collects only necessary name, contact and delivery information. Show a delivery estimate or contact-to-confirm policy supplied by the owner. Store the immutable item/price/shipping snapshot and create an opaque unique order reference with idempotency for retries. Begin with an appropriately small private order store and admin process after approval. |
| Bank transfer / manual verification | Create the order first in `awaiting_transfer`. Show the owner-approved bank instructions, amount and unique order reference on the confirmation screen. A button opens the same existing WhatsApp number with an order reference; customer attaches their transfer screenshot in chat. An administrator verifies funds actually received in the bank account, matches reference/amount and records the payment confirmation before fulfillment. A screenshot alone does not mark an order paid. Separate states such as `awaiting_transfer`, `verification_pending`, `paid`, `fulfilled` and `cancelled` prevent premature dispatch. Handle duplicate transfers, possible screenshots for a different order and manual cancellations consistently. |
| Order privacy and operations | Do not put delivery details, bank screenshots or personal data in analytics, a public confirmation URL or WhatsApp source markers. Use the existing chat for screenshots, keep them out of the repository and site, and approve who can see the account and how long proof is retained. A short reference aids support but cannot authorize access. Set delivery area, terms, bank-account display, manual reconciliation, cancellations and payment/stock ownership before scope approval. Keep cart, checkout and order confirmations out of search. |

The current design does not require a subscription, CMS, payment gateway, customer accounts or integration with a paid WhatsApp provider. The later order state and secure persistence are conditional on starting a real checkout, not dependencies of the preview.
