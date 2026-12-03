import { useEffect, useRef, useState } from 'react';
import { NAV } from '../../data/site.js';
import useActiveSection from '../../hooks/useActiveSection.js';
import useScroll from '../../hooks/useScroll.js';
import { scrollToId } from '../../lib/motion.js';
import Button, { Arrow } from '../common/Button.jsx';
import Logo from '../common/Logo.jsx';
import ThemeToggle from '../common/ThemeToggle.jsx';
import btn from '../common/IconButton.module.css';
import MobileMenu from './MobileMenu.jsx';
import ScrollProgress from './ScrollProgress.jsx';
import styles from './Navbar.module.css';

const SECTION_IDS = ['top', ...NAV.links.map((l) => l.id), NAV.cta.id];
const DESKTOP_QUERY = '(min-width: 1081px)';

/* Fixed, always-visible glass navbar: logo · centred links · theme + Contact Us (+ burger < 1080px). */
export default function Navbar() {
  const headerRef = useRef(null);
  const burgerRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useActiveSection(SECTION_IDS);

  // Slightly denser glass once the page has scrolled (never hides).
  useScroll(({ y }) => {
    headerRef.current?.classList.toggle(styles.scrolled, y > 40);
  });

  // While the mobile menu is open, everything except the header and the menu is inert,
  // so Tab can't wander into the hidden page behind it.
  useEffect(() => {
    if (!menuOpen) return undefined;
    const header = headerRef.current;
    const menu = document.getElementById('mobile-menu');
    const others = [...(header?.parentElement?.children ?? [])].filter(
      (el) => el !== header && el !== menu && !el.hasAttribute('inert'),
    );
    others.forEach((el) => el.setAttribute('inert', ''));
    return () => others.forEach((el) => el.removeAttribute('inert'));
  }, [menuOpen]);

  // Close the mobile menu on Esc (focus returns to the burger) or past the breakpoint.
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      setMenuOpen(false);
      burgerRef.current?.focus();
    };
    const mq = window.matchMedia(DESKTOP_QUERY);
    const onMq = (e) => e.matches && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    mq.addEventListener('change', onMq);
    return () => {
      window.removeEventListener('keydown', onKey);
      mq.removeEventListener('change', onMq);
    };
  }, [menuOpen]);

  const go = (id) => (e) => {
    e.preventDefault();
    if (menuOpen) {
      setMenuOpen(false);
      // wait one frame so the scroll lock is released before scrolling
      requestAnimationFrame(() => requestAnimationFrame(() => scrollToId(id)));
    } else {
      scrollToId(id);
    }
  };

  return (
    <>
      <header ref={headerRef} className={`${styles.hdr} ${menuOpen ? styles.menuOpen : ''}`}>
        <div className={`container ${styles.inner}`}>
          <Logo className={styles.logo} />

          <nav className={styles.nav} aria-label="Primary">
            {NAV.links.map((l) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                onClick={go(l.id)}
                className={active === l.id ? styles.active : undefined}
                aria-current={active === l.id ? 'true' : undefined}
              >
                {l.label}
                {l.count != null && <sup>({l.count})</sup>}
              </a>
            ))}
          </nav>

          <div className={styles.actions}>
            <ThemeToggle className={styles.barToggle} />
            <Button href={`#${NAV.cta.id}`} size="sm" className={styles.cta} onClick={go(NAV.cta.id)}>
              {NAV.cta.label} <Arrow />
            </Button>
            <button
              ref={burgerRef}
              type="button"
              className={`${btn.iconBtn} ${styles.burger}`}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((o) => !o)}
            >
              <span>
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>
        <ScrollProgress />
      </header>

      <MobileMenu id="mobile-menu" open={menuOpen} active={active} onNavigate={go} />
    </>
  );
}
