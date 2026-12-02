import { useId } from 'react';
import useTheme from '../../hooks/useTheme.js';
import btn from './IconButton.module.css';
import styles from './ThemeToggle.module.css';

/* Sun ↔ moon morph. The icon state is driven by [data-theme] in CSS, so it never lags. */
export default function ThemeToggle({ className = '' }) {
  const { theme, toggleTheme } = useTheme();
  const maskId = `moon-${useId().replace(/:/g, '')}`;
  const next = theme === 'dark' ? 'light' : 'dark';

  const onClick = (e) => {
    const b = e.currentTarget.getBoundingClientRect();
    toggleTheme({ x: b.left + b.width / 2, y: b.top + b.height / 2 });
  };

  return (
    <button type="button" className={`${btn.iconBtn} ${styles.tt} ${className}`} onClick={onClick} aria-label={`Switch to ${next} mode`}>
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <mask id={maskId}>
          <rect x="-12" y="-12" width="48" height="48" fill="#fff" />
          <circle className={styles.cut} cx="17" cy="7" r="7" fill="#000" />
        </mask>
        <circle className={styles.core} cx="12" cy="12" r="9" mask={`url(#${maskId})`} />
        <g className={styles.rays} strokeWidth="2" strokeLinecap="round">
          <line x1="12" y1="1" x2="12" y2="3" />
          <line x1="12" y1="21" x2="12" y2="23" />
          <line x1="1" y1="12" x2="3" y2="12" />
          <line x1="21" y1="12" x2="23" y2="12" />
          <line x1="4.2" y1="4.2" x2="5.6" y2="5.6" />
          <line x1="18.4" y1="18.4" x2="19.8" y2="19.8" />
          <line x1="4.2" y1="19.8" x2="5.6" y2="18.4" />
          <line x1="18.4" y1="5.6" x2="19.8" y2="4.2" />
        </g>
      </svg>
    </button>
  );
}
