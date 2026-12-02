import { Fish } from './Glyphs.jsx';
import styles from './SwimmingFish.module.css';

/* A goldfish that swims across its (position: relative) parent. Decorative. */
export default function SwimmingFish({ reverse = false, top = '30%', width = 46, duration = 38, delay = 0, className = '' }) {
  return (
    <div
      className={`${styles.swim} ${reverse ? styles.rev : ''} ${className}`}
      style={{ top, width, animationDuration: `${duration}s`, animationDelay: `${delay}s` }}
      aria-hidden="true"
    >
      <Fish className={styles.fish} />
    </div>
  );
}
