import { CONTACT, NAV } from '../../data/site.js';
import useScrollLock from '../../hooks/useScrollLock.js';
import ThemeToggle from '../common/ThemeToggle.jsx';
import styles from './MobileMenu.module.css';

/* Full-screen drop-down menu (< 1080px). Opens with a circular wipe from the burger. */
export default function MobileMenu({ id, open, active, onNavigate }) {
  useScrollLock(open);
  const items = [...NAV.links, { ...NAV.cta }];

  return (
    <nav id={id} className={`${styles.menu} ${open ? styles.open : ''}`} aria-label="Mobile" aria-hidden={!open} inert={!open}>
      <ul>
        {items.map((l, i) => (
          <li key={l.id} style={{ '--i': i }}>
            <a href={`#${l.id}`} onClick={onNavigate(l.id)} className={active === l.id ? styles.active : undefined}>
              <small>{String(i + 1).padStart(2, '0')}</small>
              {l.label}
              {l.count != null && ` (${l.count})`}
            </a>
          </li>
        ))}
      </ul>
      <div className={styles.foot}>
        <p>
          {CONTACT.email} · {CONTACT.phoneDisplay}
        </p>
        <span className={styles.theme}>
          Theme <ThemeToggle />
        </span>
      </div>
    </nav>
  );
}
