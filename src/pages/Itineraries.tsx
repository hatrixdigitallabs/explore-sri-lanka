import { Link, useParams } from 'react-router-dom';
import { ITINERARIES, itineraryById } from '../data/itineraries';
import { destinationById } from '../data/destinations';
import type { Destination } from '../data/types';
import { useI18n } from '../i18n';
import { LazyMap } from '../components/LazyMap';
import { useDocumentTitle } from '../lib/useDocumentTitle';
import NotFound from './NotFound';

/** Unique destinations in visiting order. */
function routeOf(days: { destinationId: string }[]): Destination[] {
  const seen = new Set<string>();
  const out: Destination[] = [];
  days.forEach((d) => {
    const dest = destinationById(d.destinationId);
    if (dest && !seen.has(dest.id)) {
      seen.add(dest.id);
      out.push(dest);
    }
  });
  return out;
}

export function ItinerariesList() {
  const { t, lt } = useI18n();
  useDocumentTitle(t('itin.title'));
  return (
    <div className="container" style={{ paddingBottom: 56 }}>
      <div className="page-head">
        <h1>{t('itin.title')}</h1>
        <p>{t('itin.subtitle')}</p>
      </div>
      <div className="grid grid-3">
        {ITINERARIES.map((it) => (
          <Link key={it.id} to={`/itineraries/${it.id}`} className="card guide-card">
            <div className="chips">
              <span className="tag tag-saffron">{t('itin.days', { count: it.days.length })}</span>
              <span className="tag">{t(`itin.difficulty.${it.difficulty}`)}</span>
            </div>
            <h3>{it.title}</h3>
            <p>{it.summary}</p>
            <p className="muted small">
              {routeOf(it.days)
                .map((d) => lt(d.name))
                .join(' → ')}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}

export function ItineraryDetail() {
  const { id = '' } = useParams();
  const { t, lt } = useI18n();
  const it = itineraryById(id);
  useDocumentTitle(it?.title);
  if (!it) return <NotFound message={t('itin.notFound')} />;
  const route = routeOf(it.days);

  return (
    <div className="container">
      <div className="page-head">
        <p className="small no-print">
          <Link to="/itineraries">← {t('itin.title')}</Link>
        </p>
        <h1>{it.title}</h1>
        <p>{it.summary}</p>
        <div className="chips">
          <span className="tag tag-saffron">{t('itin.days', { count: it.days.length })}</span>
          <span className="tag">
            {t('itin.difficulty')}: {t(`itin.difficulty.${it.difficulty}`)}
          </span>
          <span className="tag">
            {t('itin.bestFor')}: {it.bestMonths.map((m) => t(`month.${m}`).slice(0, 3)).join(', ')}
          </span>
          <button type="button" className="btn btn-ghost btn-sm no-print" onClick={() => window.print()}>
            🖨 {t('itin.print')}
          </button>
        </div>
      </div>

      <div className="detail-layout" style={{ paddingTop: 12 }}>
        <ol className="timeline">
          {it.days.map((day, i) => {
            const d = destinationById(day.destinationId);
            return (
              <li key={i}>
                <span className={`dot ${day.travel ? 'travel' : ''}`}>{i + 1}</span>
                <div className="day-card">
                  <span className="muted small">{t('itin.day', { n: i + 1 })}</span>
                  <h3>{day.title}</h3>
                  <p>{day.description}</p>
                  {d && (
                    <p className="small" style={{ marginTop: 6 }}>
                      📍 <Link to={`/destinations/${d.id}`}>{lt(d.name)}</Link>
                    </p>
                  )}
                  {day.travel && <div className="travel-note">🚗 {day.travel}</div>}
                </div>
              </li>
            );
          })}
        </ol>
        <aside>
          <div className="sticky">
            <h3>{t('itin.route')}</h3>
            <LazyMap destinations={route} route className="map-tall" />
          </div>
        </aside>
      </div>
    </div>
  );
}
