import styles from './Spinner.module.css';

/** Spinner inline para estados de carregamento (ex.: dentro de botões). */
export default function Spinner({ label }) {
  return (
    <span className={styles.wrap} role="status" aria-live="polite">
      <span className={styles.spinner} aria-hidden="true" />
      {label && <span>{label}</span>}
    </span>
  );
}
