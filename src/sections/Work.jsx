import { useCallback, useLayoutEffect, useMemo, useRef, useState } from 'react';
import SectionHeader from '../components/common/SectionHeader.jsx';
import VideoCard from '../components/video/VideoCard.jsx';
import { usePlayer } from '../context/PlayerContext.jsx';
import { SECTIONS } from '../data/site.js';
import { FILTERS, countByFilter, worksForFilter } from '../data/works.js';
import useReducedMotion from '../hooks/useReducedMotion.js';
import styles from './Work.module.css';

const COUNTS = countByFilter();
const EASE_OUT = 'cubic-bezier(.22,1,.36,1)';

/* (03) The Archive — works #04–#20 with a segmented filter. The filtered list is the modal's playlist. */
export default function Work() {
  const copy = SECTIONS.work;
  const { play } = usePlayer();
  const reduced = useReducedMotion();
  const [filter, setFilter] = useState('all'); // selected tab (indicator moves at once)
  const [shown, setShown] = useState('all'); // grid contents (swap after the fade-out)
  const list = useMemo(() => worksForFilter(shown), [shown]);
  const ids = useMemo(() => list.map((w) => w.id), [list]);

  const barRef = useRef(null);
  const indRef = useRef(null);
  const gridRef = useRef(null);
  const fadeRef = useRef(null);
  const swapped = useRef(false);

  /* Sliding indicator: follow the active button (and keep it in view on the phone scroll-row) */
  const moveIndicator = useCallback(() => {
    const bar = barRef.current;
    const btn = bar?.querySelector('[aria-pressed="true"]');
    if (!btn || !indRef.current) return;
    Object.assign(indRef.current.style, {
      left: `${btn.offsetLeft}px`,
      top: `${btn.offsetTop}px`,
      width: `${btn.offsetWidth}px`,
      height: `${btn.offsetHeight}px`,
    });
    if (bar.scrollWidth > bar.clientWidth) {
      const target = btn.offsetLeft - (bar.clientWidth - btn.offsetWidth) / 2;
      bar.scrollTo({ left: target, behavior: reduced ? 'instant' : 'smooth' });
    }
  }, [reduced]);

  useLayoutEffect(() => {
    moveIndicator();
  }, [filter, moveIndicator]);

  useLayoutEffect(() => {
    const bar = barRef.current;
    if (!bar || typeof ResizeObserver === 'undefined') return undefined;
    const ro = new ResizeObserver(() => moveIndicator());
    ro.observe(bar);
    document.fonts?.ready.then(moveIndicator);
    return () => ro.disconnect();
  }, [moveIndicator]);

  /* Fade the grid out, swap the list, then stagger the new cards in */
  const choose = (key) => {
    if (key === filter) return;
    setFilter(key);
    if (reduced || !gridRef.current?.animate) {
      setShown(key);
      return;
    }
    fadeRef.current?.cancel();
    const a = gridRef.current.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, easing: 'ease-out', fill: 'forwards' });
    fadeRef.current = a;
    a.onfinish = () => {
      swapped.current = true;
      setShown(key);
    };
  };

  useLayoutEffect(() => {
    if (!swapped.current) return;
    swapped.current = false;
    fadeRef.current?.cancel();
    fadeRef.current = null;
    [...gridRef.current.children].forEach((el, k) =>
      el.animate(
        [{ opacity: 0, transform: 'translateY(30px) scale(.96)' }, { opacity: 1, transform: 'none' }],
        { duration: 700, delay: k * 60, easing: EASE_OUT, fill: 'backwards' },
      ),
    );
  }, [shown]);

  return (
    <section id="work" className={styles.section} aria-labelledby="work-title">
      <div className="container">
        <SectionHeader n={copy.n} label={copy.label} title={copy.title} lede={copy.lede} titleId="work-title" />

        <div className={styles.filterWrap}>
          <div ref={barRef} className={styles.filters} role="group" aria-label="Filter works">
            <span ref={indRef} className={styles.ind} aria-hidden="true" />
            {FILTERS.map((f) => {
              const on = f.key === filter;
              return (
                <button
                  key={f.key}
                  type="button"
                  className={`${styles.fbtn} ${on ? styles.active : ''}`}
                  aria-pressed={on}
                  aria-controls="work-grid"
                  onClick={() => choose(f.key)}
                >
                  {f.label} <span className={styles.c}>{COUNTS[f.key]}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div ref={gridRef} id="work-grid" className={styles.grid} aria-busy={filter !== shown}>
          {list.map((w) => (
            <VideoCard key={w.id} work={w} onPlay={() => play(w.id, ids)} />
          ))}
        </div>

        <div className={styles.foot}>
          <span aria-live="polite">
            Showing <b>{list.length}</b> reels · {copy.range}
          </span>
          <span className={styles.hint}>{copy.footHint}</span>
        </div>
        <p className={styles.note}>
          <span className={styles.noteMark} aria-hidden="true">✦</span> {copy.specNote}
        </p>
      </div>
    </section>
  );
}
