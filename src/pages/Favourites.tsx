import { Link } from 'react-router-dom';
import { DESTINATIONS } from '../data/destinations';
import { useI18n } from '../i18n';
import { useFavourites } from '../lib/storage';
import { DestinationCard } from '../components/DestinationCard';
import { LazyMap } from '../components/LazyMap';
import { useDocumentTitle } from '../lib/useDocumentTitle';

export default function Favourites() {
  const { t } = useI18n();
  useDocumentTitle(t('fav.title'));
  const { ids, clear } = useFavourites();
  const favs = DESTINATIONS.filter((d) => ids.includes(d.id));

  return (
    <div className="container" style={{ paddingBottom: 56 }}>
      <div className="page-head">
        <h1>{t('fav.title')}</h1>
        <p>{t('fav.subtitle')}</p>
      </div>
      {favs.length === 0 ? (
        <div className="card empty">
          <div className="big">🤍</div>
          <p>{t('fav.empty')}</p>
          <Link className="btn" to="/destinations">
            {t('nav.destinations')}
          </Link>
        </div>
      ) : (
        <>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 18 }}>
            <Link className="btn btn-accent" to={`/planner?must=${favs.map((d) => d.id).join(',')}`}>
              🧭 {t('fav.plan')}
            </Link>
            <button type="button" className="btn btn-ghost" onClick={clear}>
              {t('fav.clear')}
            </button>
          </div>
          <LazyMap destinations={favs} />
          <div className="grid grid-3" style={{ marginTop: 24 }}>
            {favs.map((d) => (
              <DestinationCard key={d.id} d={d} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
