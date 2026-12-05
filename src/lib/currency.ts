import { CURRENCIES, type CurrencyInfo } from '../data/rates';

export const currencyByCode = (code: string): CurrencyInfo =>
  CURRENCIES.find((c) => c.code === code) ?? CURRENCIES[0];

/** Convert via LKR as the pivot currency. */
export function convert(amount: number, from: string, to: string): number {
  if (!Number.isFinite(amount)) return 0;
  const f = currencyByCode(from);
  const t = currencyByCode(to);
  return (amount * f.lkrPerUnit) / t.lkrPerUnit;
}

/** Pass `wholeUnits` for approximate figures (price guides) where cents are noise. */
export function formatMoney(amount: number, code: string, locale = 'en', wholeUnits = false): string {
  const digits = wholeUnits || code === 'JPY' || code === 'LKR' || Math.abs(amount) >= 1000 ? 0 : 2;
  try {
    return new Intl.NumberFormat(locale === 'en' ? 'en-GB' : `${locale}-LK`, {
      style: 'currency',
      currency: code,
      maximumFractionDigits: digits,
      minimumFractionDigits: digits,
    }).format(amount);
  } catch {
    return `${currencyByCode(code).symbol} ${amount.toFixed(digits)}`;
  }
}
