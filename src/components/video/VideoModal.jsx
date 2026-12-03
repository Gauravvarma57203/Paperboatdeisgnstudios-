import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { usePlayer } from '../../context/PlayerContext.jsx';
import useReducedMotion from '../../hooks/useReducedMotion.js';
import useScrollLock from '../../hooks/useScrollLock.js';
import useVimeoMeta from '../../hooks/useVimeoMeta.js';
import { getVimeoEmbedUrl, getVimeoPageUrl } from '../../lib/vimeo.js';
import styles from './VideoModal.module.css';

const pad = (n) => String(n).padStart(2, '0');
const FOCUSABLE = 'button:not([disabled]), a[href], iframe, [tabindex]:not([tabindex="-1"])';
const CLOSE_MS = 500; // matches the CSS fade

/* Full-screen dark theatre. The Vimeo iframe exists only while the modal is open. */
export default function VideoModal() {
  const { isOpen, current: w, upNext, position, total, dir, next, prev, close } = usePlayer();
  const reduced = useReducedMotion();
  const rootRef = useRef(null);
  const stageRef = useRef(null);
  const closeRef = useRef(null);
  const lastFocus = useRef(null);
  const touchX = useRef(null);
  const frameRef = useRef(null);
  const lastTab = useRef(0);
  const [mounted, setMounted] = useState(false); // keeps the iframe alive during the fade-out
  const [loaded, setLoaded] = useState(false);

  useScrollLock(isOpen);
  const meta = useVimeoMeta(w?.url, { enabled: mounted });
  const embed = w ? getVimeoEmbedUrl(w.url, { autoplay: 1 }) : null;
  const pageUrl = w ? getVimeoPageUrl(w.url) : null;

  /* Open / close: mount, focus, restore focus, unmount iframe after the fade */
  useEffect(() => {
    if (isOpen) {
      lastFocus.current = document.activeElement;
      setMounted(true);
      const t = setTimeout(() => closeRef.current?.focus({ preventScroll: true }), 60);
      return () => clearTimeout(t);
    }
    lastFocus.current?.focus?.({ preventScroll: true });
    const t = setTimeout(() => setMounted(false), CLOSE_MS);
    return () => clearTimeout(t);
  }, [isOpen]);

  /* New video → show loader again, slide the stage in from the travel direction */
  useLayoutEffect(() => {
    setLoaded(false);
    if (!dir || reduced || !stageRef.current) return;
    stageRef.current.animate(
      [{ opacity: 0, transform: `translateX(${dir * 40}px)` }, { opacity: 1, transform: 'none' }],
      { duration: 600, easing: 'cubic-bezier(.22,1,.36,1)' },
    );
  }, [w?.id, dir, reduced]);

  /* Keyboard: Esc, ← →, and a focus trap on Tab */
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        close();
      } else if (e.key === 'ArrowRight') {
        next();
      } else if (e.key === 'ArrowLeft') {
        prev();
      } else if (e.key === 'Tab') {
        lastTab.current = performance.now();
        const items = [...rootRef.current.querySelectorAll(FOCUSABLE)].filter((x) => x.offsetParent);
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        const inside = rootRef.current.contains(document.activeElement);
        if (e.shiftKey && (document.activeElement === first || !inside)) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && (document.activeElement === last || !inside)) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    /* Clicking the Vimeo player moves focus into its cross-origin iframe, where our keys
       can't be heard. Pull focus straight back so Esc and ← → keep working.
       A keyboard user who Tabs into the player keeps focus there (for Vimeo's own keys). */
    const onBlur = () => {
      setTimeout(() => {
        const a = document.activeElement;
        if (a?.tagName !== 'IFRAME' || !rootRef.current?.contains(a)) return;
        if (performance.now() - lastTab.current < 400) return;
        frameRef.current?.focus({ preventScroll: true });
      }, 0);
    };
    document.addEventListener('keydown', onKey);
    window.addEventListener('blur', onBlur);
    return () => {
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('blur', onBlur);
    };
  }, [isOpen, next, prev, close]);

  const onTouchStart = (e) => {
    touchX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(dx) > 60) (dx < 0 ? next : prev)();
  };

  if (!w) return null;
  const multi = total > 1;

  return (
    <div
      ref={rootRef}
      className={`${styles.lb} theme-dark ${isOpen ? styles.open : ''}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="player-title"
      aria-describedby="player-desc"
      aria-hidden={!isOpen}
      inert={!isOpen}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className={styles.backdrop} onClick={close} aria-hidden="true" />

      <div ref={frameRef} className={styles.frame} tabIndex={-1}>
        <div className={styles.top}>
          <div className={styles.heading}>
            <div className={styles.meta}>
              <span>#{w.index}</span>
              <span className={styles.cat}>{w.tag || w.category}</span>
              {w.isSpec ? <span className={styles.spec}>Spec Work</span> : <span>{w.client}</span>}
            </div>
            <h2 id="player-title" className={styles.title}>{w.title}</h2>
          </div>
          <button ref={closeRef} type="button" className={styles.close} onClick={close} aria-label="Close player">
            <svg width="18" height="18" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M5 5l14 14M19 5L5 19" />
            </svg>
          </button>
        </div>

        <div ref={stageRef} className={styles.stage}>
          {meta?.thumbnail && (
            <img className={`${styles.poster} ${loaded ? styles.posterHidden : ''}`} src={meta.thumbnail} alt="" />
          )}
          {!loaded && embed && (
            <div className={styles.spinner} role="status" aria-label="Loading video">
              <i />
            </div>
          )}
          {mounted && embed && (
            <iframe
              key={w.id}
              src={embed}
              title={w.title}
              allow="autoplay; fullscreen; picture-in-picture; clipboard-write"
              allowFullScreen
              onLoad={() => setLoaded(true)}
            />
          )}
          {!embed && (
            <div className={styles.slate}>
              <p>The screening link for reel #{w.index} isn&apos;t connected yet.</p>
            </div>
          )}
        </div>

        {multi && (
          <>
            <button type="button" className={`${styles.nav} ${styles.prev}`} onClick={prev} aria-label="Previous video">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </button>
            <button type="button" className={`${styles.nav} ${styles.next}`} onClick={next} aria-label="Next video">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </>
        )}

        <p id="player-desc" className={styles.desc}>{w.description}</p>

        <div className={styles.bottom}>
          <span className={styles.count} aria-label={`Video ${position} of ${total}`}>
            <b>{pad(position)}</b> / {pad(total)}
          </span>
          {multi && upNext && (
            <button type="button" className={styles.upNext} onClick={next}>
              Up next · <span>{upNext.title}</span>
            </button>
          )}
          <span className={styles.keys} aria-hidden="true">
            <kbd>←</kbd><kbd>→</kbd> navigate · <kbd>Esc</kbd> close
          </span>
          {pageUrl && (
            <a href={pageUrl} target="_blank" rel="noopener noreferrer" className={styles.vimeo}>
              Open on Vimeo ↗
            </a>
          )}
        </div>
        <div className={styles.bar} aria-hidden="true">
          <i style={{ '--w': `${(position / total) * 100}%` }} />
        </div>
      </div>
    </div>
  );
}
