import { useEffect, useState } from 'react';
import { useStored } from './storage';

export type Theme = 'light' | 'dark';

const media = () =>
  typeof window !== 'undefined' && window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

/** The device's preferred theme, kept up to date if the user changes it. */
function useSystemTheme(): Theme {
  const [dark, setDark] = useState(() => media()?.matches ?? false);
  useEffect(() => {
    const m = media();
    if (!m) return;
    const on = (e: MediaQueryListEvent) => setDark(e.matches);
    m.addEventListener('change', on);
    return () => m.removeEventListener('change', on);
  }, []);
  return dark ? 'dark' : 'light';
}

/** Colours the browser UI (address bar on mobile) to match the page. */
const THEME_COLOR: Record<Theme, string> = { light: '#071f1d', dark: '#0b1716' };

/**
 * Light or dark theme. Until the visitor picks one, the site follows the device setting.
 * The choice is saved under `esl:v1:theme`; index.html reads it before first paint so
 * there is no flash of the wrong theme.
 */
export function useTheme() {
  const [stored, setStored] = useStored<Theme | null>('theme', null);
  const system = useSystemTheme();
  const theme: Theme = stored ?? system;

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    root.style.colorScheme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLOR[theme]);
  }, [theme]);

  const toggle = () => {
    const root = document.documentElement;
    // Briefly animate every colour change so the switch feels smooth, not abrupt.
    root.classList.add('theme-switching');
    window.setTimeout(() => root.classList.remove('theme-switching'), 500);
    setStored(theme === 'dark' ? 'light' : 'dark');
  };

  return { theme, toggle };
}
