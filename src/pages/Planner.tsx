import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CATEGORIES } from '../data/categories';
import type { CategoryId, Month } from '../data/types';
import { AIRPORT, DESTINATIONS } from '../data/destinations';
import { useI18n, type MessageKey } from '../i18n';
import { LazyMap } from '../components/LazyMap';
import { ShareButton } from '../components/ShareButton';
import { googleMapsRoute } from '../lib/geo';
import { MAX_DAYS, MIN_DAYS, planTrip, plannerFromParams, plannerToParams, type Pace, type PlannerInput } from '../lib/planner';
import { MONTHS, currentMonth } from '../lib/dates';
import { useStored } from '../lib/storage';
import { useDocumentTitle } from '../lib/useDocumentTitle';

interface SavedPlan {
  id: string;
  savedAt: string;
  input: PlannerInput;
}

const PACES: Pace[] = ['relaxed', 'balanced', 'packed'];

export default function Planner() {
  const { t, lt } = useI18n();
  useDocumentTitle(t('planner.title'));
  const [params, setParams] = useSearchParams();

  const [input, setInput] = useState<PlannerInput>(() => plannerFromParams(params, currentMonth()));
  const [submitted, setSubmitted] = useState<PlannerInput | null>(input.mustSee?.length || params.has('days') ? input : null);
  const [saved, setSaved] = useStored<SavedPlan[]>('plans', []);
  const [justSaved, setJustSaved] = useState(false);

  const plan = useMemo(() => (submitted ? planTrip(submitted) : null), [submitted]);
  const mapsUrl = plan && googleMapsRoute([AIRPORT, ...plan.stops.map((s) => s.destination.coords), AIRPORT]);

  const show = (next: PlannerInput) => {
    setSubmitted(next);
    setParams(plannerToParams(next), { replace: true });
  };

  const set = <K extends keyof PlannerInput>(k: K, v: PlannerInput[K]) => setInput((p) => ({ ...p, [k]: v }));
  const toggleInterest = (c: CategoryId) =>
    set('interests', input.interests.includes(c) ? input.interests.filter((x) => x !== c) : [...input.interests, c]);
  const toggleMust = (id: string) => {
    const cur = input.mustSee ?? [];
    set('mustSee', cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]);
  };

  const savePlan = () => {
    if (!submitted) return;
    setSaved((prev) => [{ id: String(Date.now()), savedAt: new Date().toISOString(), input: submitted }, ...prev].slice(0, 10));
    setJustSaved(true);
    setTimeout(() => setJustSaved(false), 2000);
  };

  const describeDay = (note: string, place: string) => {
    if (note.startsWith('travel:')) {
      const [, km, hours] = note.split(':');
      return t('planner.travelTo', { place, km, hours });
    }
    return t('planner.explore', { place });
  };

  return (
    <div className="container">
      <div className="page-head">
        <h1>{t('planner.title')}</h1>
        <p>{t('planner.subtitle')}</p>
      </div>

      <div className="tool-layout">
        <form
          className="card card-pad form-stack no-print"
          onSubmit={(e) => {
            e.preventDefault();
            show({ ...input });
          }}
        >
          <div className="field">
            <label className="field-label" htmlFor="days">
              {t('planner.days')}
            </label>
            <div className="range-row">
              <input
                id="days"
                type="range"
                min={MIN_DAYS}
                max={MAX_DAYS}
                value={input.days}
                onChange={(e) => set('days', Number(e.target.value))}
              />
              <output htmlFor="days">{input.days}</output>
            </div>
          </div>

          <label className="field">
            <span>{t('planner.month')}</span>
            <select className="select" value={input.month} onChange={(e) => set('month', Number(e.target.value) as Month)}>
              {MONTHS.map((m) => (
                <option key={m} value={m}>
                  {t(`month.${m}`)}
                </option>
              ))}
            </select>
          </label>

          <div className="field">
            <span className="field-label">{t('planner.interests')}</span>
            <div className="chips">
              {CATEGORIES.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className="chip"
                  aria-pressed={input.interests.includes(c.id)}
                  onClick={() => toggleInterest(c.id)}
                >
                  {c.icon} {t(`cat.${c.id}`)}
                </button>
              ))}
            </div>
          </div>

          <div className="field">
            <span className="field-label">{t('planner.pace')}</span>
            <div className="segmented" role="group">
              {PACES.map((p) => (
                <button key={p} type="button" aria-pressed={input.pace === p} onClick={() => set('pace', p)}>
                  {t(`planner.pace.${p}`)}
                </button>
              ))}
            </div>
          </div>

          <details open={(input.mustSee ?? []).length > 0}>
            <summary className="field-label" style={{ cursor: 'pointer' }}>
              {t('planner.mustSee')} {(input.mustSee ?? []).length > 0 && `(${input.mustSee!.length})`}
            </summary>
            <div className="chips" style={{ marginTop: 10 }}>
              {[...DESTINATIONS]
                .sort((a, b) => a.name.en.localeCompare(b.name.en))
                .map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    className="chip"
                    aria-pressed={(input.mustSee ?? []).includes(d.id)}
                    onClick={() => toggleMust(d.id)}
                  >
                    {lt(d.name)}
                  </button>
                ))}
            </div>
          </details>

          <button type="submit" className="btn btn-accent">
            ✨ {t('planner.generate')}
          </button>

          {saved.length > 0 && (
            <div className="field">
              <span className="field-label">{t('planner.savedPlans')}</span>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 8 }}>
                {saved.map((s) => (
                  <li key={s.id} style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    <span className="small" style={{ flex: 1 }}>
                      {t('itin.days', { count: s.input.days })} · {t(`month.${s.input.month}`)}
                      <br />
                      <span className="muted">{new Date(s.savedAt).toLocaleDateString()}</span>
                    </span>
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={() => {
                        setInput(s.input);
                        show(s.input);
                      }}
                    >
                      {t('planner.load')}
                    </button>
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      aria-label={t('planner.delete')}
                      onClick={() => setSaved((prev) => prev.filter((x) => x.id !== s.id))}
                    >
                      ✕
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </form>

        <div>
          {!plan ? (
            <div className="card empty">
              <div className="big">🗺️</div>
              <p>{t('planner.empty')}</p>
            </div>
          ) : (
            <>
              <div className="card summary-bar">
                <div>
                  <h2 style={{ margin: 0 }}>{t('planner.yourTrip', { days: plan.days.length })}</h2>
                  <span className="muted small">
                    {t('planner.stops', { count: plan.stops.length })} ·{' '}
                    {t('planner.totalDrive', { km: plan.totalKm, hours: plan.totalTravelHours })}
                  </span>
                </div>
                <div className="actions no-print">
                  <button type="button" className="btn btn-sm" onClick={savePlan}>
                    {justSaved ? t('planner.saved') : `💾 ${t('planner.save')}`}
                  </button>
                  <ShareButton title={t('planner.yourTrip', { days: plan.days.length })} />
                  <button type="button" className="btn btn-ghost btn-sm" onClick={() => window.print()}>
                    🖨 {t('planner.print')}
                  </button>
                </div>
              </div>

              {plan.warnings.map((w) => (
                <div key={w} className="alert" role="status">
                  ⚠️ {t(`planner.warn.${w}` as MessageKey)}
                </div>
              ))}

              <LazyMap destinations={plan.stops.map((s) => s.destination)} route className="map-tall" />
              {mapsUrl && (
                <p className="small no-print" style={{ marginTop: 8 }}>
                  <a href={mapsUrl} target="_blank" rel="noopener noreferrer">
                    {t('route.google')} ↗
                  </a>
                </p>
              )}

              <ol className="timeline" style={{ marginTop: 24 }}>
                <li>
                  <span className="dot travel">✈</span>
                  <div className="day-card">
                    <p>{t('planner.arrive')}</p>
                  </div>
                </li>
                {plan.days.map((day) => (
                  <li key={day.day}>
                    <span className={`dot ${day.kind === 'travel' ? 'travel' : ''}`}>{day.day}</span>
                    <div className="day-card">
                      <span className="muted small">{t('itin.day', { n: day.day })}</span>
                      <h3>
                        <Link to={`/destinations/${day.destination.id}`}>{lt(day.destination.name)}</Link>
                      </h3>
                      <p>{describeDay(day.note, lt(day.destination.name))}</p>
                      {day.activity && (
                        <div className="travel-note">
                          ⭐ {t('planner.suggested')}: {day.activity}
                        </div>
                      )}
                    </div>
                  </li>
                ))}
                <li>
                  <span className="dot travel">✈</span>
                  <div className="day-card">
                    <p>
                      {t('planner.return', { km: plan.returnToAirport.km, hours: plan.returnToAirport.hours })}
                    </p>
                  </div>
                </li>
              </ol>
              <p className="muted small">{t('planner.disclaimer')}</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
