import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import Button, { Arrow, PlayIcon } from '../components/common/Button.jsx';
import { Boat } from '../components/common/Glyphs.jsx';
import InkCanvas from '../components/common/InkCanvas.jsx';
import WaterLine from '../components/common/WaterLine.jsx';
import SwimmingFish from '../components/common/SwimmingFish.jsx';
import HeroReel from '../components/video/HeroReel.jsx';
import { usePlayer } from '../context/PlayerContext.jsx';
import { HERO } from '../data/site.js';
import { HERO_WORK } from '../data/works.js';
import useInView from '../hooks/useInView.js';
import useMagnetic from '../hooks/useMagnetic.js';
import useReducedMotion from '../hooks/useReducedMotion.js';
import useVimeoMeta from '../hooks/useVimeoMeta.js';
import { scrollToId } from '../lib/motion.js';
import styles from './Hero.module.css';

const pad = (n) => String(n).padStart(2, '0');

const subscribeVisibility = (cb) => {
  document.addEventListener('visibilitychange', cb);
  return () => document.removeEventListener('visibilitychange', cb);
};
const usePageVisible = () => useSyncExternalStore(subscribeVisibility, () => !document.hidden, () => true);

/* Typewriter for the eyebrow (full text at once with reduced motion) */
function useTyped(text, enabled) {
  const [n, setN] = useState(enabled ? 0 : text.length);
  useEffect(() => {
    if (!enabled) {
      setN(text.length);
      return undefined;
    }
    let i = 0;
    let t;
    const step = () => {
      i += 1;
      setN(i);
      if (i < text.length) t = setTimeout(step, 22 + Math.random() * 30);
    };
    t = setTimeout(step, 400);
    return () => clearTimeout(t);
  }, [text, enabled]);
  return text.slice(0, n);
}

/* Hero (#01): always dark. No headline (design decision) — typed eyebrow, lead, CTAs, meta.
   The background reel fades in only once it is really playing; until then poster + blobs + ink. */
export default function Hero() {
  const { play, isOpen } = usePlayer();
  const reduced = useReducedMotion();
  const pageVisible = usePageVisible();
  const [heroRef, onScreen] = useInView({ once: false });
  const [ready, setReady] = useState(false);
  const [hasVideo, setHasVideo] = useState(false);
  const tcRef = useRef(null);
  const magnetic = useMagnetic();
  const poster = useVimeoMeta(HERO_WORK.url, { width: 1920 })?.thumbnail;
  const typed = useTyped(HERO.eyebrow, !reduced);

  const reelActive = onScreen && !isOpen && pageVisible;

  useEffect(() => {
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
  }, []);

  /* HUD timecode (24 fps), written straight to the DOM; only while visible */
  useEffect(() => {
    if (reduced || !onScreen) return undefined;
    const t0 = performance.now() - (Number(tcRef.current?.dataset.ms) || 0);
    let raf;
    let last = '';
    const tick = (now) => {
      const ms = now - t0;
      const s = ms / 1000;
      const tc = `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(Math.floor(s) % 60)}:${pad(Math.floor((s % 1) * 24))}`;
      if (tc !== last && tcRef.current) {
        tcRef.current.textContent = tc;
        tcRef.current.dataset.ms = String(ms);
        last = tc;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduced, onScreen]);

  const cls = [styles.hero, 'theme-dark', ready ? styles.loaded : '', hasVideo ? styles.hasVideo : ''].join(' ');

  return (
    <section ref={heroRef} id="top" className={cls} aria-label="Paperboat showreel">
      <div className={styles.stage} aria-hidden="true">
        <div className={styles.fallback}>
          {poster && <img className={styles.poster} src={poster} alt="" fetchPriority="high" />}
          <div className={`${styles.blob} ${styles.b1}`} />
          <div className={`${styles.blob} ${styles.b2}`} />
          <div className={`${styles.blob} ${styles.b3}`} />
          <div className={`${styles.blob} ${styles.b4}`} />
          {!reduced && <InkCanvas hostRef={heroRef} running={onScreen && !hasVideo} className={styles.canvas} />}
        </div>
        {!reduced && (
          <div className={styles.video}>
            <HeroReel url={HERO_WORK.url} title={HERO_WORK.title} active={reelActive} onPlaying={() => setHasVideo(true)} />
          </div>
        )}
        <div className={styles.vignette} />
      </div>

      <div className={styles.hud} aria-hidden="true">
        <div className={`container ${styles.hudRow}`}>
          <span className={styles.rec}>
            <i />
            {HERO.hud.reel} · <span ref={tcRef} className={styles.tc}>00:00:00:00</span>
          </span>
          <span className={styles.hideSm}>{HERO.hud.coords}</span>
        </div>
      </div>

      <div className={styles.boat} aria-hidden="true">
        <Boat />
      </div>
      <SwimmingFish top="30%" duration={38} delay={-6} />
      <SwimmingFish reverse top="62%" width={34} duration={52} delay={-20} />

      <div className={`container ${styles.content}`}>
        <h1 className="sr-only">{HERO.srTitle}</h1>
        <p className={styles.eyebrow} aria-label={HERO.eyebrow}>
          <span className={styles.typed} aria-hidden="true">{typed}</span>
        </p>
        <p className={`${styles.lead} ${styles.fadeUp}`} style={{ '--d': '.5s' }}>{HERO.lead}</p>
        <div className={`${styles.ctas} ${styles.fadeUp}`} style={{ '--d': '.65s' }}>
          <Button variant="primary" data-cursor="play" onClick={() => play(HERO_WORK.id)} {...magnetic}>
            <PlayIcon />
            {HERO.primaryCta}
          </Button>
          <Button
            variant="ghost"
            href="#work"
            onClick={(e) => {
              e.preventDefault();
              scrollToId('work');
            }}
            {...magnetic}
          >
            {HERO.secondaryCta} <Arrow>↓</Arrow>
          </Button>
        </div>
        <ul className={`${styles.meta} ${styles.fadeUp}`} style={{ '--d': '.8s' }}>
          {HERO.meta.map((m) => (
            <li key={`${m.b ?? ''}${m.post ?? ''}`}>
              {m.pre && `${m.pre} `}
              {m.b && <b>{m.b}</b>}
              {m.post && ` ${m.post}`}
            </li>
          ))}
        </ul>
      </div>

      <div className={styles.cue} aria-hidden="true">
        <span>Scroll</span>
        <i />
      </div>

      <WaterLine running={onScreen} reduced={reduced} />
    </section>
  );
}
