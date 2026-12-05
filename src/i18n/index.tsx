import { createContext, useCallback, useContext, useEffect, useMemo, type ReactNode } from 'react';
import type { Lang, LocalizedText } from '../data/types';
import { useStored } from '../lib/storage';
import { en, type MessageKey } from './en';
import { si } from './si';
import { ta } from './ta';

/**
 * Lightweight i18n. To add a language: create a dictionary file, add it to
 * DICTIONARIES and LANGUAGES, and extend the Lang union in data/types.ts.
 */
const DICTIONARIES: Record<Lang, Partial<Record<MessageKey, string>>> = { en, si, ta };

export const LANGUAGES: { code: Lang; label: string; short: string }[] = [
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'si', label: 'සිංහල', short: 'සිං' },
  { code: 'ta', label: 'தமிழ்', short: 'த' },
];

type Vars = Record<string, string | number>;

interface I18nValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: MessageKey, vars?: Vars) => string;
  /** Pick the right language from a LocalizedText, falling back to English. */
  lt: (text: LocalizedText) => string;
}

const I18nContext = createContext<I18nValue | null>(null);

export function interpolate(template: string, vars?: Vars) {
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (_, k: string) => (k in vars ? String(vars[k]) : `{${k}}`));
}

function detectLang(): Lang {
  const nav = typeof navigator !== 'undefined' ? navigator.language.slice(0, 2) : 'en';
  return nav === 'si' || nav === 'ta' ? nav : 'en';
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useStored<Lang>('lang', detectLang());

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const t = useCallback(
    (key: MessageKey, vars?: Vars) => interpolate(DICTIONARIES[lang][key] ?? en[key] ?? key, vars),
    [lang],
  );
  const lt = useCallback((text: LocalizedText) => (lang !== 'en' && text[lang]) || text.en, [lang]);

  const value = useMemo(() => ({ lang, setLang, t, lt }), [lang, setLang, t, lt]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used inside I18nProvider');
  return ctx;
}

export type { MessageKey };
