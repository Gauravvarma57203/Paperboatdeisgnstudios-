import { SOCIAL } from '../../data/site.js';
import styles from './SocialLinks.module.css';

/* 24×24 line icons (stroke = currentColor) */
const ICONS = {
  x: <path d="M4 4h4.2L20 20h-4.2zM19.6 4l-6.4 7M10.8 13L4.4 20" />,
  vimeo: <path d="M3 8.6c1.4-1.2 2.9-2.7 4.2-2.6 1.6.2 1.7 2.3 2.1 4.3.4 2 .8 4.2 1.6 4.2.9 0 2.5-2.5 3-4.2.4-1.7-.3-2.5-1.6-2 .9-2.6 2.8-3.8 4.9-3.6 2.1.2 2.6 2.4 1.8 5.1-1 3.3-5.1 9.4-8 9.4-2.3 0-3-4.7-3.7-7.5-.5-2-.9-2.8-1.8-2.4l-1 .6z" />,
  facebook: <path d="M14 21v-7.6h2.9l.5-3.4H14V7.8c0-1 .4-1.8 1.8-1.8h1.8V3.1a19 19 0 0 0-2.6-.2c-2.7 0-4.4 1.6-4.4 4.6V10H7.7v3.4h2.9V21" />,
  linkedin: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M8 10.5V17M8 7.2v.1M12 17v-6.5M12 13.5c0-1.7 1-3 2.6-3S17 11.6 17 13.3V17" />
    </>
  ),
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.3 6.7v.1" />
    </>
  ),
  youtube: (
    <>
      <rect x="2" y="5" width="20" height="14" rx="4" />
      <path d="M10 9.2l5 2.8-5 2.8z" />
    </>
  ),
};

/** Round icon buttons for the studio's social profiles (from SOCIAL in site.js). */
export default function SocialLinks({ className = '' }) {
  return (
    <ul className={`${styles.list} ${className}`}>
      {SOCIAL.map((s) => {
        const icon = (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
            {ICONS[s.key]}
          </svg>
        );
        return (
          <li key={s.key}>
            {s.url ? (
              <a className={styles.link} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={`Paperboat on ${s.label}`} title={s.label}>
                {icon}
              </a>
            ) : (
              <span className={`${styles.link} ${styles.off}`} aria-label={`${s.label} (coming soon)`} title={`${s.label} — coming soon`} role="img">
                {icon}
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
