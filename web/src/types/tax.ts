import type { components } from './api.generated';

type Schemas = components['schemas'];

export type TaxBand = Required<Schemas['TaxBand']>;
export type TaxBreakdown = Omit<Required<Schemas['TaxBreakdown']>, 'bands'> & { bands: TaxBand[] };
export type TaxCalculationRequest = Required<Schemas['TaxCalculationRequest']>;
export type TaxCalculationResponse = Omit<Required<Schemas['TaxCalculationResponse']>, 'tax'> & { tax: TaxBreakdown };

export type Period = 'annual' | 'monthly' | 'fortnightly' | 'weekly' | 'hourly';
export type KiwiSaverRate = 0.03 | 0.04 | 0.06 | 0.08 | 0.10;
