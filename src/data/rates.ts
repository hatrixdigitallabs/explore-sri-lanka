/**
 * MANUALLY MAINTAINED exchange rates — indicative only.
 * Value = how many Sri Lankan Rupees (LKR) one unit of the currency buys.
 * To update: edit the numbers and bump RATES_UPDATED. In Phase 2 this file is
 * replaced by a scheduled job that pulls from a rates API.
 */
export const RATES_UPDATED = '2026-12-01';

export interface CurrencyInfo {
  code: string;
  name: string;
  symbol: string;
  lkrPerUnit: number;
}

export const CURRENCIES: CurrencyInfo[] = [
  { code: 'LKR', name: 'Sri Lankan Rupee', symbol: 'Rs', lkrPerUnit: 1 },
  { code: 'USD', name: 'US Dollar', symbol: '$', lkrPerUnit: 300 },
  { code: 'EUR', name: 'Euro', symbol: '€', lkrPerUnit: 345 },
  { code: 'GBP', name: 'British Pound', symbol: '£', lkrPerUnit: 400 },
  { code: 'INR', name: 'Indian Rupee', symbol: '₹', lkrPerUnit: 3.5 },
  { code: 'AUD', name: 'Australian Dollar', symbol: 'A$', lkrPerUnit: 195 },
  { code: 'CAD', name: 'Canadian Dollar', symbol: 'C$', lkrPerUnit: 215 },
  { code: 'CHF', name: 'Swiss Franc', symbol: 'CHF', lkrPerUnit: 370 },
  { code: 'CNY', name: 'Chinese Yuan', symbol: '¥', lkrPerUnit: 41 },
  { code: 'JPY', name: 'Japanese Yen', symbol: '¥', lkrPerUnit: 2 },
  { code: 'SGD', name: 'Singapore Dollar', symbol: 'S$', lkrPerUnit: 230 },
  { code: 'AED', name: 'UAE Dirham', symbol: 'AED', lkrPerUnit: 82 },
  { code: 'RUB', name: 'Russian Ruble', symbol: '₽', lkrPerUnit: 3.4 },
];
