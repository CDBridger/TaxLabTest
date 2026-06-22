import { PERIOD_DIVISORS } from '../constants';
import type { TaxCalculationResponse, Period, TaxBand } from '../types/tax';
import styles from './ResultsBreakdown.module.css';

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

export function ResultsBreakdown({ result, period }: Props) {
  const d = PERIOD_DIVISORS[period];
  const activeBands = result.tax.bands.filter(b => b.amount > 0);

  return (
    <div className={styles.root}>
      <div className={styles.row}>
        <span className={styles.rowLabel}>Income Tax</span>
        <span className={styles.taxAmount}>{fmt(result.tax.total, d)}</span>
      </div>

      <div className={styles.bands}>
        {activeBands.map((band) => (
          <div key={band.from} className={styles.bandRow}>
            <span className={styles.bandLabel}>{bandLabel(band)}</span>
            <span className={styles.bandAmount}>{fmt(band.amount, d)}</span>
          </div>
        ))}
      </div>

      {result.kiwiSaver != null && (
        <div className={styles.row}>
          <span className={styles.rowLabel}>KiwiSaver</span>
          <span className={styles.deductionAmount}>{fmt(result.kiwiSaver, d)}</span>
        </div>
      )}

      {result.acc != null && (
        <div className={styles.row}>
          <span className={styles.rowLabel}>ACC Levy</span>
          <span className={styles.deductionAmount}>{fmt(result.acc, d)}</span>
        </div>
      )}

      <div className={styles.divider} />

      <div className={styles.takeHomeRow}>
        <span className={styles.takeHomeLabel}>Take Home</span>
        <span className={styles.takeHomeAmount}>{fmt(result.netAnnual, d)}</span>
      </div>
    </div>
  );
}
