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

/** Sri Lankan roads wind a lot; straight-line distance × 1.4 is a fair road estimate. */
export const ROAD_FACTOR = 1.4;
/** Typical average road speed including towns and hills. */
export const AVG_SPEED_KMH = 38;

export function roadEstimate(a: LatLng, b: LatLng) {
  const km = haversineKm(a, b) * ROAD_FACTOR;
  return { km: Math.round(km), hours: Math.round((km / AVG_SPEED_KMH) * 2) / 2 };
}
