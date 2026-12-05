import { Link } from 'react-router-dom';
import { useI18n } from '../i18n';
import { Logo } from './Logo';

export function Footer() {
  const { t } = useI18n();
  return (
    <footer className="footer">
      <svg className="footer-wave" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden>
        <path d="M0 0h1440v22c-120 24-240 36-360 30S840 24 720 24 480 46 360 50 120 40 0 26Z" fill="currentColor" />
      </svg>
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="logo" aria-label={t('brand.name')}>
              <Logo tone="light" size={46} />
            </Link>
            <p className="footer-tagline">{t('brand.tagline')}</p>
            <p>{t('footer.about')}</p>
          </div>
          <div>
            <h4>{t('footer.explore')}</h4>
            <ul>
              <li><Link to="/destinations">{t('nav.destinations')}</Link></li>
              <li><Link to="/map">{t('nav.map')}</Link></li>
              <li><Link to="/guides">{t('nav.guides')}</Link></li>
              <li><Link to="/credits">{t('footer.credits')}</Link></li>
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
        <div className="footer-big" aria-hidden>
          Sri Lanka
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {t('brand.name')}. {t('footer.rights')}</span>
          <span>{t('footer.mapData')}</span>
        </div>
      </div>
    </footer>
  );
}
