import { useState } from 'react';
import { SalaryInput } from './SalaryInput';
import { OptionsRow } from './OptionsRow';
import { PeriodSelector } from './PeriodSelector';
import { ResultsBreakdown } from './ResultsBreakdown';
import { useTaxCalculation } from '../hooks/useTaxCalculation';
import type { KiwiSaverRate, Period } from '../types/tax';
import styles from './TaxWidget.module.css';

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
    <div className={styles.card}>
      <div className={styles.title}>INCOME TAX CALCULATOR · NZ</div>

      <div className={styles.inputs}>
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

      {loading && <p className={styles.loading}>Calculating...</p>}

      {error && <p className={styles.error}>{error}</p>}

      {result && !loading && (
        <div className={styles.results}>
          <PeriodSelector value={period} onChange={setPeriod} />
          <div className={styles.resultsInner}>
            <ResultsBreakdown result={result} period={period} />
          </div>
        </div>
      )}
    </div>
  );
}
