# Explore Sri Lanka: architecture and roadmap

## 1. Product vision

Explore Sri Lanka will grow from a static travel guide into a two-sided travel marketplace. Travellers discover, plan and book. Hotels, restaurants, guides, drivers, tour operators and experience hosts list and sell their services. An AI assistant supports both sides.

**Audiences:** international tourists · Sri Lankan local travellers · travel agencies & tour operators · hotels, resorts, guesthouses · restaurants & cafés · tour guides & transport providers · local experience providers.

**Languages:** English, Sinhala and Tamil at launch. The i18n layer accepts new languages without code changes to the pages.

## 2. Phased roadmap

| Phase | Scope | Hosting |
|---|---|---|
| **1 — Static guide (this repo)** | Discovery, details, search/filters, maps, galleries, guides, itineraries, rule-based planner, favourites, budget & currency tools, i18n | GitHub Pages |
| **2 — Content platform** | Headless CMS for editors, real photo library + CDN, live exchange rates, SEO prerender/SSR, PWA offline mode, analytics | Vercel/Netlify or Cloudflare + CMS |
| **3 — Accounts & community** | Sign-up (email, Google, Apple), synced favourites & trips, reviews & ratings, user photos, moderation | API + Postgres |
| **4 — Marketplace** | Provider onboarding & verification, listings (stays, food, activities, transport, guides), availability, booking, payments (LKR + cards), payouts, provider dashboard, admin console | Containerised services on a cloud provider |
| **5 — AI assistant** | Conversational trip planning grounded in our own data (RAG), multilingual chat, itinerary edits in natural language, provider listing copy helper, review summarisation | LLM API + vector search |

## 3. Phase 1 design (current)

```
src/
  data/         typed static content: destinations, guides, itineraries, rates, categories
  i18n/         en (source of truth) · si · ta, plus a provider with t() and lt()
  lib/          pure logic: planner, budget, currency, search, geo, storage (LocalStorage); motion.tsx (scroll reveals)
  components/   Logo, Header, Footer, HeroSlideshow, DestinationCard, ItineraryCard, Gallery, MapView (lazy) …
  pages/        one file per route, all lazy-loaded except Home
```

Design decisions:

- **Static data shaped like the future API.** `Destination`, `Guide` and `Itinerary` match the planned database tables, so moving to a CMS or REST API only replaces the data imports with fetch hooks.
- **Pure business logic in `lib/`.** The planner, budget, currency and search code has no React dependency and is unit-tested. The AI planner in Phase 5 will use the same `planTrip(input) → PlanResult` contract, so the UI stays the same.
- **HashRouter with a relative base.** Deep links work on GitHub Pages with no server rewrites. Phase 2 switches to BrowserRouter and SSR/prerendering for SEO.
- **Versioned LocalStorage namespace (`esl:v1:*`).** Favourites, saved plans and tool settings use namespaced keys, so they can be migrated into a user account at first login in Phase 3.
- **Freely licensed photos, hotlinked.** Photos come from Wikimedia Commons (CC0 / CC BY / CC BY-SA) with author and licence kept alongside each one, and load from Wikimedia's thumbnail CDN at a few fixed widths with `srcset`. Generated scenery remains the fallback. Phase 2 can move them to our own CDN.
- **Measured data, kept as typed files.** Room rates (Booking.com sample) and driving times (Google Maps) are snapshots with a `checked` date, not live API calls, so the site stays static and free to host. Phase 2 can refresh them from APIs.
- **Brand and motion.** The logo is an SVG "pearl" (Sri Lanka's teardrop outline holding a sunset over the sea) in `components/Logo.tsx`, `public/favicon.svg` and `public/logo.svg`. Design tokens (palette, Fraunces / Plus Jakarta Sans, gradients, easing) live at the top of `styles.css`. Motion is CSS-first: `lib/motion.tsx` adds scroll reveals, count-ups and the reading-progress bar with one `IntersectionObserver` per element and no animation library, and everything respects `prefers-reduced-motion`.
- **Light and dark themes.** Colours are CSS custom properties; `html[data-theme='dark']` swaps the palette. `lib/theme.ts` follows the device setting until the visitor picks a theme with the header's sun/moon button, then saves the choice as `esl:v1:theme`. A small inline script in `index.html` applies it before first paint, so there is no flash of the wrong theme. Surfaces that always sit on photos (hero search, glass tags, photo-card arrows) keep fixed colours in both themes.
- **Performance.** Routes are code-split and Leaflet loads only on screens with a map. The site has no UI framework and no runtime CSS-in-JS.

## 4. Target architecture (Phase 3+)

```
             ┌─────────── Web (Next.js, SSR/ISR) ───────────┐   ┌── Mobile (React Native / Expo) ──┐
             │  traveller app · provider dashboard · admin  │   │  shares API client + i18n         │
             └──────────────────────┬───────────────────────┘   └───────────────┬──────────────────┘
                                    │  HTTPS / JSON (OpenAPI)                   │
                     ┌──────────────▼───────────────────────────────────────────▼──┐
                     │                API gateway / BFF (Node/NestJS)              │
                     │  auth (OIDC) · rate limiting · i18n negotiation · caching   │
                     └──┬──────────┬───────────┬────────────┬────────────┬─────────┘
                        │          │           │            │            │
                  Catalogue    Booking &   Payments     Reviews &    AI service
                  (places,     availability (PayHere /  moderation  (RAG over catalogue,
                  listings)    (orders)     Stripe)                  planner tools)
                        │          │           │            │            │
                   PostgreSQL + PostGIS · Redis · Object storage/CDN · OpenSearch · pgvector
```

**Core entities:** `User`, `Provider`, `Listing` (type: stay | restaurant | activity | transport | guide), `Destination`, `Attraction`, `Media`, `Review`, `Trip`, `TripItem`, `Booking`, `Payment`, `Payout`, and `Translation` (entity, field, lang, text).

**Localisation:** each translatable field is stored in a `Translation` table, or as JSONB `{en, si, ta}`. The API returns the language the user asked for and falls back to English.

**DevOps:** GitHub Actions CI covering lint, test, build and preview deploys per PR. Infrastructure as code with Terraform. Staging and production environments. Observability with OpenTelemetry, structured logs and uptime checks. Daily database backups.

## 5. Phase 1 definition of done

- [x] All listed Phase 1 features working on mobile and desktop
- [x] Unit tests for logic and data integrity, run in CI before each deploy
- [x] Automated GitHub Pages deployment
- [ ] Native-speaker review of the Sinhala and Tamil strings
- [x] Licensed photos added to `photos` for every destination
- [ ] Exchange rates checked against a bank before launch
