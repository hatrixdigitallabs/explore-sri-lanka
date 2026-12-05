import { Link } from 'react-router-dom';
import { useI18n } from '../i18n';

export function Footer() {
  const { t } = useI18n();
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h4>{t('brand.name')}</h4>
            <p style={{ color: '#f2b465', fontWeight: 600 }}>{t('brand.tagline')}</p>
            <p>{t('footer.about')}</p>
          </div>
          <div>
            <h4>{t('footer.explore')}</h4>
            <ul>
              <li><Link to="/destinations">{t('nav.destinations')}</Link></li>
              <li><Link to="/map">{t('nav.map')}</Link></li>
              <li><Link to="/guides">{t('nav.guides')}</Link></li>
            </ul>
          </div>
          <div>
            <h4>{t('footer.plan')}</h4>
            <ul>
              <li><Link to="/planner">{t('nav.planner')}</Link></li>
              <li><Link to="/itineraries">{t('nav.itineraries')}</Link></li>
              <li><Link to="/favourites">{t('nav.favourites')}</Link></li>
            </ul>
          </div>
          <div>
            <h4>{t('nav.tools')}</h4>
            <ul>
              <li><Link to="/tools/budget">{t('nav.budget')}</Link></li>
              <li><Link to="/tools/currency">{t('nav.currency')}</Link></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {t('brand.name')}. {t('footer.rights')}</span>
          <span>{t('footer.mapData')}</span>
        </div>
      </div>
    </footer>
  );
}
