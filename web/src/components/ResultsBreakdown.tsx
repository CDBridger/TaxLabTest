// web/src/components/ResultsBreakdown.tsx
import type { CSSProperties } from 'react';
import { PERIOD_DIVISORS } from '../types/tax';
import type { TaxCalculationResponse, Period, TaxBand } from '../types/tax';

interface Props {
  result: TaxCalculationResponse;
  period: Period;
}

function fmt(amount: number, divisor: number): string {
  return (amount / divisor).toLocaleString('en-NZ', {
    style: 'currency',
    currency: 'NZD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function bandLabel(band: TaxBand): string {
  const f = (n: number) => n === 0 ? '$0' : `$${(n / 1000).toFixed(0)}k`;
  if (band.to == null) return `${f(band.from)}+ @ ${(band.rate * 100).toFixed(1)}%`;
  return `${f(band.from)} – ${f(band.to)} @ ${(band.rate * 100).toFixed(1)}%`;
}

const row: CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  marginBottom: '6px',
};

export function ResultsBreakdown({ result, period }: Props) {
  const d = PERIOD_DIVISORS[period];
  const activeBands = result.tax.bands.filter(b => b.amount > 0);

  return (
    <div style={{ borderTop: '1px solid #1f2937', paddingTop: '12px' }}>
      <div style={row}>
        <span style={{ color: '#6b7280', fontSize: '12px' }}>Income Tax</span>
        <span style={{ color: '#f87171', fontSize: '12px', fontWeight: 600 }}>
          {fmt(result.tax.total, d)}
        </span>
      </div>

      <div style={{ marginLeft: '12px', marginBottom: '8px' }}>
        {activeBands.map((band, i) => (
          <div key={i} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '3px' }}>
            <span style={{ color: '#4b5563', fontSize: '10px' }}>{bandLabel(band)}</span>
            <span style={{ color: '#6b7280', fontSize: '10px' }}>{fmt(band.amount, d)}</span>
          </div>
        ))}
      </div>

      {result.kiwiSaver != null && (
        <div style={row}>
          <span style={{ color: '#6b7280', fontSize: '12px' }}>KiwiSaver</span>
          <span style={{ color: '#fbbf24', fontSize: '12px', fontWeight: 600 }}>
            {fmt(result.kiwiSaver, d)}
          </span>
        </div>
      )}

      {result.acc != null && (
        <div style={row}>
          <span style={{ color: '#6b7280', fontSize: '12px' }}>ACC Levy</span>
          <span style={{ color: '#fbbf24', fontSize: '12px', fontWeight: 600 }}>
            {fmt(result.acc, d)}
          </span>
        </div>
      )}

      <div style={{ borderTop: '1px solid #1f2937', margin: '10px 0' }} />

      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <span style={{ color: '#f9fafb', fontSize: '13px', fontWeight: 700 }}>Take Home</span>
        <span style={{ color: '#4ade80', fontSize: '13px', fontWeight: 700 }}>
          {fmt(result.netAnnual, d)}
        </span>
      </div>
    </div>
  );
}
