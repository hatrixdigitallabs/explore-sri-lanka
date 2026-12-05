import type { Month } from '../data/types';

export const MONTHS: Month[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

export const currentMonth = (): Month => (new Date().getMonth() + 1) as Month;

export const isMonth = (n: number): n is Month => Number.isInteger(n) && n >= 1 && n <= 12;
