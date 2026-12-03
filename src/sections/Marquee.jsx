import { Boat, Fish } from '../components/common/Glyphs.jsx';
import { MARQUEE } from '../data/site.js';
import styles from './Marquee.module.css';

/* Client marquee: two rows drifting in opposite directions, paused on hover.
   Each row holds its list twice so sliding by -50% loops without a seam. */
export default function Marquee() {
  const row1 = MARQUEE.clients.map((name, i) => (
    <span key={name} className={styles.item}>
      {name}
      {i % 2 ? <Boat className={styles.boat} /> : <Fish className={styles.fish} />}
    </span>
  ));
  const row2 = MARQUEE.secondRow.map((s) => (
    <span key={s} className={styles.item}>
      {s}
      <span className={styles.star} aria-hidden="true">✦</span>
    </span>
  ));

  return (
    <section className={styles.marquee} aria-label={MARQUEE.label}>
      <p className={styles.label}>{MARQUEE.label}</p>
      {/* Screen readers get the list once; the moving rows are decorative */}
      <ul className="sr-only">
        {MARQUEE.clients.map((c) => <li key={c}>{c}</li>)}
      </ul>
      <div className={styles.row} aria-hidden="true">
        {row1}
        {row1}
      </div>
      <div className={`${styles.row} ${styles.r2}`} aria-hidden="true">
        {row2}
        {row2}
      </div>
    </section>
  );
}
