import { Link, useParams } from 'react-router-dom';
import { DESTINATIONS, destinationById } from '../data/destinations';
import { categoryById } from '../data/categories';
import { useI18n } from '../i18n';
import { DestinationMedia } from '../components/DestinationMedia';
import { Gallery } from '../components/Gallery';
import { FavouriteButton } from '../components/FavouriteButton';
import { LazyMap } from '../components/LazyMap';
import { DestinationCard } from '../components/DestinationCard';
import { legBetween } from '../lib/geo';
import { MONTHS, currentMonth } from '../lib/dates';
import { useDocumentTitle } from '../lib/useDocumentTitle';
import NotFound from './NotFound';
import { PhotoCredit } from '../components/PhotoCredit';
import { StayCard } from '../components/StayCard';
import { ShareButton } from '../components/ShareButton';

const ATTR_ICONS = { sight: '🏛️', activity: '🥾', food: '🍛', viewpoint: '🌄', experience: '✨' } as const;

export default function DestinationDetail() {
  const { id = '' } = useParams();
  const { t, lt, lang } = useI18n();
  const d = destinationById(id);
  useDocumentTitle(d ? lt(d.name) : undefined);
  if (!d) return <NotFound message={t('dest.notFound')} />;

  const month = currentMonth();
  const inSeason = d.bestMonths.includes(month);
  const otherNames = (['en', 'si', 'ta'] as const)
    .filter((l) => l !== lang && d.name[l])
    .map((l) => d.name[l])
    .join(' · ');

  const nearby = DESTINATIONS.filter((x) => x.id !== d.id)
    .map((x) => ({ x, leg: legBetween(d, x) }))
    .sort((a, b) => a.leg.minutes - b.leg.minutes)
    .map(({ x, leg }) => ({ x, km: leg.km, hours: leg.hours }))
    .slice(0, 3);

  return (
    <>
      <section className="detail-hero">
        <DestinationMedia d={d} index={0} label={d.photos?.[0]?.alt ?? lt(d.name)} sizes="100vw" eager />
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/destinations">← {t('dest.back')}</Link>
          </nav>
          <div className="chips" style={{ marginBottom: 10 }}>
            {d.categories.map((c) => (
              <span key={c} className="tag">
                {categoryById(c).icon} {t(`cat.${c}`)}
              </span>
            ))}
            {d.unesco && <span className="tag tag-saffron">🏅 {t('dest.unesco')}</span>}
          </div>
          <h1>{lt(d.name)}</h1>
          <div className="alt-names">
            {d.tagline}
            {otherNames && <> · {otherNames}</>}
          </div>
        </div>
        {d.photos?.[0] && <PhotoCredit photo={d.photos[0]} className="photo-credit hero-credit" />}
      </section>

      <div className="container detail-layout">
        <article className="prose">
          <p className="lead-text">{d.summary}</p>
          {d.description.map((p, i) => (
            <p key={i}>{p}</p>
          ))}

          <h2>{t('dest.highlights')}</h2>
          <ul className="highlight-list">
            {d.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>

          <h2>{t('dest.gallery')}</h2>
          <Gallery d={d} />

          <h2>{t('dest.thingsToDo')}</h2>
          <div className="attractions">
            {d.attractions.map((a) => (
              <div className="attraction" key={a.name}>
                <span className="tag">
                  {ATTR_ICONS[a.type]} {t(`attr.${a.type}`)}
                </span>
                <h3>{a.name}</h3>
                <p>{a.description}</p>
              </div>
            ))}
          </div>

          <h2>{t('dest.tips')}</h2>
          <ul className="tips">
            {d.tips.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </article>

        <aside>
          <div className="sticky">
            <div className="card card-pad">
              <dl className="facts" style={{ margin: 0 }}>
                <div>
                  <dt>{t('dest.bestTime')}</dt>
                  <dd>
                    <span className={`tag ${inSeason ? '' : 'tag-red'}`}>
                      {inSeason ? `☀ ${t('dest.inSeasonNow')}` : `🌧 ${t('dest.offSeasonNow')}`}
                    </span>
                    <div className="month-strip" aria-label={t('dest.bestTime')}>
                      {MONTHS.map((m) => (
                        <span
                          key={m}
                          className={`${d.bestMonths.includes(m) ? 'good' : ''} ${m === month ? 'now' : ''}`}
                          title={t(`month.${m}`)}
                        >
                          {t(`month.${m}`).slice(0, 1)}
                        </span>
                      ))}
                    </div>
                  </dd>
                </div>
                <div>
                  <dt>{t('dest.recommended')}</dt>
                  <dd>{d.recommendedDays === 1 ? t('dest.night') : t('dest.nights', { count: d.recommendedDays })}</dd>
                </div>
                <div>
                  <dt>{t('dest.province')}</dt>
                  <dd>{d.province}</dd>
                </div>
              </dl>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 18 }}>
                <FavouriteButton id={d.id} inline />
                <Link className="btn" to={`/planner?must=${d.id}`}>
                  🧭 {t('dest.addToPlan')}
                </Link>
                <ShareButton title={lt(d.name)} className="btn btn-ghost" />
              </div>
            </div>

            {d.stay && <StayCard d={d} />}

            <div>
              <h3>{t('dest.location')}</h3>
              <LazyMap destinations={[d]} />
              <p className="small" style={{ marginTop: 8 }}>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${d.coords.lat},${d.coords.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t('dest.directions')} ↗
                </a>
              </p>
            </div>
          </div>
        </aside>
      </div>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <h2>{t('dest.nearby')}</h2>
          <div className="grid grid-3">
            {nearby.map(({ x, km, hours }) => (
              <div key={x.id}>
                <DestinationCard d={x} />
                <p className="muted small" style={{ marginTop: 6 }}>
                  {t('dest.kmAway', { km, hours })}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
