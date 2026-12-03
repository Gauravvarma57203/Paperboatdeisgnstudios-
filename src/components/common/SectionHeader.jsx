import Reveal from './Reveal.jsx';
import RichTitle from './RichTitle.jsx';
import styles from './SectionHeader.module.css';

/* Reference-design section header: "(02) LABEL ——" · big title · lede on the right.
   Each part has the reference's scroll-in entrance (label rises, title wipes up, lede follows). */
export default function SectionHeader({ n, label, title, lede, aside, titleId }) {
  return (
    <div className={styles.head}>
      <div>
        <Reveal as="p" className={styles.label}>
          <span className={styles.n}>({n})</span> {label}
        </Reveal>
        <Reveal as="h2" variant="clip" id={titleId} className={styles.title}>
          <RichTitle parts={title} />
        </Reveal>
      </div>
      {lede && (
        <Reveal as="p" delay={0.1} className={styles.lede}>
          {lede}
        </Reveal>
      )}
      {aside}
    </div>
  );
}
