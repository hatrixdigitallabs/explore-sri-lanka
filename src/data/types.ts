/**
 * Domain model for Phase 1 (static). These shapes are deliberately close to the
 * future API/DB schema (see docs/ARCHITECTURE.md) so the static JSON can later be
 * swapped for a CMS / REST source without touching the UI.
 */

export type Lang = 'en' | 'si' | 'ta';

/** Text with English required and other languages optional (falls back to English). */
export type LocalizedText = { en: string } & Partial<Record<Exclude<Lang, 'en'>, string>>;

export type CategoryId = 'beach' | 'heritage' | 'hills' | 'wildlife' | 'nature' | 'city';

export type Province =
  | 'Western'
  | 'Central'
  | 'Southern'
  | 'Uva'
  | 'Sabaragamuwa'
  | 'North Western'
  | 'North Central'
  | 'Northern'
  | 'Eastern';

/** 1 = January … 12 = December */
export type Month = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

export interface Photo {
  src: string;
  alt: string;
  /** Author / photographer, as required by the licence. */
  credit?: string;
  /** e.g. "CC BY-SA 4.0" */
  license?: string;
  /** Page where the licence and original file can be checked. */
  sourceUrl?: string;
}

/** Typical nightly price for a double room, in USD, from a Booking.com sample. */
export interface StayPrices {
  budget: number; // 20th percentile of all listed stays
  mid: number; // median of all listed stays
  upscale: number; // median of 4–5★ hotels
  sampled: number; // how many listings the figures are based on
  area: string; // the Booking.com search area used
  checked: string; // ISO date the sample was taken
  forDates: string; // stay dates searched (peak season for that region)
}

export interface Attraction {
  name: string;
  type: 'sight' | 'activity' | 'food' | 'viewpoint' | 'experience';
  description: string;
}

export interface Destination {
  id: string; // slug, used in URLs
  name: LocalizedText;
  province: Province;
  categories: CategoryId[]; // first item is the primary category
  tagline: string;
  summary: string;
  description: string[];
  coords: { lat: number; lng: number };
  bestMonths: Month[];
  recommendedDays: number; // typical nights to spend
  popularity: number; // 1–5, editorial
  highlights: string[];
  attractions: Attraction[];
  tips: string[];
  /** Optional real photos. If absent, the UI renders generated scene art. */
  photos?: Photo[];
  /** Accommodation price guide (see data/prices.ts). */
  stay?: StayPrices;
  unesco?: boolean;
}

export interface GuideSection {
  heading: string;
  body: string[];
  list?: string[];
}

export interface Guide {
  id: string;
  title: string;
  summary: string;
  category: 'essentials' | 'culture' | 'food' | 'transport' | 'seasons' | 'safety';
  readMinutes: number;
  updated: string; // ISO date
  sections: GuideSection[];
  relatedDestinations?: string[];
}

export interface ItineraryDay {
  title: string;
  destinationId: string;
  description: string;
  travel?: string;
}

export interface Itinerary {
  id: string;
  title: string;
  summary: string;
  days: ItineraryDay[];
  bestMonths: Month[];
  style: 'classic' | 'beach' | 'culture' | 'adventure' | 'wildlife';
  difficulty: 'easy' | 'moderate' | 'active';
}
