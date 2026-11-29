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
