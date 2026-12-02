import RichTitle from './RichTitle.jsx';
import styles from './SectionHeader.module.css';

/* Reference-design section header: "(02) LABEL ——" · big title · lede on the right. */
export default function SectionHeader({ n, label, title, lede, aside, titleId }) {
  return (
    <div className={styles.head}>
      <div>
        <p className={styles.label}>
          <span className={styles.n}>({n})</span> {label}
        </p>
        <h2 id={titleId} className={styles.title}>
          <RichTitle parts={title} />
        </h2>
      </div>
      {lede && <p className={styles.lede}>{lede}</p>}
      {aside}
    </div>
  );
}
