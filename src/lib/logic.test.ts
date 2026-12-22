import { describe, expect, it } from 'vitest';
import { DESTINATIONS } from '../data/destinations';
import { ITINERARIES } from '../data/itineraries';
import { GUIDES } from '../data/guides';
import { en } from '../i18n/en';
import { si } from '../i18n/si';
import { ta } from '../i18n/ta';
import { interpolate } from '../i18n';
import { calculateBudget } from './budget';
import { convert } from './currency';
import { googleMapsRoute, haversineKm, legBetween, roadEstimate } from './geo';
import { ROAD_TIMES, roadKey } from '../data/travelTimes';
import { planTrip, plannerFromParams, plannerToParams } from './planner';
import { searchDestinations } from './search';

describe('data integrity', () => {
  it('has unique destination ids and valid coordinates inside Sri Lanka', () => {
    const ids = DESTINATIONS.map((d) => d.id);
    expect(new Set(ids).size).toBe(ids.length);
    DESTINATIONS.forEach((d) => {
      expect(d.coords.lat).toBeGreaterThan(5.8);
      expect(d.coords.lat).toBeLessThan(9.9);
      expect(d.coords.lng).toBeGreaterThan(79.5);
      expect(d.coords.lng).toBeLessThan(82);
      expect(d.bestMonths.length).toBeGreaterThan(0);
      expect(d.attractions.length).toBeGreaterThan(0);
    });
  });

  it('itineraries only reference existing destinations', () => {
    ITINERARIES.forEach((it) =>
      it.days.forEach((day) => expect(DESTINATIONS.some((d) => d.id === day.destinationId), day.destinationId).toBe(true)),
    );
    GUIDES.forEach((g) =>
      (g.relatedDestinations ?? []).forEach((id) => expect(DESTINATIONS.some((d) => d.id === id), id).toBe(true)),
    );
  });

  it('translations only use keys that exist in English', () => {
    [si, ta].forEach((dict) => Object.keys(dict).forEach((k) => expect(k in en, k).toBe(true)));
  });
});

describe('i18n', () => {
  it('interpolates variables', () => {
    expect(interpolate('{count} nights', { count: 3 })).toBe('3 nights');
    expect(interpolate('Hi {name}', {})).toBe('Hi {name}');
  });
});

describe('currency', () => {
  it('converts via LKR and round-trips', () => {
    expect(convert(1, 'USD', 'LKR')).toBe(300);
    expect(convert(300, 'LKR', 'USD')).toBe(1);
    expect(convert(convert(123, 'EUR', 'JPY'), 'JPY', 'EUR')).toBeCloseTo(123, 8);
  });
  it('handles bad input', () => {
    expect(convert(NaN, 'USD', 'LKR')).toBe(0);
  });
});

describe('budget', () => {
  it('computes a mid-range trip for two', () => {
    const r = calculateBudget({
      travellers: 2,
      days: 10,
      tier: 'mid',
      transport: 'driver',
      activitiesPerDay: 1,
      includeFlights: false,
      flightPerPersonUsd: 0,
      contingencyPct: 0,
    });
    // stay 52*1 room*9 nights + food 28*2*10 + driver 65*10 + activities 30*1*2*10
    expect(r.totalUsd).toBe(468 + 560 + 650 + 600);
    expect(r.perPersonUsd).toBe(r.totalUsd / 2);
  });
  it('applies contingency to ground costs only', () => {
    const base = { travellers: 1, days: 2, tier: 'budget' as const, transport: 'public' as const, activitiesPerDay: 0, flightPerPersonUsd: 1000 };
    const r = calculateBudget({ ...base, includeFlights: true, contingencyPct: 10 });
    const ground = 28 + 12 * 2 + 5 * 2;
    expect(r.lines.find((l) => l.key === 'contingency')!.usd).toBeCloseTo(ground * 0.1);
    expect(r.totalUsd).toBeCloseTo(ground * 1.1 + 1000);
  });
});

describe('photos and prices', () => {
  it('every destination has credited, freely licensed photos', () => {
    DESTINATIONS.forEach((d) => {
      expect(d.photos?.length, d.id).toBeGreaterThan(0);
      d.photos!.forEach((p) => {
        expect(p.src, d.id).toMatch(/^https:\/\/(upload|thumb)\.wikimedia\.org\//);
        expect(p.credit, d.id).toBeTruthy();
        expect(p.license, d.id).toMatch(/^(CC0|CC BY|Public domain)/i);
        expect(p.sourceUrl, d.id).toMatch(/^https:\/\/commons\.wikimedia\.org\//);
      });
    });
  });

  it('every destination has ordered stay prices', () => {
    DESTINATIONS.forEach((d) => {
      const s = d.stay!;
      expect(s, d.id).toBeTruthy();
      expect(s.budget, d.id).toBeGreaterThan(0);
      expect(s.budget, d.id).toBeLessThanOrEqual(s.mid);
      expect(s.mid, d.id).toBeLessThanOrEqual(s.upscale);
    });
  });
});

describe('geo', () => {
  it('Colombo → Kandy is roughly 95 km as the crow flies', () => {
    const km = haversineKm({ lat: 6.9271, lng: 79.8612 }, { lat: 7.2936, lng: 80.6413 });
    expect(km).toBeGreaterThan(85);
    expect(km).toBeLessThan(105);
  });

  it('uses Google Maps figures in either direction', () => {
    const sig = DESTINATIONS.find((d) => d.id === 'sigiriya')!;
    const air = { id: 'airport', coords: { lat: 7.1808, lng: 79.8841 } };
    expect(legBetween(air, sig)).toMatchObject({ km: 146, minutes: 205, hours: 3.5, source: 'google' });
    expect(legBetween(sig, air)).toMatchObject({ km: 146, source: 'google' });
  });

  it('only stores routes between known places', () => {
    const ids = new Set(['airport', ...DESTINATIONS.map((d) => d.id)]);
    Object.entries(ROAD_TIMES).forEach(([key, [min, km]]) => {
      const [a, b] = key.split('~');
      expect(ids.has(a) && ids.has(b), key).toBe(true);
      expect(roadKey(a, b), key).toBe(key);
      expect(min, key).toBeGreaterThan(0);
      expect(km / (min / 60), key).toBeLessThan(90); // plausible average speed
    });
  });

  it('has a measured leg for every itinerary day that moves', () => {
    ITINERARIES.forEach((it) => {
      it.days.forEach((day, i) => {
        const prev = i === 0 ? 'airport' : it.days[i - 1].destinationId;
        if (prev === day.destinationId) return;
        // Polonnaruwa → Kandy runs via Dambulla; both halves are measured.
        if (`${prev}>${day.destinationId}` === 'polonnaruwa>kandy') return;
        expect(ROAD_TIMES[roadKey(prev, day.destinationId)], `${it.id}: ${prev} → ${day.destinationId}`).toBeTruthy();
      });
    });
  });

  it('falls back to a calibrated estimate', () => {
    const leg = roadEstimate({ lat: 6.9271, lng: 79.8612 }, { lat: 7.2936, lng: 80.6413 });
    expect(leg.source).toBe('estimate');
    expect(leg.km).toBeGreaterThan(120);
    expect(leg.km).toBeLessThan(160);
  });
});

describe('search', () => {
  it('finds by name in any language and tolerates plurals', () => {
    expect(searchDestinations(DESTINATIONS, { q: 'sigiriya' })[0].id).toBe('sigiriya');
    expect(searchDestinations(DESTINATIONS, { q: 'මහනුවර' })[0].id).toBe('kandy');
    expect(searchDestinations(DESTINATIONS, { q: 'whales' }).map((d) => d.id)).toContain('mirissa');
  });
  it('filters by category and month', () => {
    const res = searchDestinations(DESTINATIONS, { category: 'beach', month: 7 });
    expect(res.length).toBeGreaterThan(0);
    res.forEach((d) => {
      expect(d.categories).toContain('beach');
      expect(d.bestMonths).toContain(7);
    });
    expect(res.map((d) => d.id)).not.toContain('mirissa');
  });
});

describe('planner', () => {
  it('fills exactly the requested number of days', () => {
    for (const days of [2, 5, 7, 10, 14, 21]) {
      for (const pace of ['relaxed', 'balanced', 'packed'] as const) {
        const plan = planTrip({ days, month: 2, interests: [], pace });
        expect(plan.days.length, `${days}/${pace}`).toBe(days);
        expect(plan.stops.reduce((s, x) => s + x.nights, 0)).toBe(days);
        expect(plan.stops.every((s) => s.nights >= 1)).toBe(true);
      }
    }
  });

  it('respects interests and season', () => {
    const plan = planTrip({ days: 7, month: 7, interests: ['beach'], pace: 'balanced' });
    const ids = plan.stops.map((s) => s.destination.id);
    expect(ids.some((id) => ['trincomalee', 'pasikudah', 'arugam-bay'].includes(id))).toBe(true);
    expect(ids).not.toContain('mirissa'); // off-season in July
  });

  it('always includes must-see places', () => {
    const plan = planTrip({ days: 6, month: 1, interests: ['beach'], pace: 'balanced', mustSee: ['jaffna'] });
    expect(plan.stops.map((s) => s.destination.id)).toContain('jaffna');
  });

  it('is deterministic', () => {
    const a = planTrip({ days: 9, month: 3, interests: ['wildlife', 'hills'], pace: 'packed' });
    const b = planTrip({ days: 9, month: 3, interests: ['wildlife', 'hills'], pace: 'packed' });
    expect(a.stops.map((s) => s.destination.id)).toEqual(b.stops.map((s) => s.destination.id));
  });
});

describe('sharing', () => {
  it('restores a trip from its link', () => {
    const input = { days: 9, month: 7 as const, interests: ['beach' as const, 'wildlife' as const], pace: 'packed' as const, mustSee: ['jaffna'] };
    expect(plannerFromParams(new URLSearchParams(plannerToParams(input).toString()), 1)).toEqual(input);
  });

  it('ignores invalid values in a link', () => {
    const bad = new URLSearchParams('days=999&month=0&pace=warp&likes=beach,beach,nope&must=atlantis,sigiriya');
    expect(plannerFromParams(bad, 3)).toEqual({ days: 7, month: 3, interests: ['beach'], pace: 'balanced', mustSee: ['sigiriya'] });
    expect(plannerFromParams(new URLSearchParams(), 3).days).toBe(7);
  });

  it('builds Google Maps routes within the waypoint limit', () => {
    const p = (n: number) => Array.from({ length: n }, (_, i) => ({ lat: 6 + i / 10, lng: 80 }));
    const url = new URL(googleMapsRoute(p(4))!);
    expect(url.searchParams.get('origin')).toBe('6,80');
    expect(url.searchParams.get('destination')).toBe('6.3,80');
    expect(url.searchParams.get('waypoints')).toBe('6.1,80|6.2,80');
    expect(googleMapsRoute(p(1))).toBeNull();
    expect(googleMapsRoute(p(11))).not.toBeNull();
    expect(googleMapsRoute(p(12))).toBeNull();
  });
});
