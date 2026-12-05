import { Link, useParams } from 'react-router-dom';
import { GUIDES, GUIDE_ICONS, guideById } from '../data/guides';
import { destinationById } from '../data/destinations';
import { useI18n } from '../i18n';
import { DestinationCard } from '../components/DestinationCard';
import { useDocumentTitle } from '../lib/useDocumentTitle';
import NotFound from './NotFound';

export function GuidesList() {
  const { t } = useI18n();
  useDocumentTitle(t('guides.title'));
  return (
    <div className="container" style={{ paddingBottom: 56 }}>
      <div className="page-head">
        <h1>{t('guides.title')}</h1>
        <p>{t('guides.subtitle')}</p>
      </div>
      <div className="grid grid-3">
        {GUIDES.map((g) => (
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
  );
}

export function GuideDetail() {
  const { id = '' } = useParams();
  const { t, lang } = useI18n();
  const g = guideById(id);
  useDocumentTitle(g?.title);
  if (!g) return <NotFound message={t('guides.notFound')} />;
  const related = (g.relatedDestinations ?? []).map(destinationById).filter((d) => d != null);
  const updated = new Date(g.updated).toLocaleDateString(lang === 'en' ? 'en-GB' : `${lang}-LK`, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="container">
      <article className="article">
        <p className="small">
          <Link to="/guides">← {t('guides.title')}</Link>
        </p>
        <div style={{ fontSize: '2.4rem' }} aria-hidden>
          {GUIDE_ICONS[g.category]}
        </div>
        <h1>{g.title}</h1>
        <p className="lead-text">{g.summary}</p>
        <p className="muted small">
          {t('guides.read', { min: g.readMinutes })} · {t('guides.updated', { date: updated })}
        </p>
        {g.sections.map((s) => (
          <section key={s.heading}>
            <h2>{s.heading}</h2>
            {s.body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            {s.list && (
              <ul>
                {s.list.map((li) => (
                  <li key={li}>{li}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </article>
      {related.length > 0 && (
        <section style={{ paddingBottom: 56 }}>
          <h2>{t('guides.related')}</h2>
          <div className="grid grid-3">
            {related.map((d) => (
              <DestinationCard key={d.id} d={d} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
