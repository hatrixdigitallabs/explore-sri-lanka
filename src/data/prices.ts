import type { StayPrices } from './types';

/**
 * Accommodation price guide, sampled from Booking.com search results.
 *
 * Method: search the area for 2 adults, 1 night, in USD, on a peak-season date for that
 * region (10–11 Feb 2027 for the west/south/hills/north; 14–15 Jul 2027 for the east
 * coast). Load ~100 listings where available, then take:
 *   budget  = 20th percentile of all listings
 *   mid     = median of all listings
 *   upscale = median of 4–5★ hotels (Booking.com's star filter)
 * Some listings already include taxes; others add 20–30% (VAT, service charge) at
 * checkout. Prices move with dates and demand, so treat these as a guide and re-sample
 * each season.
 */
const FEB = '10–11 Feb 2027';
const JUL = '14–15 Jul 2027';
const CHECKED = '2026-12-05';

const p = (budget: number, mid: number, upscale: number, sampled: number, area: string, forDates = FEB): StayPrices => ({
  budget,
  mid,
  upscale,
  sampled,
  area,
  checked: CHECKED,
  forDates,
});

export const STAY_PRICES: Record<string, StayPrices> = {
  sigiriya: p(27, 54, 68, 99, 'Sigiriya'),
  kandy: p(28, 53, 91, 98, 'Kandy'),
  ella: p(32, 56, 85, 99, 'Ella'),
  'nuwara-eliya': p(32, 54, 115, 39, 'Nuwara Eliya'),
  galle: p(27, 48, 105, 40, 'Galle'),
  mirissa: p(28, 54, 113, 39, 'Mirissa'),
  yala: p(20, 37, 65, 80, 'Tissamaharama (Yala gateway)'),
  udawalawe: p(27, 37, 50, 20, 'Udawalawe'),
  anuradhapura: p(16, 27, 40, 100, 'Anuradhapura'),
  polonnaruwa: p(13, 20, 27, 92, 'Polonnaruwa'),
  dambulla: p(16, 27, 68, 100, 'Dambulla'),
  trincomalee: p(23, 41, 170, 100, 'Trincomalee', JUL),
  'arugam-bay': p(29, 56, 135, 99, 'Arugam Bay', JUL),
  jaffna: p(14, 26, 90, 80, 'Jaffna'),
  'adams-peak': p(16, 26, 43, 100, 'Maskeliya / Hatton area'),
  'horton-plains': p(23, 50, 103, 99, 'Ohiya & surrounding hills'),
  colombo: p(41, 66, 91, 98, 'Colombo'),
  sinharaja: p(20, 30, 30, 78, 'Deniyaya (Sinharaja south)'),
  bentota: p(30, 78, 128, 79, 'Bentota'),
  pasikudah: p(20, 50, 128, 35, 'Pasikudah', JUL),
};

const values = Object.values(STAY_PRICES);
const avg = (k: 'budget' | 'mid' | 'upscale') => Math.round(values.reduce((s, v) => s + v[k], 0) / values.length);

/** Island-wide averages of the figures above, used as budget-calculator defaults. */
export const ISLAND_AVERAGE = { budget: avg('budget'), mid: avg('mid'), upscale: avg('upscale') };
