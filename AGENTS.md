# Website conventions

- All public URL slugs must be English, regardless of the page’s display language. Use English section IDs and virtual analytics paths too.
- When changing a published URL, update navigation, canonical/social URLs and documentation, and preserve a redirect from the old address. Preserve campaign parameters and supported section links.
- Marketing pages use the shared header in `css/site-header.css` and the homepage’s Fraunces, Public Sans and IBM Plex Mono fonts.
- Shared navigation source is `_includes/site-header.html`; edit it and run `python3 scripts/sync-site-header.py`. Check with `python3 scripts/sync-site-header.py --check`. Navigation labels/behaviour live in `js/site-navigation.js` and follow the existing page language.
