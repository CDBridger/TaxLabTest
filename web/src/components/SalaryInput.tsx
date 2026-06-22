// web/src/components/SalaryInput.tsx
interface Props {
  value: string;
  onChange: (value: string) => void;
}

export function SalaryInput({ value, onChange }: Props) {
  return (
    <div>
      <label style={{ fontSize: '10px', color: '#9ca3af', display: 'block', marginBottom: '4px' }}>
        Annual Salary
      </label>
      <div style={{ position: 'relative' }}>
        <span style={{
          position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)',
          color: '#6b7280', fontSize: '14px', pointerEvents: 'none',
        }}>
          $
        </span>
        <input
          type="number"
          min="0"
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder="0"
          style={{
            width: '100%',
            background: '#1f2937',
            border: '1px solid #374151',
            borderRadius: '8px',
            padding: '8px 12px 8px 26px',
            color: '#e5e7eb',
            fontSize: '14px',
            outline: 'none',
            boxSizing: 'border-box',
          }}
        />
      </div>
    </div>
  );
}
