import { Link } from 'react-router-dom';
import type { Destination } from '../data/types';
import { useI18n } from '../i18n';
import { categoryById } from '../data/categories';
import { DestinationMedia } from './DestinationMedia';
import { FavouriteButton } from './FavouriteButton';
import { currentMonth } from '../lib/dates';

export function DestinationCard({ d }: { d: Destination }) {
  const { t, lt } = useI18n();
  const inSeason = d.bestMonths.includes(currentMonth());
  return (
    <Link to={`/destinations/${d.id}`} className="card dest-card">
      <div className="media">
        <DestinationMedia d={d} />
        <div className="media-badges">
          {d.unesco && <span className="tag">UNESCO</span>}
        </div>
        <FavouriteButton id={d.id} />
      </div>
      <div className="body">
        <h3>{lt(d.name)}</h3>
        <p className="tagline">{d.tagline}</p>
        <div className="meta">
          {d.categories.slice(0, 2).map((c) => (
            <span key={c} className="tag">
              {categoryById(c).icon} {t(`cat.${c}`)}
            </span>
          ))}
          {inSeason && <span className="tag tag-saffron">☀ {t('dest.inSeasonNow')}</span>}
        </div>
      </div>
    </Link>
  );
}
