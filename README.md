# Explore Sri Lanka

**Discover More. Travel Better. Experience Sri Lanka.**

A travel platform for international tourists and Sri Lankan travellers. This repository holds **Phase 1**: a static, mobile-friendly web app that runs on GitHub Pages and needs no backend. The data model and module layout are designed so later phases (accounts, marketplace, bookings, AI assistant) can be added without a rewrite. See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Phase 1 features

| Feature | Where |
|---|---|
| Destination discovery (20 destinations, 6 categories) | `/#/destinations` |
| Destination details: highlights, things to do, tips, best-month strip, nearby places | `/#/destinations/:id` |
| Search & filters (text in EN/SI/TA, category, province, month, UNESCO, sort), synced to the URL | Destinations page |
| Interactive maps (Leaflet + OpenStreetMap), category filters, route lines | `/#/map`, details, itineraries, planner |
| Image galleries with a keyboard-accessible lightbox | Destination details |
| Travel guides (6) | `/#/guides` |
| Ready-made itineraries (5), printable | `/#/itineraries` |
| AI-free trip planner: rule-based scoring, season-aware, route ordering, saved plans | `/#/planner` |
| Favourites (LocalStorage, synced across tabs) | `/#/favourites` |
| Travel budget calculator in 13 currencies | `/#/tools/budget` |
| Currency converter with manually maintained rates | `/#/tools/currency` |
| English / සිංහල / தமிழ் interface, built so more languages can be added | Header language switch |
| Light and dark themes: follows the device until the visitor chooses, then remembers the choice | Header sun/moon button |
| Shareable trip links, share buttons and routes that open in Google Maps | Planner, itineraries, destination details |
| Works offline after the first visit and can be added to the home screen (photos and map tiles need a connection) | `src/sw.js`, `vite.config.ts` |

## Quick start

```bash
npm install
npm run dev        # http://localhost:5173
npm test           # unit tests: planner, budget, currency, search, data integrity
npm run build      # production build → dist/
npm run preview    # serve the production build locally
```

## Deploying to GitHub Pages

1. Push this repository to GitHub on the `main` branch.
2. In **Settings → Pages**, set **Source** to **GitHub Actions**.
3. Each push to `main` runs `.github/workflows/deploy.yml`, which tests, builds and publishes the site.

The app uses `HashRouter` and a relative `base` (`./`), so it works at `https://<user>.github.io/<repo>/` or on a custom domain without any path settings.

## Deploying to Cloudflare

Live at <https://explore-sri-lanka.hatrixdigitallabs.com> (also at <https://explore-sri-lanka.harixdigitallabs.workers.dev>). Cloudflare serves `dist/` as static assets, configured in `wrangler.jsonc`. Unlike GitHub Pages, this does not update on push. To publish a new version, log in once with `npx wrangler@4 login`, then run:

```bash
npm test
npm run build
npx wrangler@4 deploy
```

## Maintaining content

All content is typed data in `src/data/`:

- `destinations.ts`: destinations, attractions, tips, best months and coordinates.
- `photos.ts`: four photos per destination from **Wikimedia Commons**, free licences only (CC0, CC BY, CC BY-SA). Each entry keeps the author, licence and source page; credits show in the lightbox, on hero images and on the `/credits` page, which the licences require. Images load from Wikimedia's thumbnail service at 500–1920 px. A destination without photos falls back to generated scenery.
- `prices.ts`: **room rates sampled from Booking.com** (2 adults, 1 night, USD). Budget = 20th percentile, mid-range = median, upscale = median of 4–5★ listings. East-coast places are sampled for July (their season), the rest for February. Re-sample and update `checked` once or twice a year.
- `travelTimes.ts`: **driving times and distances from Google Maps** (fastest car route) for 99 routes: airport to every destination, each destination to its six nearest neighbours, and every itinerary leg. Other pairs use an estimate fitted to these routes (`src/lib/geo.ts`).
- `guides.ts`, `itineraries.ts`: editorial content. Itinerary driving times quote `travelTimes.ts`.
- `rates.ts`: **exchange rates, maintained by hand.** Edit `lkrPerUnit` and update `RATES_UPDATED`.
- `src/lib/budget.ts`: prices used by the budget calculator. Room rates are derived from `prices.ts` plus ~15% for taxes.

`npm test` checks that every itinerary and guide points to a destination that exists, that coordinates fall inside Sri Lanka, that translation keys are valid, that every photo has a credit and free licence, that every destination has stay prices, and that every itinerary leg has a measured drive time.

## Adding a language

1. Copy `src/i18n/si.ts` to a new file, for example `src/i18n/de.ts`, and translate the strings. Any key you leave out falls back to English.
2. Register the new file in `DICTIONARIES` and `LANGUAGES` in `src/i18n/index.tsx`.
3. Add the language code to the `Lang` type in `src/data/types.ts`. Destination names (`LocalizedText`) can then carry the new language too.

> The Sinhala and Tamil UI strings are a first draft. Have a native speaker review them before launch.

## Tech stack

React 18 · TypeScript (strict) · Vite · React Router (hash) · Leaflet / react-leaflet · Vitest. The site uses plain CSS with design tokens and has no UI framework or animation library, which keeps it small. Animations (hero slideshow, scroll reveals, route drawing, page transitions) are CSS-driven and switch off for visitors who prefer reduced motion. Routes and the map library are code-split.
