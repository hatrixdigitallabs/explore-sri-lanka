import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { LANGUAGES, useI18n } from '../i18n';
import type { Lang } from '../data/types';
import { useFavourites, useStored } from '../lib/storage';
import { CURRENCIES } from '../data/rates';
import { useScrollY } from '../lib/motion';
import { Logo } from './Logo';
import { useTheme } from '../lib/theme';

export function Header() {
  const { t, lang, setLang } = useI18n();
  const { ids } = useFavourites();
  const [currency, setCurrency] = useStored<string>('budgetCurrency', 'USD');
  const [open, setOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const location = useLocation();
  const toolsRef = useRef<HTMLDivElement>(null);
  const scrolled = useScrollY() > 24;
  // On the home page the header floats over the photo hero until you scroll.
  // Transparent header over full-bleed photo heroes (home and destination detail).
  const heroPage = location.pathname === '/' || /^\/destinations\/[^/]+$/.test(location.pathname);
  const overlay = heroPage && !scrolled && !open;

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

  const { theme, toggle: toggleTheme } = useTheme();

  // Currency and language pickers: in the bar on wide screens, inside the menu panel on phones.
  const prefs = (p: string) => (
    <>
    <label className="sr-only" htmlFor={`${p}currency`}>
      {t('budget.currency')}
    </label>
    <select
      id={`${p}currency`}
      className="lang-select"
      value={currency}
      title={t('budget.currency')}
      onChange={(e) => setCurrency(e.target.value)}
    >
      {CURRENCIES.map((c) => (
        <option key={c.code} value={c.code}>
          {c.code}
        </option>
      ))}
    </select>
    <label className="sr-only" htmlFor={`${p}lang`}>
      {t('nav.language')}
    </label>
    <select id={`${p}lang`} className="lang-select" value={lang} onChange={(e) => setLang(e.target.value as Lang)}>
      {LANGUAGES.map((l) => (
        <option key={l.code} value={l.code}>
          {l.label}
        </option>
      ))}
    </select>
    </>
  );

  return (
    <header className={`header${overlay ? ' is-overlay' : ''}${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}>
      <a
        className="skip-link"
        href="#main"
        onClick={(e) => {
          // HashRouter would treat "#main" as a page address, so move focus ourselves.
          e.preventDefault();
          document.getElementById('main')?.focus();
        }}
      >
        Skip to content
      </a>
      <div className="container header-inner">
        <Link to="/" className="logo" aria-label={t('brand.name')}>
          <Logo tone={overlay ? 'light' : 'dark'} size={38} />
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
              {t('nav.tools')} <span className="caret" aria-hidden>▾</span>
            </button>
            {toolsOpen && (
              <div className="nav-dropdown-menu">
                <NavLink to="/tools/budget">💰 {t('nav.budget')}</NavLink>
                <NavLink to="/tools/currency">💱 {t('nav.currency')}</NavLink>
              </div>
            )}
          </div>
          <div className="nav-prefs">{prefs('m-')}</div>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className={`theme-btn is-${theme}`}
            onClick={toggleTheme}
            aria-label={t(theme === 'dark' ? 'theme.toLight' : 'theme.toDark')}
            title={t(theme === 'dark' ? 'theme.toLight' : 'theme.toDark')}
          >
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden>
              <mask id="theme-moon-cut">
                <rect width="24" height="24" fill="#fff" />
                <circle className="theme-cut" cx="17" cy="7" r="6" fill="#000" />
              </mask>
              <circle className="theme-core" cx="12" cy="12" r="5" fill="currentColor" mask="url(#theme-moon-cut)" />
              <g className="theme-rays" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M12 1.5v2.2M12 20.3v2.2M1.5 12h2.2M20.3 12h2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6" />
              </g>
            </svg>
          </button>
          <Link to="/favourites" className="fav-link" aria-label={t('nav.favourites')} title={t('nav.favourites')}>
            <svg viewBox="0 0 24 24" width="21" height="21" aria-hidden>
              <path
                d="M12 20.5s-7.5-4.6-9.3-9.2C1.4 7.9 3.6 4.5 7 4.5c2 0 3.6 1.1 5 3 1.4-1.9 3-3 5-3 3.4 0 5.6 3.4 4.3 6.8-1.8 4.6-9.3 9.2-9.3 9.2Z"
                fill={ids.length ? '#f2643d' : 'none'}
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
            </svg>
            {ids.length > 0 && <span className="badge" key={ids.length}>
                {ids.length}
              </span>}
          </Link>
          <div className="header-prefs">{prefs('')}</div>
          <button
            type="button"
            className="menu-btn"
            aria-expanded={open}
            aria-label={t('nav.menu')}
            onClick={() => setOpen((v) => !v)}
          >
            <span className={`burger${open ? ' x' : ''}`} aria-hidden>
              <i />
              <i />
              <i />
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
