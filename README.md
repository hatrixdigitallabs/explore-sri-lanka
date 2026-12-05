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

## Maintaining content

All content is typed data in `src/data/`:

- `destinations.ts`: destinations, attractions, tips, best months and coordinates. Add `photos: [{ src, alt, credit }]` to show real photos; without photos, the app draws generated scenery.
- `guides.ts`, `itineraries.ts`: editorial content.
- `rates.ts`: **exchange rates, maintained by hand.** Edit `lkrPerUnit` and update `RATES_UPDATED`.
- `src/lib/budget.ts`: indicative prices used by the budget calculator.

`npm test` checks that every itinerary and guide points to a destination that exists, that coordinates fall inside Sri Lanka, and that translation keys are valid.

## Adding a language

1. Copy `src/i18n/si.ts` to a new file, for example `src/i18n/de.ts`, and translate the strings. Any key you leave out falls back to English.
2. Register the new file in `DICTIONARIES` and `LANGUAGES` in `src/i18n/index.tsx`.
3. Add the language code to the `Lang` type in `src/data/types.ts`. Destination names (`LocalizedText`) can then carry the new language too.

> The Sinhala and Tamil UI strings are a first draft. Have a native speaker review them before launch.

## Tech stack

React 18 · TypeScript (strict) · Vite · React Router (hash) · Leaflet / react-leaflet · Vitest. The site uses plain CSS with design tokens and has no UI framework, which keeps it small. Routes and the map library are code-split.
