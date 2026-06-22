import { KIWISAVER_RATES } from '../constants';
import type { KiwiSaverRate } from '../types/tax';
import styles from './OptionsRow.module.css';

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
    <div className={styles.root}>
      <div
        className={styles.optionRow}
        data-active={includeKiwiSaver ? 'kiwisaver' : undefined}
      >
        <label className={styles.checkLabel}>
          <input
            type="checkbox"
            checked={includeKiwiSaver}
            onChange={e => { onKiwiSaverToggle(e.target.checked); }}
            className={styles.kiwiSaverCheckbox}
          />
          <span className={styles.checkText}>KiwiSaver</span>
        </label>
        {includeKiwiSaver && (
          <select
            value={kiwiSaverRate}
            onChange={e => { onKiwiSaverRateChange(Number(e.target.value) as KiwiSaverRate); }}
            className={styles.rateSelect}
          >
            {KIWISAVER_RATES.map(rate => (
              <option key={rate} value={rate}>
                {(rate * 100).toFixed(0)}%
              </option>
            ))}
          </select>
        )}
      </div>

      <div
        className={styles.optionRow}
        data-active={includeAcc ? 'acc' : undefined}
      >
        <label className={styles.checkLabel}>
          <input
            type="checkbox"
            checked={includeAcc}
            onChange={e => { onAccToggle(e.target.checked); }}
            className={styles.accCheckbox}
          />
          <span className={styles.checkText}>Include ACC Levy</span>
        </label>
      </div>
    </div>
  );
}
