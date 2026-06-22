// web/src/types/tax.ts
export interface TaxBand {
  from: number;
  to: number | null;
  rate: number;
  amount: number;
}

export interface TaxBreakdown {
  bands: TaxBand[];
  total: number;
}

export interface TaxCalculationResponse {
  grossAnnual: number;
  tax: TaxBreakdown;
  acc: number | null;
  kiwiSaver: number | null;
  netAnnual: number;
}

export interface TaxCalculationRequest {
  annualSalary: number;
  includeAcc: boolean;
  kiwiSaverRate: number | null;
}

export type Period = 'annual' | 'monthly' | 'fortnightly' | 'weekly' | 'hourly';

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

export const KIWISAVER_RATES = [0.03, 0.04, 0.06, 0.08, 0.10] as const;
export type KiwiSaverRate = typeof KIWISAVER_RATES[number];
