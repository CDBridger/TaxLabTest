// web/src/components/PeriodSelector.tsx
import { PERIOD_LABELS, PERIODS } from '../constants';
import type { Period } from '../types/tax';

interface Props {
  value: Period;
  onChange: (period: Period) => void;
}

export function PeriodSelector({ value, onChange }: Props) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <span style={{ color: '#9ca3af', fontSize: '11px', fontWeight: 500 }}>Show as</span>
      <select
        value={value}
        onChange={e => onChange(e.target.value as Period)}
        style={{
          background: '#1f2937',
          border: '1px solid #374151',
          borderRadius: '6px',
          color: '#e5e7eb',
          fontSize: '11px',
          fontWeight: 600,
          padding: '4px 10px',
          cursor: 'pointer',
          outline: 'none',
        }}
      >
        {PERIODS.map(p => (
          <option key={p} value={p}>{PERIOD_LABELS[p]}</option>
        ))}
      </select>
    </div>
  );
}
