import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { DESTINATIONS } from '../data/destinations';
import { CATEGORIES } from '../data/categories';
import { GUIDES, GUIDE_ICONS } from '../data/guides';
import { ITINERARIES } from '../data/itineraries';
import { LANGUAGES, useI18n } from '../i18n';
import { DestinationCard } from '../components/DestinationCard';
import { SceneArt } from '../components/SceneArt';
import { currentMonth } from '../lib/dates';

export default function Home() {
  const { t } = useI18n();
  const navigate = useNavigate();
  const [q, setQ] = useState('');
  const month = currentMonth();

  const popular = [...DESTINATIONS].sort((a, b) => b.popularity - a.popularity).slice(0, 6);
  const inSeason = DESTINATIONS.filter((d) => d.bestMonths.includes(month))
    .sort((a, b) => b.popularity - a.popularity)
    .slice(0, 4);

  const onSearch = (e: FormEvent) => {
    e.preventDefault();
    navigate(`/destinations${q.trim() ? `?q=${encodeURIComponent(q.trim())}` : ''}`);
  };

  return (
    <>
      <section className="hero">
        <div className="hero-art">
          <SceneArt category="beach" seed="hero-mirissa" variant={2} />
        </div>
        <div className="container">
          <div className="hero-content">
            <div className="eyebrow">{t('brand.tagline')}</div>
            <h1>{t('home.heroTitle')}</h1>
            <p className="lead">{t('home.heroText')}</p>
            <form className="hero-search" onSubmit={onSearch} role="search">
              <label htmlFor="hero-q" className="sr-only">
                {t('home.search')}
              </label>
              <input
                id="hero-q"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder={t('home.searchPlaceholder')}
              />
              <button className="btn btn-accent" type="submit">
                {t('home.search')}
              </button>
            </form>
            <div className="hero-stats">
              <div>
                <strong>{DESTINATIONS.length}</strong>
                <span>{t('home.stat.destinations')}</span>
              </div>
              <div>
                <strong>{DESTINATIONS.filter((d) => d.unesco).length}</strong>
                <span>{t('home.stat.unesco')}</span>
              </div>
              <div>
                <strong>{LANGUAGES.length}</strong>
                <span>{t('home.stat.languages')}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>{t('home.exploreByCategory')}</h2>
          </div>
          <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))' }}>
            {CATEGORIES.map((c) => (
              <Link key={c.id} to={`/destinations?cat=${c.id}`} className="cat-tile">
                <span className="icon" style={{ background: `${c.color}1a` }}>
                  {c.icon}
                </span>
                <strong>{t(`cat.${c.id}`)}</strong>
                <small>
                  {DESTINATIONS.filter((d) => d.categories.includes(c.id)).length} {t('home.stat.destinations')}
                </small>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-head">
            <h2>{t('home.popular')}</h2>
            <Link to="/destinations">{t('home.seeAll')} →</Link>
          </div>
          <div className="grid grid-3">
            {popular.map((d) => (
              <DestinationCard key={d.id} d={d} />
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="cta-band">
            <div>
              <h2>{t('home.planCta')}</h2>
              <p>{t('home.planCtaText')}</p>
              <Link to="/planner" className="btn btn-accent">
                {t('home.startPlanning')} →
              </Link>
            </div>
            <div aria-hidden style={{ fontSize: '5rem', textAlign: 'center' }}>
              🗺️
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-head">
            <div>
              <h2>{t('home.inSeason')}</h2>
              <p>{t('home.inSeasonText', { month: t(`month.${month}`) })}</p>
            </div>
            <Link to={`/destinations?month=${month}`}>{t('home.seeAll')} →</Link>
          </div>
          <div className="grid grid-4">
            {inSeason.map((d) => (
              <DestinationCard key={d.id} d={d} />
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-head">
            <h2>{t('home.itinerariesTitle')}</h2>
            <Link to="/itineraries">{t('home.seeAll')} →</Link>
          </div>
          <div className="grid grid-3">
            {ITINERARIES.slice(0, 3).map((it) => (
              <Link key={it.id} to={`/itineraries/${it.id}`} className="card guide-card">
                <span className="tag tag-saffron" style={{ alignSelf: 'flex-start' }}>
                  {t('itin.days', { count: it.days.length })}
                </span>
                <h3>{it.title}</h3>
                <p>{it.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-head">
            <h2>{t('home.toolsTitle')}</h2>
          </div>
          <div className="grid grid-3">
            <Link to="/planner" className="card tool-card">
              <span className="icon">🧭</span>
              <div>
                <h3>{t('nav.planner')}</h3>
                <p>{t('planner.subtitle')}</p>
              </div>
            </Link>
            <Link to="/tools/budget" className="card tool-card">
              <span className="icon">💰</span>
              <div>
                <h3>{t('nav.budget')}</h3>
                <p>{t('budget.subtitle')}</p>
              </div>
            </Link>
            <Link to="/tools/currency" className="card tool-card">
              <span className="icon">💱</span>
              <div>
                <h3>{t('nav.currency')}</h3>
                <p>{t('currency.subtitle')}</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-head">
            <h2>{t('home.guidesTitle')}</h2>
            <Link to="/guides">{t('home.seeAll')} →</Link>
          </div>
          <div className="grid grid-3">
            {GUIDES.slice(0, 3).map((g) => (
              <Link key={g.id} to={`/guides/${g.id}`} className="card guide-card">
                <span className="gicon" aria-hidden>
                  {GUIDE_ICONS[g.category]}
                </span>
                <h3>{g.title}</h3>
                <p>{g.summary}</p>
                <span className="muted small">{t('guides.read', { min: g.readMinutes })}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
