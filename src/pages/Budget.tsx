import { CURRENCIES } from '../data/rates';
import { useI18n } from '../i18n';
import { calculateBudget, type BudgetInput, type Tier, type TransportMode } from '../lib/budget';
import { convert, formatMoney } from '../lib/currency';
import { useStored } from '../lib/storage';
import { useDocumentTitle } from '../lib/useDocumentTitle';

const DEFAULTS: BudgetInput = {
  travellers: 2,
  days: 10,
  tier: 'mid',
  transport: 'driver',
  activitiesPerDay: 1,
  includeFlights: false,
  flightPerPersonUsd: 900,
  contingencyPct: 10,
};

const TIERS: Tier[] = ['budget', 'mid', 'luxury'];
const MODES: TransportMode[] = ['public', 'mixed', 'driver'];

export default function Budget() {
  const { t, lang } = useI18n();
  useDocumentTitle(t('budget.title'));
  const [input, setInput] = useStored<BudgetInput>('budget', DEFAULTS);
  const [currency, setCurrency] = useStored<string>('budgetCurrency', 'USD');
  const set = <K extends keyof BudgetInput>(k: K, v: BudgetInput[K]) => setInput((p) => ({ ...p, [k]: v }));

  const result = calculateBudget(input);
  const money = (usd: number) => formatMoney(convert(usd, 'USD', currency), currency, lang);
  const max = Math.max(...result.lines.map((l) => l.usd), 1);

  return (
    <div className="container">
      <div className="page-head">
        <h1>{t('budget.title')}</h1>
        <p>{t('budget.subtitle')}</p>
      </div>
      <div className="tool-layout">
        <div className="card card-pad form-stack">
          <div className="form-row">
            <label className="field">
              <span>{t('budget.travellers')}</span>
              <input
                className="input"
                type="number"
                min={1}
                max={50}
                value={input.travellers}
                onChange={(e) => set('travellers', Number(e.target.value))}
              />
            </label>
            <label className="field">
              <span>{t('budget.days')}</span>
              <input
                className="input"
                type="number"
                min={1}
                max={90}
                value={input.days}
                onChange={(e) => set('days', Number(e.target.value))}
              />
            </label>
          </div>

          <div className="field">
            <span className="field-label">{t('budget.style')}</span>
            <div className="segmented" role="group">
              {TIERS.map((tier) => (
                <button key={tier} type="button" aria-pressed={input.tier === tier} onClick={() => set('tier', tier)}>
                  {t(`budget.tier.${tier}`)}
                </button>
              ))}
            </div>
          </div>

          <label className="field">
            <span>{t('budget.transport')}</span>
            <select
              className="select"
              value={input.transport}
              onChange={(e) => set('transport', e.target.value as TransportMode)}
            >
              {MODES.map((m) => (
                <option key={m} value={m}>
                  {t(`budget.transport.${m}`)}
                </option>
              ))}
            </select>
          </label>

          <div className="field">
            <label className="field-label" htmlFor="acts">
              {t('budget.activities')}
            </label>
            <div className="range-row">
              <input
                id="acts"
                type="range"
                min={0}
                max={3}
                step={0.5}
                value={input.activitiesPerDay}
                onChange={(e) => set('activitiesPerDay', Number(e.target.value))}
              />
              <output htmlFor="acts">{input.activitiesPerDay}</output>
            </div>
          </div>

          <div className="field">
            <label className="field-label" htmlFor="cont">
              {t('budget.contingency')}
            </label>
            <div className="range-row">
              <input
                id="cont"
                type="range"
                min={0}
                max={30}
                step={5}
                value={input.contingencyPct}
                onChange={(e) => set('contingencyPct', Number(e.target.value))}
              />
              <output htmlFor="cont">{input.contingencyPct}%</output>
            </div>
          </div>

          <label className="checkbox">
            <input type="checkbox" checked={input.includeFlights} onChange={(e) => set('includeFlights', e.target.checked)} />
            {t('budget.flights')}
          </label>
          {input.includeFlights && (
            <label className="field">
              <span>{t('budget.flightCost')}</span>
              <input
                className="input"
                type="number"
                min={0}
                value={input.flightPerPersonUsd}
                onChange={(e) => set('flightPerPersonUsd', Number(e.target.value))}
              />
            </label>
          )}

          <label className="field">
            <span>{t('budget.currency')}</span>
            <select className="select" value={currency} onChange={(e) => setCurrency(e.target.value)}>
              {CURRENCIES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.code} — {c.name}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="form-stack">
          <div className="total-box" aria-live="polite">
            <div className="small" style={{ opacity: 0.8 }}>
              {t('budget.total')}
            </div>
            <div className="big">{money(result.totalUsd)}</div>
            <div className="sub">
              <div>
                <strong>{money(result.perPersonUsd)}</strong>
                <span>{t('budget.perPerson')}</span>
              </div>
              <div>
                <strong>{money(result.perDayUsd)}</strong>
                <span>{t('budget.perDay')}</span>
              </div>
            </div>
          </div>
          <div className="card card-pad">
            <ul className="breakdown">
              {result.lines
                .filter((l) => l.usd > 0)
                .map((l) => (
                  <li key={l.key}>
                    <span>{t(`budget.line.${l.key}`)}</span>
                    <strong>{money(l.usd)}</strong>
                    <span className="bar">
                      <i style={{ width: `${(l.usd / max) * 100}%` }} />
                    </span>
                  </li>
                ))}
            </ul>
            <p className="muted small" style={{ marginTop: 14, marginBottom: 0 }}>
              {t('budget.disclaimer')}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
