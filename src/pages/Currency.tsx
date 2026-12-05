import { CURRENCIES, RATES_UPDATED } from '../data/rates';
import { useI18n } from '../i18n';
import { convert, formatMoney } from '../lib/currency';
import { useStored } from '../lib/storage';
import { useDocumentTitle } from '../lib/useDocumentTitle';

const QUICK_AMOUNTS = [1, 10, 50, 100, 500, 1000];

export default function Currency() {
  const { t, lang } = useI18n();
  useDocumentTitle(t('currency.title'));
  const [state, setState] = useStored('currency', { amount: 100, from: 'USD', to: 'LKR' });
  const { amount, from, to } = state;
  const result = convert(amount, from, to);
  const rate = convert(1, from, to);
  const fmtRate = rate >= 100 ? rate.toFixed(2) : rate.toPrecision(4);

  const select = (key: 'from' | 'to', value: string) => (
    <select className="select" value={value} onChange={(e) => setState({ ...state, [key]: e.target.value })}>
      {CURRENCIES.map((c) => (
        <option key={c.code} value={c.code}>
          {c.code} — {c.name}
        </option>
      ))}
    </select>
  );

  return (
    <div className="container" style={{ paddingBottom: 56 }}>
      <div className="page-head">
        <h1>{t('currency.title')}</h1>
        <p>{t('currency.subtitle')}</p>
      </div>
      <div className="card card-pad" style={{ maxWidth: 760 }}>
        <label className="field" style={{ marginBottom: 14 }}>
          <span>{t('currency.amount')}</span>
          <input
            className="input"
            type="number"
            inputMode="decimal"
            min={0}
            value={Number.isFinite(amount) ? amount : ''}
            onChange={(e) => setState({ ...state, amount: e.target.value === '' ? 0 : Number(e.target.value) })}
          />
        </label>
        <div className="converter">
          <label className="field">
            <span>{t('currency.from')}</span>
            {select('from', from)}
          </label>
          <button
            type="button"
            className="swap-btn"
            aria-label={t('currency.swap')}
            title={t('currency.swap')}
            onClick={() => setState({ ...state, from: to, to: from })}
          >
            ⇄
          </button>
          <label className="field">
            <span>{t('currency.to')}</span>
            {select('to', to)}
          </label>
        </div>
        <div className="result-big" aria-live="polite">
          {formatMoney(result, to, lang)}
        </div>
        <p className="muted">{t('currency.rate', { from, rate: fmtRate, to })}</p>
        <p className="small muted" style={{ marginBottom: 0 }}>
          ⓘ {t('currency.updated', { date: RATES_UPDATED })}
        </p>
      </div>

      <h2 style={{ marginTop: 36 }}>{t('currency.table')}</h2>
      <div className="card" style={{ maxWidth: 760, overflowX: 'auto' }}>
        <table className="table">
          <thead>
            <tr>
              <th>{from}</th>
              <th className="num">{to}</th>
            </tr>
          </thead>
          <tbody>
            {QUICK_AMOUNTS.map((a) => (
              <tr key={a}>
                <td>{formatMoney(a, from, lang)}</td>
                <td className="num">{formatMoney(convert(a, from, to), to, lang)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
