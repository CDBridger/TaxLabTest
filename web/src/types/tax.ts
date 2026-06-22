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
export type KiwiSaverRate = 0.03 | 0.04 | 0.06 | 0.08 | 0.10;
