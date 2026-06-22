// web/src/components/TaxWidget.tsx
import { useState } from 'react';
import { SalaryInput } from './SalaryInput';
import { OptionsRow } from './OptionsRow';
import { PeriodSelector } from './PeriodSelector';
import { ResultsBreakdown } from './ResultsBreakdown';
import { useTaxCalculation } from '../hooks/useTaxCalculation';
import type { KiwiSaverRate, Period } from '../types/tax';

export function TaxWidget() {
  const [salaryInput, setSalaryInput] = useState('');
  const [includeKiwiSaver, setIncludeKiwiSaver] = useState(false);
  const [kiwiSaverRate, setKiwiSaverRate] = useState<KiwiSaverRate>(0.03);
  const [includeAcc, setIncludeAcc] = useState(false);
  const [period, setPeriod] = useState<Period>('annual');

  const salary = parseFloat(salaryInput);
  const request = salaryInput && !isNaN(salary) && salary > 0
    ? {
        annualSalary: salary,
        includeAcc,
        kiwiSaverRate: includeKiwiSaver ? kiwiSaverRate : null,
      }
    : null;

  const { result, loading, error } = useTaxCalculation(request);

  return (
    <div style={{
      background: '#111827',
      borderRadius: '16px',
      padding: '24px',
      width: '320px',
      boxShadow: '0 0 40px rgba(59,130,246,0.15)',
      border: '1px solid #1f2937',
    }}>
      <div style={{
        fontSize: '11px',
        fontWeight: 700,
        color: '#6b7280',
        letterSpacing: '1px',
        marginBottom: '20px',
        textAlign: 'center',
      }}>
        INCOME TAX CALCULATOR · NZ
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <SalaryInput value={salaryInput} onChange={setSalaryInput} />
        <OptionsRow
          includeKiwiSaver={includeKiwiSaver}
          kiwiSaverRate={kiwiSaverRate}
          includeAcc={includeAcc}
          onKiwiSaverToggle={setIncludeKiwiSaver}
          onKiwiSaverRateChange={setKiwiSaverRate}
          onAccToggle={setIncludeAcc}
        />
      </div>

      {loading && (
        <p style={{ textAlign: 'center', color: '#6b7280', fontSize: '12px', marginTop: '16px' }}>
          Calculating...
        </p>
      )}

      {error && (
        <p style={{ color: '#f87171', fontSize: '12px', marginTop: '16px' }}>
          {error}
        </p>
      )}

      {result && !loading && (
        <div style={{ marginTop: '16px' }}>
          <PeriodSelector value={period} onChange={setPeriod} />
          <div style={{ marginTop: '12px' }}>
            <ResultsBreakdown result={result} period={period} />
          </div>
        </div>
      )}
    </div>
  );
}
