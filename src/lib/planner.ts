/**
 * Rule-based (AI-free) trip planner.
 *
 * 1. Score every destination for the traveller's interests, month and popularity.
 * 2. Decide how many stops fit the trip length and pace.
 * 3. Pick the best-scoring stops, skipping ones that are too far off the route
 *    for short trips.
 * 4. Order them as a route starting from the airport (nearest-neighbour).
 * 5. Allocate days to stops and add driving times between them (Google Maps
 *    figures where measured, a calibrated estimate otherwise).
 *
 * Deterministic and pure, so it is easy to unit-test and to replace later with
 * an AI planner behind the same interface.
 */
import { AIRPORT, DESTINATIONS } from '../data/destinations';
import { CATEGORIES } from '../data/categories';
import type { CategoryId, Destination, Month } from '../data/types';
import { legBetween, type Leg, type Place } from './geo';

export type Pace = 'relaxed' | 'balanced' | 'packed';

export interface PlannerInput {
  days: number;
  month: Month;
  interests: CategoryId[];
  pace: Pace;
  mustSee?: string[]; // destination ids
}

export interface PlannedStop {
  destination: Destination;
  nights: number;
  inSeason: boolean;
  travelFromPrev: Leg;
}

export interface PlannedDay {
  day: number;
  destination: Destination;
  kind: 'travel' | 'explore';
  note: string;
  activity?: string;
}

export interface PlanResult {
  stops: PlannedStop[];
  days: PlannedDay[];
  totalKm: number;
  totalTravelHours: number;
  returnToAirport: Leg;
  warnings: string[];
}

/** Trip length offered by the planner form. */
export const MIN_DAYS = 2;
export const MAX_DAYS = 21;

const PACES: Pace[] = ['relaxed', 'balanced', 'packed'];

/** Planner choices as URL parameters, so a trip can be shared, bookmarked and refreshed. */
export function plannerToParams(input: PlannerInput): URLSearchParams {
  const p = new URLSearchParams({ days: String(input.days), month: String(input.month), pace: input.pace });
  if (input.interests.length) p.set('likes', input.interests.join(','));
  if (input.mustSee?.length) p.set('must', input.mustSee.join(','));
  return p;
}

/** Reads planner choices from a URL. Missing or invalid values fall back to the defaults. */
export function plannerFromParams(params: URLSearchParams, defaultMonth: Month): PlannerInput {
  const list = (key: string) => [...new Set((params.get(key) ?? '').split(','))];
  const int = (key: string, min: number, max: number, fallback: number) => {
    const n = Number(params.get(key) ?? NaN);
    return Number.isInteger(n) && n >= min && n <= max ? n : fallback;
  };
  return {
    days: int('days', MIN_DAYS, MAX_DAYS, 7),
    month: int('month', 1, 12, defaultMonth) as Month,
    pace: PACES.find((x) => x === params.get('pace')) ?? 'balanced',
    interests: list('likes').filter((id): id is CategoryId => CATEGORIES.some((c) => c.id === id)),
    mustSee: list('must').filter((id) => DESTINATIONS.some((d) => d.id === id)),
  };
}

const DAYS_PER_STOP: Record<Pace, number> = { relaxed: 3, balanced: 2, packed: 1.4 };

export function scoreDestination(d: Destination, input: Pick<PlannerInput, 'interests' | 'month'>): number {
  let score = d.popularity; // 1–5
  const interests = input.interests.length ? input.interests : d.categories;
  d.categories.forEach((c, i) => {
    if (interests.includes(c)) score += i === 0 ? 6 : 3;
  });
  score += d.bestMonths.includes(input.month) ? 4 : -6;
  return score;
}

const AIRPORT_PLACE: Place = { id: AIRPORT.id, coords: { lat: AIRPORT.lat, lng: AIRPORT.lng } };

/** Nearest-neighbour ordering (by driving time) from a start point. */
export function orderRoute<T extends Place>(start: Place, items: T[]): T[] {
  const remaining = [...items];
  const ordered: T[] = [];
  let cur = start;
  while (remaining.length) {
    let best = 0;
    let bestDist = Infinity;
    remaining.forEach((r, i) => {
      const dist = legBetween(cur, r).minutes;
      if (dist < bestDist) {
        bestDist = dist;
        best = i;
      }
    });
    const [next] = remaining.splice(best, 1);
    ordered.push(next);
    cur = next;
  }
  return ordered;
}

export function planTrip(raw: PlannerInput, pool: Destination[] = DESTINATIONS): PlanResult {
  const days = Math.min(30, Math.max(2, Math.round(raw.days)));
  const input = { ...raw, days };
  const warnings: string[] = [];

  const maxStops = Math.max(1, Math.min(pool.length, Math.floor(days / DAYS_PER_STOP[input.pace])));

  const mustSee = (input.mustSee ?? [])
    .map((id) => pool.find((d) => d.id === id))
    .filter((d): d is Destination => Boolean(d));

  // Short trips shouldn't zig-zag to the far north or east (minutes from the airport).
  const maxMinutesFromAirport = days <= 5 ? 315 : days <= 8 ? 420 : Infinity;

  const ranked = pool
    .filter((d) => !mustSee.includes(d))
    .filter((d) => legBetween(AIRPORT_PLACE, d).minutes <= maxMinutesFromAirport)
    .map((d) => ({ d, s: scoreDestination(d, input) }))
    .sort((a, b) => b.s - a.s || a.d.id.localeCompare(b.d.id))
    .map((x) => x.d);

  const chosen = [...mustSee, ...ranked].slice(0, Math.max(maxStops, mustSee.length));
  if (mustSee.length > maxStops) {
    warnings.push('tooManyMustSee');
  }

  const route = orderRoute(AIRPORT_PLACE, chosen);

  // Allocate days: weight by recommendedDays, every stop gets at least 1.
  const totalWeight = route.reduce((s, d) => s + d.recommendedDays, 0);
  const alloc = route.map((d) => Math.max(1, Math.floor((d.recommendedDays / totalWeight) * days)));
  let used = alloc.reduce((a, b) => a + b, 0);
  // Distribute leftovers to the highest-scoring stops; trim if over.
  const order = route
    .map((d, i) => ({ i, s: scoreDestination(d, input) }))
    .sort((a, b) => b.s - a.s)
    .map((x) => x.i);
  let k = 0;
  while (used < days && order.length) {
    alloc[order[k % order.length]] += 1;
    used += 1;
    k += 1;
  }
  k = order.length - 1;
  while (used > days && k >= 0) {
    const idx = order[k];
    if (alloc[idx] > 1) {
      alloc[idx] -= 1;
      used -= 1;
    } else k -= 1;
  }

  let prev: Place = AIRPORT_PLACE;
  const stops: PlannedStop[] = route.map((d, i) => {
    const travelFromPrev = legBetween(prev, d);
    prev = d;
    const inSeason = d.bestMonths.includes(input.month);
    return { destination: d, nights: alloc[i], inSeason, travelFromPrev };
  });

  if (stops.some((s) => !s.inSeason)) warnings.push('offSeason');

  const dayList: PlannedDay[] = [];
  let dayNo = 1;
  stops.forEach((stop) => {
    for (let n = 0; n < stop.nights; n++) {
      const attraction = stop.destination.attractions[n % stop.destination.attractions.length];
      dayList.push({
        day: dayNo++,
        destination: stop.destination,
        kind: n === 0 ? 'travel' : 'explore',
        note: n === 0 ? `travel:${stop.travelFromPrev.km}:${stop.travelFromPrev.hours}` : 'explore',
        activity: attraction?.name,
      });
    }
  });

  const returnToAirport = legBetween(prev, AIRPORT_PLACE);
  const totalKm = stops.reduce((s, x) => s + x.travelFromPrev.km, 0) + returnToAirport.km;
  const totalMinutes = stops.reduce((s, x) => s + x.travelFromPrev.minutes, 0) + returnToAirport.minutes;
  const totalTravelHours = Math.round((totalMinutes / 60) * 2) / 2;
  if (totalTravelHours > days * 3.5) warnings.push('heavyTravel');

  return { stops, days: dayList, totalKm, totalTravelHours, returnToAirport, warnings };
}
