import type { components } from './api.generated';

type S = components['schemas'];

export type TaxBand = Required<S['TaxBand']>;
export type TaxBreakdown = Omit<Required<S['TaxBreakdown']>, 'bands'> & { bands: TaxBand[] };
export type TaxCalculationRequest = Required<S['TaxCalculationRequest']>;
export type TaxCalculationResponse = Omit<Required<S['TaxCalculationResponse']>, 'tax'> & { tax: TaxBreakdown };

export type Period = 'annual' | 'monthly' | 'fortnightly' | 'weekly' | 'hourly';
export type KiwiSaverRate = 0.03 | 0.04 | 0.06 | 0.08 | 0.10;
