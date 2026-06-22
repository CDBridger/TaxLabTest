// web/src/components/OptionsRow.tsx
import { KIWISAVER_RATES } from '../constants';
import type { KiwiSaverRate } from '../types/tax';

interface Props {
  includeKiwiSaver: boolean;
  kiwiSaverRate: KiwiSaverRate;
  includeAcc: boolean;
  onKiwiSaverToggle: (checked: boolean) => void;
  onKiwiSaverRateChange: (rate: KiwiSaverRate) => void;
  onAccToggle: (checked: boolean) => void;
}

export function OptionsRow({
  includeKiwiSaver, kiwiSaverRate, includeAcc,
  onKiwiSaverToggle, onKiwiSaverRateChange, onAccToggle,
}: Props) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      <div style={{
        background: includeKiwiSaver ? '#1a2540' : '#1f2937',
        border: `1px solid ${includeKiwiSaver ? '#1d4ed8' : '#374151'}`,
        borderRadius: '8px',
        padding: '10px 12px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        transition: 'background 0.15s, border-color 0.15s',
      }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
          <input
            type="checkbox"
            checked={includeKiwiSaver}
            onChange={e => onKiwiSaverToggle(e.target.checked)}
            style={{ accentColor: '#3b82f6', cursor: 'pointer' }}
          />
          <span style={{ color: '#e5e7eb', fontSize: '12px', fontWeight: 500 }}>KiwiSaver</span>
        </label>
        {includeKiwiSaver && (
          <select
            value={kiwiSaverRate}
            onChange={e => onKiwiSaverRateChange(Number(e.target.value) as KiwiSaverRate)}
            style={{
              background: '#1f2937',
              border: '1px solid #374151',
              borderRadius: '6px',
              color: '#e5e7eb',
              fontSize: '12px',
              fontWeight: 600,
              padding: '3px 8px',
              cursor: 'pointer',
              outline: 'none',
            }}
          >
            {KIWISAVER_RATES.map(rate => (
              <option key={rate} value={rate}>
                {(rate * 100).toFixed(0)}%
              </option>
            ))}
          </select>
        )}
      </div>

      <div style={{
        background: includeAcc ? '#1a3a1e' : '#1f2937',
        border: `1px solid ${includeAcc ? '#166534' : '#374151'}`,
        borderRadius: '8px',
        padding: '10px 12px',
        transition: 'background 0.15s, border-color 0.15s',
      }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
          <input
            type="checkbox"
            checked={includeAcc}
            onChange={e => onAccToggle(e.target.checked)}
            style={{ accentColor: '#22c55e', cursor: 'pointer' }}
          />
          <span style={{ color: '#e5e7eb', fontSize: '12px', fontWeight: 500 }}>Include ACC Levy</span>
        </label>
      </div>
    </div>
  );
}
