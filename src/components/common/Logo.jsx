import { STUDIO } from '../../data/site.js';
import { scrollToId } from '../../lib/motion.js';
import styles from './Logo.module.css';

/* Emblem (boat + goldfish) + wordmark. Emblem is inlined (not one <use>) so the fish can animate on hover. */
export default function Logo({ label = `${STUDIO.name} — home`, className = '' }) {
  const onClick = (e) => {
    e.preventDefault();
    scrollToId('top');
  };
  return (
    <a href="#top" className={`${styles.brand} ${className}`} aria-label={label} onClick={onClick}>
      <svg className={styles.emblem} viewBox="0 0 150 100" aria-hidden="true" focusable="false">
        <use href="#boat" x="34" y="0" width="116" height="82" />
        <g className={styles.fish}>
          <use href="#fish" x="0" y="56" width="44" height="32" />
        </g>
      </svg>
      <span className={styles.wordmark}>
        <b>{STUDIO.wordmark}</b>
        <small>{STUDIO.wordmarkSub}</small>
      </span>
    </a>
  );
}
