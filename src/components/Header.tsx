import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { LANGUAGES, useI18n } from '../i18n';
import type { Lang } from '../data/types';
import { useFavourites } from '../lib/storage';

export function Header() {
  const { t, lang, setLang } = useI18n();
  const { ids } = useFavourites();
  const [open, setOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const location = useLocation();
  const toolsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpen(false);
    setToolsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (toolsRef.current && !toolsRef.current.contains(e.target as Node)) setToolsOpen(false);
    };
    document.addEventListener('click', onDoc);
    return () => document.removeEventListener('click', onDoc);
  }, []);

  return (
    <header className="header">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="container header-inner">
        <Link to="/" className="logo" aria-label={t('brand.name')}>
          <img src="./favicon.svg" alt="" width={34} height={34} />
          <span>{t('brand.name')}</span>
        </Link>

        <nav className={`nav${open ? ' open' : ''}`} aria-label="Main">
          <NavLink to="/destinations">{t('nav.destinations')}</NavLink>
          <NavLink to="/map">{t('nav.map')}</NavLink>
          <NavLink to="/itineraries">{t('nav.itineraries')}</NavLink>
          <NavLink to="/planner">{t('nav.planner')}</NavLink>
          <NavLink to="/guides">{t('nav.guides')}</NavLink>
          <div className="nav-dropdown" ref={toolsRef}>
            <button
              type="button"
              className="nav-tools-btn"
              aria-expanded={toolsOpen}
              aria-haspopup="true"
              onClick={() => setToolsOpen((v) => !v)}
            >
              {t('nav.tools')} ▾
            </button>
            {toolsOpen && (
              <div className="nav-dropdown-menu">
                <NavLink to="/tools/budget">💰 {t('nav.budget')}</NavLink>
                <NavLink to="/tools/currency">💱 {t('nav.currency')}</NavLink>
              </div>
            )}
          </div>
        </nav>

        <div className="header-actions">
          <Link to="/favourites" className="fav-link" aria-label={t('nav.favourites')} title={t('nav.favourites')}>
            ❤️
            {ids.length > 0 && <span className="badge">{ids.length}</span>}
          </Link>
          <label className="sr-only" htmlFor="lang">
            {t('nav.language')}
          </label>
          <select id="lang" className="lang-select" value={lang} onChange={(e) => setLang(e.target.value as Lang)}>
            {LANGUAGES.map((l) => (
              <option key={l.code} value={l.code}>
                {l.label}
              </option>
            ))}
          </select>
          <button
            type="button"
            className="menu-btn"
            aria-expanded={open}
            aria-label={t('nav.menu')}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? '✕' : '☰'}
          </button>
        </div>
      </div>
    </header>
  );
}
