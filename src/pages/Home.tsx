import { Fragment, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AIRPORT, DESTINATIONS, destinationById } from '../data/destinations';
import { CATEGORIES } from '../data/categories';
import { GUIDES, GUIDE_ICONS } from '../data/guides';
import { ITINERARIES } from '../data/itineraries';
import { PHOTOS } from '../data/photos';
import type { CategoryId, Photo } from '../data/types';
import { LANGUAGES, useI18n } from '../i18n';
import { DestinationCard } from '../components/DestinationCard';
import { ItineraryCard, itineraryCovers } from '../components/ItineraryCard';
import { HeroSlideshow, type Slide } from '../components/HeroSlideshow';
import { currentMonth } from '../lib/dates';
import { CountUp, Reveal, useInView } from '../lib/motion';
import { photoSrc } from '../lib/photos';
import { useDocumentTitle } from '../lib/useDocumentTitle';

const pick = (id: string, n = 0): Slide => ({ d: destinationById(id)!, photo: PHOTOS[id][n] });
const SLIDES: Slide[] = [pick('sigiriya'), pick('ella', 1), pick('mirissa'), pick('nuwara-eliya'), pick('galle'), pick('yala')];

/** One evocative photo per interest. */
const CATEGORY_PHOTO: Record<CategoryId, Photo> = {
  beach: PHOTOS.mirissa[1],
  heritage: PHOTOS.polonnaruwa[0],
  hills: PHOTOS.ella[0],
  wildlife: PHOTOS.udawalawe[1],
  nature: PHOTOS['horton-plains'][0],
  city: PHOTOS.colombo[0],
};

const TOTAL_PHOTOS = Object.values(PHOTOS).reduce((s, p) => s + p.length, 0);

const HOME_ITINERARIES = ITINERARIES.slice(0, 3);
const HOME_COVERS = itineraryCovers(HOME_ITINERARIES);

export default function Home() {
  const { t, lt } = useI18n();
  useDocumentTitle();
  const navigate = useNavigate();
  const [q, setQ] = useState('');
  const month = currentMonth();

  const popular = [...DESTINATIONS].sort((a, b) => b.popularity - a.popularity || a.id.localeCompare(b.id)).slice(0, 5);
  const inSeason = DESTINATIONS.filter((d) => d.bestMonths.includes(month)).sort((a, b) => b.popularity - a.popularity);

  const onSearch = (e: FormEvent) => {
    e.preventDefault();
    navigate(`/destinations${q.trim() ? `?q=${encodeURIComponent(q.trim())}` : ''}`);
  };

  const words = t('home.heroTitle').split(' ');

  return (
    <>
      {/* ===== Hero ===== */}
      <section className="hero">
        <HeroSlideshow slides={SLIDES} />
        <div className="container hero-inner">
          <div className="hero-content">
            <div className="hero-eyebrow">
              <span className="pulse-dot" aria-hidden />
              {t('brand.tagline')}
            </div>
            <h1 className="hero-title">
              {words.map((w, i) => (
                <Fragment key={i}>
                  {i > 0 && ' '}
                  <span className="word" style={{ ['--i' as string]: i }}>
                    <span>{w}</span>
                  </span>
                </Fragment>
              ))}
            </h1>
            <p className="lead">{t('home.heroText')}</p>
            <form className="hero-search glass" onSubmit={onSearch} role="search">
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden className="search-icon">
                <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" />
                <path d="m20 20-4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <label htmlFor="hero-q" className="sr-only">
                {t('home.search')}
              </label>
              <input id="hero-q" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('home.searchPlaceholder')} />
              <button className="btn btn-sunset" type="submit">
                {t('home.search')}
              </button>
            </form>
            <div className="hero-quick">
              {CATEGORIES.map((c) => (
                <Link key={c.id} to={`/destinations?cat=${c.id}`} className="quick-chip">
                  <span aria-hidden>{c.icon}</span> {t(`cat.${c.id}`)}
                </Link>
              ))}
            </div>
          </div>
        </div>
        <a
          href="#discover"
          className="scroll-cue"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById('discover')?.scrollIntoView({ behavior: 'smooth' });
          }} aria-label={t('home.scroll')}>
          <span />
        </a>
      </section>

      {/* ===== Stats ===== */}
      <section className="stats-band" id="discover">
        <div className="container stats-grid">
          {[
            [DESTINATIONS.length, t('home.stat.destinations')],
            [DESTINATIONS.filter((d) => d.unesco).length, t('home.stat.unesco')],
            [TOTAL_PHOTOS, t('home.stat.photos')],
            [LANGUAGES.length, t('home.stat.languages')],
          ].map(([n, label]) => (
            <Reveal key={label as string} className="stat" variant="zoom">
              <strong>
                <CountUp value={n as number} />
              </strong>
              <span>{label}</span>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ===== Marquee ===== */}
      <div className="marquee" aria-hidden>
        <div className="marquee-track">
          {[0, 1].map((k) => (
            <div key={k} className="marquee-group">
              {DESTINATIONS.map((d) => (
                <span key={d.id}>
                  {lt(d.name)} <i>✦</i>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ===== Interests ===== */}
      <section className="section">
        <div className="container">
          <Reveal className="section-head">
            <div>
              <span className="kicker">01 · {t('home.kicker.interests')}</span>
              <h2>{t('home.exploreByCategory')}</h2>
              <p>{t('home.interestsText')}</p>
            </div>
          </Reveal>
          <Reveal className="mood-grid" stagger>
            {CATEGORIES.map((c, i) => (
              <Link key={c.id} to={`/destinations?cat=${c.id}`} className="mood-tile" style={{ ['--i' as string]: i }}>
                <img src={photoSrc(CATEGORY_PHOTO[c.id], 960)} alt="" loading="lazy" referrerPolicy="no-referrer" />
                <span className="mood-body">
                  <span className="mood-icon" aria-hidden>
                    {c.icon}
                  </span>
                  <strong>{t(`cat.${c.id}`)}</strong>
                  <small>
                    {DESTINATIONS.filter((d) => d.categories.includes(c.id)).length} {t('home.stat.destinations')}
                  </small>
                </span>
                <span className="mood-arrow" aria-hidden>
                  ↗
                </span>
              </Link>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ===== Popular ===== */}
      <section className="section section-tint">
        <div className="container">
          <Reveal className="section-head">
            <div>
              <span className="kicker">02 · {t('home.kicker.popular')}</span>
              <h2>{t('home.popular')}</h2>
              <p>{t('home.popularText')}</p>
            </div>
            <Link to="/destinations" className="link-arrow">
              {t('home.seeAll')} <span aria-hidden>→</span>
            </Link>
          </Reveal>
          <Reveal className="bento" stagger>
            {popular.map((d, i) => (
              <div key={d.id} className={`bento-item${i === 0 ? ' bento-hero' : ''}`} style={{ ['--i' as string]: i }}>
                <DestinationCard d={d} variant="overlay" sizes={i === 0 ? '(max-width: 760px) 100vw, 60vw' : '(max-width: 760px) 100vw, 30vw'} />
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ===== Planner CTA ===== */}
      <section className="section">
        <div className="container">
          <PlannerCta />
        </div>
      </section>

      {/* ===== In season ===== */}
      {inSeason.length > 0 && (
        <section className="section" style={{ paddingTop: 0 }}>
          <div className="container">
            <Reveal className="section-head">
              <div>
                <span className="kicker">03 · {t(`month.${month}`)}</span>
                <h2>{t('home.inSeason')}</h2>
                <p>{t('home.inSeasonText', { month: t(`month.${month}`) })}</p>
              </div>
              <Link to={`/destinations?month=${month}`} className="link-arrow">
                {t('home.seeAll')} <span aria-hidden>→</span>
              </Link>
            </Reveal>
            <Scroller>
              {inSeason.map((d) => (
                <div key={d.id} className="scroller-item">
                  <DestinationCard d={d} />
                </div>
              ))}
            </Scroller>
          </div>
        </section>
      )}

      {/* ===== Itineraries ===== */}
      <section className="section section-dark">
        <div className="container">
          <Reveal className="section-head">
            <div>
              <span className="kicker">04 · {t('home.kicker.routes')}</span>
              <h2>{t('home.itinerariesTitle')}</h2>
              <p>{t('itin.subtitle')}</p>
            </div>
            <Link to="/itineraries" className="link-arrow">
              {t('home.seeAll')} <span aria-hidden>→</span>
            </Link>
          </Reveal>
          <Reveal className="grid grid-3 grid-trio" stagger>
            {HOME_ITINERARIES.map((it, i) => (
              <ItineraryCard key={it.id} it={it} cover={HOME_COVERS[i]} index={i} />
            ))}
          </Reveal>
        </div>
      </section>

      {/* ===== Tools ===== */}
      <section className="section">
        <div className="container">
          <Reveal className="section-head">
            <div>
              <span className="kicker">05 · {t('home.kicker.tools')}</span>
              <h2>{t('home.toolsTitle')}</h2>
            </div>
          </Reveal>
          <Reveal className="grid grid-3 grid-trio" stagger>
            {[
              ['/planner', '🧭', t('nav.planner'), t('planner.subtitle'), 'teal'],
              ['/tools/budget', '💰', t('nav.budget'), t('budget.subtitle'), 'sun'],
              ['/tools/currency', '💱', t('nav.currency'), t('currency.subtitle'), 'rose'],
            ].map(([to, icon, title, text, tone], i) => (
              <Link key={to} to={to} className={`tool-card tone-${tone}`} style={{ ['--i' as string]: i }}>
                <span className="icon" aria-hidden>
                  {icon}
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
                <span className="tool-go" aria-hidden>
                  →
                </span>
              </Link>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ===== Guides ===== */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal className="section-head">
            <div>
              <span className="kicker">06 · {t('home.kicker.guides')}</span>
              <h2>{t('home.guidesTitle')}</h2>
              <p>{t('guides.subtitle')}</p>
            </div>
            <Link to="/guides" className="link-arrow">
              {t('home.seeAll')} <span aria-hidden>→</span>
            </Link>
          </Reveal>
          <Reveal className="grid grid-3 grid-trio" stagger>
            {GUIDES.slice(0, 3).map((g, i) => (
              <Link key={g.id} to={`/guides/${g.id}`} className="card guide-card" style={{ ['--i' as string]: i }}>
                <span className="gicon" aria-hidden>
                  {GUIDE_ICONS[g.category]}
                </span>
                <h3>{g.title}</h3>
                <p>{g.summary}</p>
                <span className="muted small">⏱ {t('guides.read', { min: g.readMinutes })}</span>
              </Link>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  );
}

/** Horizontal snap-scrolling row with arrow buttons. */
function Scroller({ children }: { children: ReactNode }) {
  const { t } = useI18n();
  const ref = useRef<HTMLDivElement>(null);
  const by = (dir: number) => ref.current?.scrollBy({ left: dir * ref.current.clientWidth * 0.8, behavior: 'smooth' });
  return (
    <div className="scroller-wrap">
      <div className="scroller" ref={ref}>
        {children}
      </div>
      <div className="scroller-nav">
        <button type="button" className="round-btn" onClick={() => by(-1)} aria-label={t('common.previous')}>
          ←
        </button>
        <button type="button" className="round-btn" onClick={() => by(1)} aria-label={t('common.next')}>
          →
        </button>
      </div>
    </div>
  );
}

/* Rough outline of the island, as (lat, lng) points, for the decorative route map. */
const COAST: [number, number][] = [
  [9.83, 80.05], [9.78, 80.32], [9.45, 80.62], [9.1, 80.9], [8.6, 81.24], [8.25, 81.42], [7.92, 81.62],
  [7.5, 81.82], [6.88, 81.86], [6.45, 81.66], [6.18, 81.3], [6.05, 80.95], [5.92, 80.6], [6.0, 80.25],
  [6.25, 80.05], [6.6, 79.94], [6.95, 79.84], [7.4, 79.8], [7.95, 79.75], [8.3, 79.85], [8.7, 79.92],
  [8.98, 79.92], [9.25, 80.08], [9.52, 80.02], [9.83, 80.05],
];
const W = 300;
const H = 440;
const px = (lat: number, lng: number) => [((lng - 79.55) / (82.05 - 79.55)) * W, ((9.95 - lat) / (9.95 - 5.8)) * H] as const;
const pathOf = (pts: (readonly [number, number])[]) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');

/** Planner call-to-action with an animated route drawing itself across the island. */
function PlannerCta() {
  const { t, lt } = useI18n();
  const [ref, inView] = useInView<HTMLDivElement>();
  const route = ITINERARIES[0].days
    .map((d) => destinationById(d.destinationId)!)
    .filter((d, i, a) => a.indexOf(d) === i);
  const stops = [px(AIRPORT.lat, AIRPORT.lng), ...route.map((d) => px(d.coords.lat, d.coords.lng)), px(AIRPORT.lat, AIRPORT.lng)];
  return (
    <div ref={ref} className={`cta-band${inView ? ' is-in' : ''}`}>
      <div className="cta-copy">
        <span className="kicker kicker-light">✦ {t('nav.planner')}</span>
        <h2>{t('home.planCta')}</h2>
        <p>{t('home.planCtaText')}</p>
        <ul className="cta-points">
          <li>{t('home.cta.p1')}</li>
          <li>{t('home.cta.p2')}</li>
          <li>{t('home.cta.p3')}</li>
        </ul>
        <Link to="/planner" className="btn btn-sunset btn-lg">
          {t('home.startPlanning')} <span aria-hidden>→</span>
        </Link>
      </div>
      <svg className="cta-map" viewBox={`-10 -10 ${W + 20} ${H + 20}`} role="img" aria-label={route.map((d) => lt(d.name)).join(' → ')}>
        <defs>
          <linearGradient id="cta-land" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1c6f64" />
            <stop offset="1" stopColor="#0d4a44" />
          </linearGradient>
          <linearGradient id="cta-route" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffb547" />
            <stop offset="1" stopColor="#f2643d" />
          </linearGradient>
        </defs>
        <path d={pathOf(COAST.map(([a, b]) => px(a, b))) + 'Z'} className="cta-land" fill="url(#cta-land)" />
        <path d={pathOf(stops)} className="cta-route" pathLength={1} fill="none" stroke="url(#cta-route)" />
        {stops.slice(1, -1).map(([x, y], i) => (
          <g key={i} className="cta-pin" style={{ ['--i' as string]: i }}>
            <circle cx={x} cy={y} r="11" className="cta-pin-ring" />
            <circle cx={x} cy={y} r="5" />
            <text x={x + 12} y={y + 4}>
              {lt(route[i].name)}
            </text>
          </g>
        ))}
        <g className="cta-plane" style={{ ['--i' as string]: 0 }}>
          <circle cx={stops[0][0]} cy={stops[0][1]} r="7" />
          <text x={stops[0][0] - 12} y={stops[0][1] + 4} textAnchor="end">
            ✈
          </text>
        </g>
      </svg>
    </div>
  );
}
