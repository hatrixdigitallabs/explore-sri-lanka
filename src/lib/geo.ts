import { ROAD_TIMES, roadKey } from '../data/travelTimes';

export interface LatLng {
  lat: number;
  lng: number;
}

const R_KM = 6371;
const toRad = (d: number) => (d * Math.PI) / 180;

/** Great-circle distance in km. */
export function haversineKm(a: LatLng, b: LatLng): number {
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R_KM * Math.asin(Math.sqrt(h));
}

/**
 * Fallback constants, fitted (least squares) to the 99 Google Maps routes in
 * data/travelTimes.ts: road km ≈ straight-line km × 1.47, and driving time
 * ≈ 1.91 minutes per straight-line km (about 46 km/h along the road).
 */
export const ROAD_FACTOR = 1.47;
export const MINUTES_PER_CROW_KM = 1.91;

export interface Leg {
  km: number;
  /** Rounded to the nearest half hour, minimum 0.5. */
  hours: number;
  minutes: number;
  source: 'google' | 'estimate';
}

const toHours = (minutes: number) => Math.max(0.5, Math.round((minutes / 60) * 2) / 2);

/** Straight-line based estimate, used only when no measured route exists. */
export function roadEstimate(a: LatLng, b: LatLng): Leg {
  const crow = haversineKm(a, b);
  const minutes = Math.round(crow * MINUTES_PER_CROW_KM);
  return { km: Math.round(crow * ROAD_FACTOR), hours: toHours(minutes), minutes, source: 'estimate' };
}

export interface Place {
  id: string;
  coords: LatLng;
}

/** Driving leg between two places: Google Maps figures when we have them, else the estimate. */
export function legBetween(a: Place, b: Place): Leg {
  if (a.id === b.id) return { km: 0, hours: 0, minutes: 0, source: 'google' };
  const known = ROAD_TIMES[roadKey(a.id, b.id)];
  if (known) {
    const [minutes, km] = known;
    return { km, hours: toHours(minutes), minutes, source: 'google' };
  }
  return roadEstimate(a.coords, b.coords);
}

/** Google Maps accepts at most 9 stops between the start and the end of a route. */
const MAX_WAYPOINTS = 9;

/** Link to driving directions through the given points, or null if the route is too short or long for one link. */
export function googleMapsRoute(points: LatLng[]): string | null {
  if (points.length < 2 || points.length - 2 > MAX_WAYPOINTS) return null;
  const [origin, ...rest] = points.map((p) => `${p.lat},${p.lng}`);
  const destination = rest.pop()!;
  const params = new URLSearchParams({ api: '1', origin, destination, travelmode: 'driving' });
  if (rest.length) params.set('waypoints', rest.join('|'));
  return `https://www.google.com/maps/dir/?${params}`;
}
