import { Link } from 'react-router-dom';
import { DESTINATIONS } from '../data/destinations';
import { useI18n } from '../i18n';
import { photoSrc } from '../lib/photos';
import { useDocumentTitle } from '../lib/useDocumentTitle';

/** Full attribution list for every photo used on the site (CC BY / CC BY-SA requirement). */
export default function Credits() {
  const { t, lt } = useI18n();
  useDocumentTitle(t('credits.title'));
  return (
    <div className="container" style={{ paddingBottom: 56 }}>
      <div className="page-head">
        <h1>{t('credits.title')}</h1>
        <p>{t('credits.subtitle')}</p>
      </div>
      <div className="card" style={{ overflowX: 'auto' }}>
        <table className="table">
          <thead>
            <tr>
              <th>{t('credits.photo')}</th>
              <th>{t('nav.destinations')}</th>
              <th>{t('credits.author')}</th>
              <th>{t('credits.license')}</th>
            </tr>
          </thead>
          <tbody>
            {DESTINATIONS.flatMap((d) =>
              (d.photos ?? []).map((p) => (
                <tr key={p.src}>
                  <td>
                    <a href={p.sourceUrl} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                      <img src={photoSrc(p, 500)} alt="" loading="lazy" referrerPolicy="no-referrer" style={{ width: 72, height: 46, objectFit: 'cover', borderRadius: 6 }} />
                      <span>{p.alt}</span>
                    </a>
                  </td>
                  <td>
                    <Link to={`/destinations/${d.id}`}>{lt(d.name)}</Link>
                  </td>
                  <td>{p.credit}</td>
                  <td>{p.license}</td>
                </tr>
              )),
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
