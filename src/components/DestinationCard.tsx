import { Link } from 'react-router-dom';
import type { Destination } from '../data/types';
import { useI18n } from '../i18n';
import { categoryById } from '../data/categories';
import { DestinationMedia } from './DestinationMedia';
import { FavouriteButton } from './FavouriteButton';
import { currentMonth } from '../lib/dates';

/**
 * `default`: photo on top, text below. `overlay`: full-bleed photo with the
 * text on a gradient (used in the home-page bento grid).
 */
export function DestinationCard({
  d,
  variant = 'default',
  sizes,
}: {
  d: Destination;
  variant?: 'default' | 'overlay';
  sizes?: string;
}) {
  const { t, lt } = useI18n();
  const inSeason = d.bestMonths.includes(currentMonth());
  const tags = (
    <>
      {d.categories.slice(0, 2).map((c) => (
        <span key={c} className="tag">
          {categoryById(c).icon} {t(`cat.${c}`)}
        </span>
      ))}
      {inSeason && <span className="tag tag-saffron">☀ {t('dest.inSeasonNow')}</span>}
    </>
  );
  return (
    <Link to={`/destinations/${d.id}`} className={`card dest-card dest-card--${variant}`}>
      <div className="media">
        <DestinationMedia d={d} sizes={sizes} />
        <div className="media-badges">{d.unesco && <span className="tag tag-glass">UNESCO</span>}</div>
        <FavouriteButton id={d.id} />
        {variant === 'overlay' && (
          <div className="overlay-body">
            <span className="overlay-province">{d.province}</span>
            <h3>{lt(d.name)}</h3>
            <p className="tagline">{d.tagline}</p>
            <div className="meta">{tags}</div>
          </div>
        )}
      </div>
      {variant === 'default' && (
        <div className="body">
          <span className="province">{d.province}</span>
          <h3>{lt(d.name)}</h3>
          <p className="tagline">{d.tagline}</p>
          <div className="meta">{tags}</div>
        </div>
      )}
      <span className="card-arrow" aria-hidden>
        ↗
      </span>
    </Link>
  );
}
