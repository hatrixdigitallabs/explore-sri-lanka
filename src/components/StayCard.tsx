import type { Destination } from '../data/types';
import { useI18n } from '../i18n';
import { convert, formatMoney } from '../lib/currency';
import { useStored } from '../lib/storage';

/** "Where to stay" price guide based on a Booking.com sample (see data/prices.ts). */
export function StayCard({ d }: { d: Destination }) {
  const { t, lang } = useI18n();
  const [currency] = useStored<string>('budgetCurrency', 'USD');
  if (!d.stay) return null;
  const s = d.stay;
  const money = (usd: number) => formatMoney(convert(usd, 'USD', currency), currency, lang, true);
  const searchUrl = `https://www.booking.com/searchresults.html?ss=${encodeURIComponent(`${s.area.split(' (')[0].split(' /')[0]}, Sri Lanka`)}`;

  return (
    <div className="card card-pad">
      <h3 style={{ marginBottom: 4 }}>🛏️ {t('stay.title')}</h3>
      <p className="muted small" style={{ marginBottom: 12 }}>
        {t('stay.perNight')}
      </p>
      <ul className="price-rows">
        <li>
          <span>{t('budget.tier.budget')}</span>
          <strong>{money(s.budget)}</strong>
        </li>
        <li>
          <span>{t('budget.tier.mid')}</span>
          <strong>{money(s.mid)}</strong>
        </li>
        <li>
          <span>{t('stay.upscale')}</span>
          <strong>{money(s.upscale)}</strong>
        </li>
      </ul>
      <p className="muted small" style={{ margin: '12px 0 8px' }}>
        {t('stay.source', { n: s.sampled, area: s.area, dates: s.forDates })}
      </p>
      <a className="small" href={searchUrl} target="_blank" rel="noopener noreferrer">
        {t('stay.search')} ↗
      </a>
    </div>
  );
}
