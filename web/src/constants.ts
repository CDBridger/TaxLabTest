import type { Period } from './types/tax';

export const API_URL = (import.meta.env.VITE_API_URL as string | undefined) ?? 'http://localhost:5244';

export const KIWISAVER_RATES = [0.03, 0.04, 0.06, 0.08, 0.10] as const;

export const PERIODS: Period[] = ['annual', 'monthly', 'fortnightly', 'weekly', 'hourly'];

export const PERIOD_DIVISORS: Record<Period, number> = {
  annual:      1,
  monthly:     12,
  fortnightly: 26,
  weekly:      52,
  hourly:      2080,
};

export const PERIOD_LABELS: Record<Period, string> = {
  annual:      'Annual',
  monthly:     'Monthly',
  fortnightly: 'Fortnightly',
  weekly:      'Weekly',
  hourly:      'Hourly',
};
