# Experience concepts and enquiries

Public page: `/experience-concepts/`, linked from the homepage in EN/NL/FR navigation. Owner authorized direct publication on 27 November 2026. ExecutXR branding only.

- Digital conversation concept: indicative EUR10,000.
- Interactive reconstruction, with Rupelmonde Castle as example: indicative EUR30,000. This is an example budget, not the historical project's price.
- Interactive event journey: from EUR75,000; a five-minute experience deployable at events, scalable to hundreds of visitors/hour depending on simultaneous participants, setup and changeover time. Confirm capacity and deployment scope in the quote.
- Education/government: up to15% discount on either concept, confirmed in the quote.
- Scope, installation, recurring costs, tax and timing are determined in the quote. No fixed delivery or all-inclusive package is promised.

The native enquiry form submits to existing HubSpot portal25692968/form6025e8f6-452b-407d-b99f-daebe68a4809. Email and name use existing contact fields. Organisation, concept, question and sanitized campaign source are recorded in the submission's message field. Organisation text is not an automatic CRM company association. A submission does not subscribe someone to marketing.

Optional HubSpot visit tracking and Umami aggregate analytics load only after opt-in; DNT/GPC disables both. Preferences can be reopened from the footer. Only bounded UTM source/medium/campaign/content values are passed from the query; arbitrary query strings and fragments are excluded. Following a successful form response, opted-in visitors are identified and a virtual `/experience-concepts/enquiry-received` pageview is recorded. HubSpot form submissions remain the enquiry source of truth. Clicks/visits are not enquiries or signed sales. No Enterprise custom-event entitlement is assumed.

Umami runs on the active ExecutXR Land discovered through Land Registry (`executxr`, native Land inside the planet-one Incus instance). Its PostgreSQL database, upstream application and first-party `nimsforestumami` connector are managed through `organization-core`. The website remains on GitHub Pages. The reporting console is https://analytics.executxr.mynimsforest.com/ and requires IAMnim organisation-admin access. The private integration credential is in Mycelium, never in website source.

The tracker records public pageviews, bounded campaign tags and `enquiry_queued` only after an accepted form HTTP response. It strips contact details, page titles, arbitrary event properties, private query parameters and fragments before transmission; the collector independently sanitizes again. Declining or revoking consent, DNT and GPC suppress collection. An `enquiry_queued` event is not confirmation of a CRM record, qualified lead or sale. Reconcile actual enquiries with HubSpot. Consent and blockers mean analytics is not a complete census.

The connector exposes organisation-scoped `read stats|pages|referrers|campaigns|events` for 1, 7 or 30 days and appears online in Tools Registry. Since connector v0.2.0, it also publishes aggregate observations every 30 minutes through River. The versioned Forest TreeHouse projects these into the existing restricted shared context for Nudge and other authorised nims. Chat and audits receive the same source-dated record. The NimsForest HubSpot connector reads CRM cohorts and emits its normal observation event; this does not imply every website click is an event on the forest bus. Setup browser traffic uses `utm_source=deployment_qa` and `utm_campaign=executxr_umami_launch`; exclude it from campaign results. The periodic shared record excludes tagged `deployment_qa` rows and reports their statistics separately; on-demand reports remain unfiltered. Zero eligible recorded traffic does not prove nobody visited: consent and blockers limit coverage. Non-QA traffic is not synonymous with organic-search traffic.

Validation: desktop/mobile layout; mocked HubSpot rejection and success; form contents retained on error; success shown only after accepted response; no analytics script before consent; private query/hash filtering. A live invalid-email probe unexpectedly returned HTTP200; CRM lookups for the two QA addresses returned404. Do not treat that probe as rejected, a verified contact, or a real conversion. Successful live delivery must be verified against an actual submission in HubSpot; do not describe mocked acceptance as a real CRM conversion.

Umami rollout validation (29 November 2026): private health and bus passed, wrong-organisation reads returned403, anonymous reporting redirected to IAMnim, unbound callback returned403, public script loaded, and a private database dump restored into an isolated temporary database with matching website and row counts. Browser QA passed no-consent/revocation/GPC handling, rejected-form/no-conversion, accepted mocked-form event, and filtering of private inputs. Mocked form success does not write a real HubSpot contact.

### Shared site design

The homepage, team page and concept landing page share `/css/site-header.css` for the header, navigation, language controls and brand tokens. Keep menu labels/order in sync across all three HTML files. New marketing pages must load the same Fraunces, Public Sans and IBM Plex Mono font stylesheet as the homepage.

The concept page supports EN/NL/FR through `js/concepts-language.js`, using the existing `executxr-site-lang` preference. All three pages default to English when no preference is saved. Its select options retain stable Dutch CRM values across languages; the form records the consent wording actually displayed. Prices, HubSpot destination and consent-gated analytics are unchanged.

All public URL slugs are English, independent of the selected content language. The former `/beleef-uw-verhaal/` address remains a static HTML/JavaScript redirect to `/experience-concepts/`; GitHub Pages does not provide a configurable server-side 301 for this path. JavaScript preserves query parameters and maps the previous `#concepten` bookmark to `#concepts`; without JavaScript, refresh/link fallback opens the new canonical page.

### Concept imagery

Concepts use full-width images ahead of the copy. Existing owned site assets `mercator-kiosk.jpg` and `danone-birmingham.jpg` illustrate the conversation partner and event journey. The Birmingham photo illustrates an event setup; it is not evidence that the pictured setup alone serves hundreds/hour or costs EUR75,000.

`img/rupelmonde-castle-1641.jpg` is the historical illustration from *Flandria Illustrata* (1641), Antonius Sanderus. Source: https://commons.wikimedia.org/wiki/File:Kasteel_Rupelmonde.jpg (original https://upload.wikimedia.org/wikipedia/commons/6/64/Kasteel_Rupelmonde.jpg). Wikimedia marks it public domain (PDM 1.0). The visible caption identifies the artist and year and links to the source; this is not presented as a screenshot of the digital reconstruction. Retrieved 29 November 2026. Existing up-to-15% education/government discount remains scoped to the first two offers; no new third-offer discount is assumed.

### Dedicated landing pages

The overview links to a separate page for each sellable format:

- `/experience-concepts/digital-conversation-partner/`: around EUR10,000.
- `/experience-concepts/interactive-reconstruction/`: around EUR30,000, with the Rupelmonde example.
- `/experience-concepts/interactive-event-journey/`: a five-minute event experience from EUR75,000, with setup-dependent throughput.

`/science-communication/` is an audience/application entry point for research groups, universities and science-led organisations. It covers public engagement, research dissemination and communicating complex science; it links to the three formats without inventing a fourth fixed-price package. It is reachable from the homepage's corporate/sector path and the concepts overview.

Each page has distinct canonical/social metadata, the shared header/fonts/language preference, a relevant image and an enquiry form carrying its own stable offer value. New pages are authored in English as the no-JavaScript fallback and support NL/FR through the shared translator. The translator tolerates page-specific sections and updates title/description metadata from the authored page metadata.

HubSpot submissions include the dedicated source URL, sanitized campaign tags and stable enquiry name/offer. Optional conversion pageviews use that page's `/enquiry-received` suffix. Umami continues recording `enquiry_queued` against the actual page only after an accepted form response and with consent. Page attribution does not imply new CRM company associations or proof of a sale.

### VR headset rental

`/vr-headset-rental/` is a direct request form (quantity, dates/period, location and contact details), with the offer beside it. iPads are explicitly excluded at the owner's request. The source of the kit contents, rental prices and terms is the owner-provided product sheet at https://drive.google.com/file/d/1HpaWbQIBTHEbd32UhMgy8tZ3lqowCPaq/view (read 29 November 2026); an unmodified copy is published as `/files/quest-3-rental-kit.pdf`.

Quest 3 512 GB + controllers, BoboVR S3 Pro strap, B100 battery and C3 case; EUR99 per kit/week excluding VAT; one-week minimum. The source's committed-duration tiers are 4 weeks/EUR74.25, 13/EUR49.50, 26/EUR39.60, 52/EUR29.70 per kit/week excluding VAT. The site does not promise live stock, instant booking or a specific delivery date. Delivery, on-site setup and content loading are add-ons; deposit/insurance may apply. Technical support and defect replacement are included per the sheet. Quantity, dates and location are sent to HubSpot in the submission message, never to aggregate analytics.

### Hospitality and professional hosts

`/hospitality/` is the dedicated human-support offer, linked from the homepage's People on site section, the rental page and the concept/science footers. Source: owner-provided service fiche https://docs.google.com/document/d/1kShCkGFEFo-ajKOs58M9zzgJTgu-NQU2/edit, read via public text export on 29 November 2026.

Rates are EUR349 for four hours and EUR599 for eight hours, per host excluding VAT. Briefing, preparation and travel within Belgium are included. Multi-day and recurring programmes are quoted; international deployments are quoted separately. Hosts support welcome/onboarding, fitting/hygiene, guidance/troubleshooting, queues and debrief/handoff, with preparation and post-event feedback. Dutch/English; French on request. No automatic staff availability or guaranteed throughput is promised. Team size is discussed based on headsets, sessions and visitor flow.

The direct form captures event dates, venue, booking format and optional host count, plus contact details and optional requirements. Unknown host count is allowed. These fields join the existing HubSpot message alongside the specific page/offer; consent-gated aggregate analytics receives no submitted details. The supplied public-asset photo illustrates hosts at a live experience. Other product/package offers mentioned in the source fiche are not newly advertised by this change.

Owner clarification: in addition to the included briefing/preparation, second-line technical support is optional. The page offers an unchecked request checkbox; scope and availability are agreed in the quote, with no invented price, response time or coverage promise. Selected requests are recorded in the HubSpot message. Processing consent is read specifically from the processing checkbox label, independently of optional service checkboxes.

### Shared navigation

Primary navigation groups the three formats under Experiences, science communication, heritage and family discovery under Applications, and rental and hospitality under Services, with direct How we work, About and Contact links. The compact mobile header opens the same navigation and language controls. Disclosures use native details/summary; JavaScript adds single-open behaviour, outside-click/Escape handling, current-page highlighting and mobile expansion. Without JavaScript, links remain available.

Edit `_includes/site-header.html` for markup, `css/site-header.css` for styling and `js/site-navigation.js` for interaction/navigation labels. Run `python3 scripts/sync-site-header.py` to update the static marketing pages, then `python3 scripts/sync-site-header.py --check`. The shared script observes the page's existing language selection rather than introducing a separate preference.

## Application areas

Navigation separates formats (Experiences), audience needs (Applications) and practical delivery support (Services). Applications contains science communication, `/heritage-collections/` and `/family-kids/`; Services contains only headset rental and hospitality. “Applications” is the current working label and can change without changing the page URLs.

The heritage page focuses on stored collections, archive material, wider audiences and outreach beyond museum walls. It does not assert a universal 95% storage figure: this varies by collection. Existing sourced Rupelmonde illustration retains its attribution. Its enquiry uses the shared consent-gated HubSpot form and analytics, with a stable Heritage and collections source label.

### Family and kids

`/family-kids/` is an application page for games, inspiration and demos at festivals, museums and family events. Owner-provided FTI example: 150 m² combining tablets, VR headsets and regular smart TVs. No invented price, attendance, venue or outcome. Existing Mercator tablet photo is captioned as Mercator, not as FTI. Tablets are part of a discovery zone, not a standalone rental offer. Activities and guidance are matched to audience ages. Page links to science communication and uses the shared form, consent and telemetry with stable Family and kids source attribution.

### Landing-page tracking coverage

All nine offer/application landing pages have the native HubSpot enquiry form: concept overview, three concepts, three applications, headset rental and hospitality. The homepage uses the same HubSpot form through its embed; its `onFormSubmitted` callback now triggers the same consent-gated `enquiry_queued` Umami event and `/enquiry-received` HubSpot virtual pageview. Native forms trigger these only after an accepted API response. Rejected requests do not count. Pageviews and conversion analytics require analytics consent and respect DNT/GPC; forms work without analytics. The About page links to the homepage contact form and has page analytics, but is not a separate enquiry landing page.

Homepage embed callback semantics follow [HubSpot's legacy form documentation](https://developers.hubspot.com/docs/cms/start-building/features/forms/legacy-forms#embed-code-callbacks): `onFormSubmitted` runs after completion. The existing homepage uses the v2 embed; no form-editor migration is made.
