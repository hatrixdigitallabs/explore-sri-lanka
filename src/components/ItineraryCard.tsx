import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { destinationById } from '../data/destinations';
import type { Destination, Itinerary } from '../data/types';
import { useI18n } from '../i18n';
import { photoSrc } from '../lib/photos';

/** Cover destination for each itinerary: its most popular stop not already used as a cover. */
export function itineraryCovers(its: readonly Itinerary[]): Destination[] {
  const used = new Set<string>();
  return its.map((it) => {
    const ranked = [...new Set(it.days.map((d) => d.destinationId))]
      .map((id) => destinationById(id)!)
      .sort((a, b) => b.popularity - a.popularity || a.id.localeCompare(b.id));
    const pick = ranked.find((d) => !used.has(d.id) && d.photos?.length) ?? ranked[0];
    used.add(pick.id);
    return pick;
  });
}

/** Full-photo itinerary card with a sunset "N days" badge. */
export function ItineraryCard({
  it,
  cover,
  index = 0,
  children,
}: {
  it: Itinerary;
  cover: Destination;
  index?: number;
  children?: ReactNode;
}) {
  const { t } = useI18n();
  const photo = cover.photos?.[0];
  return (
    <Link to={`/itineraries/${it.id}`} className="itin-card" style={{ ['--i' as string]: index }}>
      {photo && <img src={photoSrc(photo, 960)} alt="" loading="lazy" referrerPolicy="no-referrer" />}
      <span className="itin-days">
        <strong>{it.days.length}</strong>
        {t('home.days')}
      </span>
      <span className="itin-body">
        <h3>{it.title.replace(/^\d+ days:\s*/, '')}</h3>
        <span>{it.summary}</span>
        {children}
      </span>
    </Link>
  );
}
