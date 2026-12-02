import styles from './Button.module.css';

/**
 * Pill button from the reference design.
 * variant: 'primary' | 'ghost' | 'wa'   size: 'md' | 'sm'
 * Renders <a> when `href` is given, otherwise <button type="button">.
 */
export default function Button({ variant = 'primary', size = 'md', href, className = '', children, ...rest }) {
  const cls = [styles.btn, styles[variant], size === 'sm' ? styles.sm : '', className].filter(Boolean).join(' ');
  if (href) {
    return (
      <a href={href} className={cls} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" className={cls} {...rest}>
      {children}
    </button>
  );
}

/** Arrow that nudges right on hover. */
export function Arrow({ children = '→' }) {
  return (
    <span className={styles.arr} aria-hidden="true">
      {children}
    </span>
  );
}

/** White circle with a play triangle, for "Watch" buttons. */
export function PlayIcon() {
  return (
    <span className={styles.pi} aria-hidden="true">
      <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
        <path d="M7 4.5v15l13-7.5z" />
      </svg>
    </span>
  );
}
