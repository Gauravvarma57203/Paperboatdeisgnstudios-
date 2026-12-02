import { HERO } from '../data/site.js';
import styles from './Hero.module.css';

/* Phase 3 stand-in for the hero (always dark). The full hero — background reel, blobs,
   typed eyebrow, buttons, meta row, waves — is built in Phase 5. */
export default function Hero() {
  return (
    <section id="top" className={`${styles.hero} theme-dark`} aria-label="Paperboat showreel">
      <div className={styles.blob} aria-hidden="true" />
      <div className={`container ${styles.content}`}>
        <h1 className="sr-only">{HERO.srTitle}</h1>
        <p className={styles.eyebrow}>{HERO.eyebrow}</p>
        <p className={styles.lead}>{HERO.lead}</p>
      </div>
    </section>
  );
}
