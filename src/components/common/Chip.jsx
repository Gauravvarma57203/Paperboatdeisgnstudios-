import styles from './Chip.module.css';

/** Small pill with a coloured dot. accent: 'orange' for the orange dot. */
export default function Chip({ accent, children }) {
  return (
    <span className={`${styles.chip} ${accent === 'orange' ? styles.o : ''}`}>
      <i aria-hidden="true" />
      {children}
    </span>
  );
}
