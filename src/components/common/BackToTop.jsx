import { useRef } from 'react';
import useScroll from '../../hooks/useScroll.js';
import { scrollToId } from '../../lib/motion.js';
import { Boat } from './Glyphs.jsx';
import styles from './BackToTop.module.css';

/* Bottom-right button with a scroll-progress ring; appears after ~80% of a screen. */
export default function BackToTop() {
  const ref = useRef(null);
  useScroll(({ y, progress, vh }) => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--p', progress.toFixed(4));
    const show = y > vh * 0.8;
    el.classList.toggle(styles.show, show);
    el.tabIndex = show ? 0 : -1;
  });

  return (
    <button ref={ref} type="button" className={styles.totop} aria-label="Back to top" tabIndex={-1} onClick={() => scrollToId('top')}>
      <svg className={styles.ring} viewBox="0 0 58 58" aria-hidden="true">
        <circle cx="29" cy="29" r="27" />
      </svg>
      <Boat className={styles.boat} />
    </button>
  );
}
