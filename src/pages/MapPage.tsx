import { useState } from 'react';
import { DESTINATIONS } from '../data/destinations';
import { CATEGORIES } from '../data/categories';
import type { CategoryId } from '../data/types';
import { useI18n } from '../i18n';
import { LazyMap } from '../components/LazyMap';
import { useDocumentTitle } from '../lib/useDocumentTitle';

export default function MapPage() {
  const { t } = useI18n();
  useDocumentTitle(t('nav.map'));
  const [cat, setCat] = useState<CategoryId | ''>('');
  const shown = cat ? DESTINATIONS.filter((d) => d.categories.includes(cat)) : DESTINATIONS;

  return (
    <div className="container" style={{ paddingBottom: 40 }}>
      <div className="page-head">
        <h1>{t('map.title')}</h1>
        <p>{t('map.subtitle')}</p>
      </div>
      <div className="chips" role="group" aria-label={t('dest.category')} style={{ marginBottom: 14 }}>
        <button type="button" className="chip" aria-pressed={!cat} onClick={() => setCat('')}>
          {t('map.all')} ({DESTINATIONS.length})
        </button>
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            type="button"
            className="chip"
            aria-pressed={cat === c.id}
            onClick={() => setCat(cat === c.id ? '' : c.id)}
          >
            <span style={{ width: 10, height: 10, borderRadius: 10, background: c.color, display: 'inline-block' }} />
            {t(`cat.${c.id}`)}
          </button>
        ))}
      </div>
      <LazyMap destinations={shown} className="map-full" />
    </div>
  );
}
