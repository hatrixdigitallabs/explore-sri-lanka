import type { CategoryId, Destination, Month, Province } from '../data/types';

export interface DestinationQuery {
  q?: string;
  category?: CategoryId | '';
  province?: Province | '';
  month?: Month | 0;
  unesco?: boolean;
  sort?: 'popular' | 'name' | 'north';
}

const normalise = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ’']/g, '');

function haystack(d: Destination) {
  return normalise(
    [
      ...Object.values(d.name),
      d.province,
      d.tagline,
      d.summary,
      ...d.categories,
      ...d.highlights,
      ...d.attractions.map((a) => a.name),
    ].join(' '),
  );
}

/** Pure filter + sort used by the Destinations page (and testable). */
export function searchDestinations(all: Destination[], query: DestinationQuery): Destination[] {
  const terms = normalise(query.q ?? '')
    .split(/\s+/)
    .filter(Boolean)
    // tolerate simple plurals: "beaches" → "beach"
    .map((t) => t.replace(/(es|s)$/, ''));

  const out = all.filter((d) => {
    if (query.category && !d.categories.includes(query.category)) return false;
    if (query.province && d.province !== query.province) return false;
    if (query.month && !d.bestMonths.includes(query.month)) return false;
    if (query.unesco && !d.unesco) return false;
    if (terms.length) {
      const h = haystack(d);
      return terms.every((t) => h.includes(t));
    }
    return true;
  });

  const sort = query.sort ?? 'popular';
  return out.sort((a, b) => {
    if (sort === 'name') return a.name.en.localeCompare(b.name.en);
    if (sort === 'north') return b.coords.lat - a.coords.lat;
    return b.popularity - a.popularity || a.name.en.localeCompare(b.name.en);
  });
}
