import { useSearchParams } from 'react-router-dom';
import { DESTINATIONS } from '../data/destinations';
import { CATEGORIES } from '../data/categories';
import type { CategoryId, Province } from '../data/types';
import { useI18n } from '../i18n';
import { DestinationCard } from '../components/DestinationCard';
import { searchDestinations, type DestinationQuery } from '../lib/search';
import { MONTHS, isMonth } from '../lib/dates';
import { useDocumentTitle } from '../lib/useDocumentTitle';

const PROVINCES = [...new Set(DESTINATIONS.map((d) => d.province))].sort() as Province[];

export default function Destinations() {
  const { t } = useI18n();
  useDocumentTitle(t('dest.title'));
  const [params, setParams] = useSearchParams();

  const query: DestinationQuery = {
    q: params.get('q') ?? '',
    category: (params.get('cat') as CategoryId) ?? '',
    province: (params.get('province') as Province) ?? '',
    month: (() => {
      const m = Number(params.get('month'));
      return isMonth(m) ? m : 0;
    })(),
    unesco: params.get('unesco') === '1',
    sort: (params.get('sort') as DestinationQuery['sort']) ?? 'popular',
  };

  const results = searchDestinations(DESTINATIONS, query);

  const update = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  const hasFilters = [...params.keys()].some((k) => k !== 'sort');

  return (
    <div className="container">
      <div className="page-head">
        <h1>{t('dest.title')}</h1>
        <p>{t('dest.subtitle')}</p>
      </div>

      <div className="card filters" role="search">
        <label className="field">
          <span>{t('dest.search')}</span>
          <input
            className="input"
            type="search"
            value={query.q}
            placeholder={t('home.searchPlaceholder')}
            onChange={(e) => update('q', e.target.value)}
          />
        </label>
        <label className="field">
          <span>{t('dest.province')}</span>
          <select className="select" value={query.province} onChange={(e) => update('province', e.target.value)}>
            <option value="">{t('dest.any')}</option>
            {PROVINCES.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>{t('dest.month')}</span>
          <select className="select" value={query.month || ''} onChange={(e) => update('month', e.target.value)}>
            <option value="">{t('dest.any')}</option>
            {MONTHS.map((m) => (
              <option key={m} value={m}>
                {t(`month.${m}`)}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>{t('dest.sort')}</span>
          <select className="select" value={query.sort} onChange={(e) => update('sort', e.target.value)}>
            <option value="popular">{t('dest.sort.popular')}</option>
            <option value="name">{t('dest.sort.name')}</option>
            <option value="north">{t('dest.sort.north')}</option>
          </select>
        </label>
        <label className="checkbox" style={{ paddingBottom: 10 }}>
          <input type="checkbox" checked={query.unesco} onChange={(e) => update('unesco', e.target.checked ? '1' : '')} />
          {t('dest.unescoOnly')}
        </label>
      </div>

      <div className="results-bar">
        <div className="chips" role="group" aria-label={t('dest.category')}>
          <button type="button" className="chip" aria-pressed={!query.category} onClick={() => update('cat', '')}>
            {t('map.all')}
          </button>
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              className="chip"
              aria-pressed={query.category === c.id}
              onClick={() => update('cat', query.category === c.id ? '' : c.id)}
            >
              {c.icon} {t(`cat.${c.id}`)}
            </button>
          ))}
        </div>
        <span className="muted" aria-live="polite">
          {t('dest.results', { count: results.length })}
        </span>
      </div>

      {results.length ? (
        <div className="grid grid-3" style={{ paddingBottom: 56 }}>
          {results.map((d) => (
            <DestinationCard key={d.id} d={d} />
          ))}
        </div>
      ) : (
        <div className="empty">
          <div className="big">🔍</div>
          <p>{t('dest.noResults')}</p>
          {hasFilters && (
            <button type="button" className="btn btn-ghost" onClick={() => setParams({}, { replace: true })}>
              {t('dest.clear')}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
