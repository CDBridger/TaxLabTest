import { PERIOD_LABELS, PERIODS } from '../constants';
import type { Period } from '../types/tax';
import styles from './PeriodSelector.module.css';

interface Props {
  value: Period;
  onChange: (period: Period) => void;
}

export function PeriodSelector({ value, onChange }: Props) {
  return (
    <div className={styles.root}>
      <span className={styles.label}>Show as</span>
      <select
        value={value}
        onChange={e => { onChange(e.target.value as Period); }}
        className={styles.select}
      >
        {PERIODS.map(p => (
          <option key={p} value={p}>{PERIOD_LABELS[p]}</option>
        ))}
      </select>
    </div>
  );
}
