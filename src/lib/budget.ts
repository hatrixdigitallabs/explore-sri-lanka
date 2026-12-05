/**
 * Travel budget model. All base prices are indicative USD figures and are kept
 * here (not in components) so they can be tuned or later served from an API.
 */

export type Tier = 'budget' | 'mid' | 'luxury';
export type TransportMode = 'public' | 'mixed' | 'driver';

export interface BudgetInput {
  travellers: number;
  days: number;
  tier: Tier;
  transport: TransportMode;
  activitiesPerDay: number; // average paid activities / entry tickets per day
  includeFlights: boolean;
  flightPerPersonUsd: number;
  contingencyPct: number; // 0–50
}

/**
 * Per double room per night, from the Booking.com sample in data/prices.ts
 * (20 destinations, 1,574 listings) plus ~15% for taxes and fees that
 * many listings add at checkout:
 * - budget: island average of the 20th-percentile price (~$24) → $28
 * - mid: island average of the median price (~$45) → $52
 * - luxury: upper end (80th percentile) of 4–5★ listings (~$186) → $210
 */
export const STAY_USD: Record<Tier, number> = { budget: 28, mid: 52, luxury: 210 };
/** Per person per day. */
export const FOOD_USD: Record<Tier, number> = { budget: 12, mid: 28, luxury: 70 };
/** Per day for the whole group (driver) or per person per day (public / mixed). */
export const TRANSPORT_USD: Record<TransportMode, { perPerson: number; perGroup: number }> = {
  public: { perPerson: 5, perGroup: 0 },
  mixed: { perPerson: 12, perGroup: 0 },
  driver: { perPerson: 0, perGroup: 65 },
};
/** Per activity per person. */
export const ACTIVITY_USD: Record<Tier, number> = { budget: 20, mid: 30, luxury: 60 };

export interface BudgetLine {
  key: 'stay' | 'food' | 'transport' | 'activities' | 'flights' | 'contingency';
  usd: number;
}

export interface BudgetResult {
  lines: BudgetLine[];
  totalUsd: number;
  perPersonUsd: number;
  perDayUsd: number;
}

const clampInt = (n: number, min: number, max: number) => Math.min(max, Math.max(min, Math.round(n || 0)));

export function calculateBudget(raw: BudgetInput): BudgetResult {
  const travellers = clampInt(raw.travellers, 1, 50);
  const days = clampInt(raw.days, 1, 90);
  const nights = Math.max(days - 1, 1);
  const rooms = Math.ceil(travellers / 2);
  const contingencyPct = Math.min(50, Math.max(0, raw.contingencyPct || 0));

  const stay = STAY_USD[raw.tier] * rooms * nights;
  const food = FOOD_USD[raw.tier] * travellers * days;
  const t = TRANSPORT_USD[raw.transport];
  const transport = (t.perPerson * travellers + t.perGroup * Math.ceil(travellers / 4)) * days;
  const activities = ACTIVITY_USD[raw.tier] * Math.max(0, raw.activitiesPerDay) * travellers * days;
  const flights = raw.includeFlights ? Math.max(0, raw.flightPerPersonUsd) * travellers : 0;
  const subtotal = stay + food + transport + activities + flights;
  // Contingency applies to on-the-ground costs only, not flights.
  const contingency = ((subtotal - flights) * contingencyPct) / 100;

  const lines: BudgetLine[] = [
    { key: 'stay', usd: stay },
    { key: 'food', usd: food },
    { key: 'transport', usd: transport },
    { key: 'activities', usd: activities },
    { key: 'flights', usd: flights },
    { key: 'contingency', usd: contingency },
  ];
  const totalUsd = subtotal + contingency;
  return { lines, totalUsd, perPersonUsd: totalUsd / travellers, perDayUsd: totalUsd / days };
}
