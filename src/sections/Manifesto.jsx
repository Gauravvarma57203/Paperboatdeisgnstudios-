import { useRef } from 'react';
import { Boat } from '../components/common/Glyphs.jsx';
import { MANIFESTO } from '../data/site.js';
import useReducedMotion from '../hooks/useReducedMotion.js';
import useScroll from '../hooks/useScroll.js';
import styles from './Manifesto.module.css';

/* Split the phrases into words, remembering each word's colour and running index */
const WORDS = MANIFESTO.phrases.flatMap((ph) => ph.t.split(' ').map((w) => ({ w, accent: ph.accent, scatter: ph.scatter })));
const N = WORDS.length;

/* Fixed "random" scatter for the letters of the last word, so renders stay stable */
const scatterOf = (k) => ({
  '--r': `${((k * 47) % 60) - 30}deg`,
  '--dy': `${(((k * 29) % 9) - 3) * 0.1}em`,
  '--dx': `${(((k * 13) % 7) - 3) * 0.06}em`,
});

/**
 * The motto band. The section pins while you scroll through it: words light up one by one,
 * the letters of "differently." tumble into place, and a paper boat sails along underneath.
 * Progress is written to one CSS variable (--p), so scrolling never re-renders React.
 */
export default function Manifesto() {
  const reduced = useReducedMotion();
  const ref = useRef(null);

  useScroll(({ vh }) => {
    const el = ref.current;
    if (!el) return;
    if (reduced) {
      el.style.setProperty('--p', '1');
      return;
    }
    const r = el.getBoundingClientRect();
    const raw = -r.top / Math.max(1, r.height - vh); // 0 → 1 across the pinned stretch
    const p = Math.min(1, Math.max(0, (raw - 0.04) / 0.72)); // finish early, then hold the full line
    el.style.setProperty('--p', p.toFixed(4));
  });

  const sentence = MANIFESTO.phrases.map((ph) => ph.t).join(' ');

  return (
    <section ref={ref} className={`${styles.band} ${reduced ? styles.still : ''}`} style={{ '--n': N }} aria-label={MANIFESTO.label}>
      <div className={styles.stage}>
        <span className={`${styles.glow} ${styles.g1}`} aria-hidden="true" />
        <span className={`${styles.glow} ${styles.g2}`} aria-hidden="true" />

        <div className="container">
          <p className={styles.label}>
            <span aria-hidden="true">✦</span> {MANIFESTO.label}
          </p>

          <p className={styles.line}>
            <span className="sr-only">{sentence}</span>
            <span aria-hidden="true">
              {WORDS.map(({ w, accent, scatter }, i) => (
                <span key={i} className={`${styles.word} ${accent ? styles[accent] : ''}`} style={{ '--i': i }}>
                  {scatter
                    ? [...w].map((ch, k) => (
                        <span key={k} className={styles.ch} style={scatterOf(k)}>
                          {ch}
                        </span>
                      ))
                    : w}
                </span>
              ))}
            </span>
          </p>

          <div className={styles.sea} aria-hidden="true">
            <svg className={styles.wave} viewBox="0 0 1200 24" preserveAspectRatio="none">
              <path d="M0 12 Q 37.5 2 75 12 T 150 12 T 225 12 T 300 12 T 375 12 T 450 12 T 525 12 T 600 12 T 675 12 T 750 12 T 825 12 T 900 12 T 975 12 T 1050 12 T 1125 12 T 1200 12" />
            </svg>
            <span className={styles.wake} />
            <span className={styles.boat}>
              <Boat />
            </span>
          </div>

          <p className={styles.signoff}>— {MANIFESTO.signoff}</p>
        </div>
      </div>
    </section>
  );
}
