import styles from './SalaryInput.module.css';

interface Props {
  value: string;
  onChange: (value: string) => void;
}

export function SalaryInput({ value, onChange }: Props) {
  return (
    <div>
      <label className={styles.label}>Annual Salary</label>
      <div className={styles.wrapper}>
        <span className={styles.prefix}>$</span>
        <input
          type="number"
          min="0"
          value={value}
          onChange={e => { onChange(e.target.value); }}
          placeholder="0"
          className={styles.input}
        />
      </div>
    </div>
  );
}
