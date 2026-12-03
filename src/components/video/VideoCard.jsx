import { useState } from 'react';
import useInView from '../../hooks/useInView.js';
import useTilt from '../../hooks/useTilt.js';
import useVimeoMeta from '../../hooks/useVimeoMeta.js';
import { formatDuration } from '../../lib/vimeo.js';
import WorkGlyph from './WorkGlyph.jsx';
import styles from './VideoCard.module.css';

/* Watercolour fallback hues per category (from the reference design) */
const HUES = { animation: [196, 18, 40], brand: [205, 12, 190], 'ai-films': [250, 196, 320], 'ai-product': [186, 22, 210], showreels: [200, 14, 230] };

/* One archive card. No iframe here — clicking calls onPlay, which opens the shared modal. */
export default function VideoCard({ work: w, onPlay }) {
  const [ref, near] = useInView({ rootMargin: '300px 0px' });
  const meta = useVimeoMeta(w.url, { enabled: near, width: 960 });
  const [imgOk, setImgOk] = useState(false);
  const tilt = useTilt(); // 3D tilt + cursor shine (mouse only, no tilt with reduced motion)

  const base = HUES[w.cat] || [200, 15, 220];
  const j = ((w.id * 37) % 34) - 17;
  const hues = { '--h1': base[0] + j, '--h2': base[1] + j, '--h3': base[2] - j };
  const duration = formatDuration(meta?.duration);

  return (
    <article ref={ref} className={styles.card} data-id={w.id} onClick={onPlay}>
      <button
        {...tilt}
        type="button"
        className={styles.media}
        style={hues}
        data-cursor="play"
        aria-label={`Play ${w.title}${duration ? `, ${duration}` : ''}`}
        onClick={(e) => {
          e.stopPropagation();
          onPlay();
        }}
      >
        <span className={styles.bg} />
        {meta?.thumbnail && (
          <img
            className={`${styles.thumb} ${imgOk ? styles.ok : ''}`}
            src={meta.thumbnail}
            alt=""
            loading="lazy"
            decoding="async"
            onLoad={() => setImgOk(true)}
          />
        )}
        {!imgOk && <WorkGlyph cat={w.cat} className={styles.glyph} />}
        <span className={styles.shine} />
        {w.isSpec && <span className={styles.spec}>Spec Work</span>}
        <span className={styles.play} aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z" /></svg>
        </span>
        {duration && <span className={styles.dur} aria-hidden="true">{duration}</span>}
      </button>

      <div className={styles.info}>
        <div className={styles.row}>
          <span className={styles.cat}>{w.category}</span>
          <span className={styles.client}>{w.client}</span>
        </div>
        <h3 className={styles.title}>{w.title}</h3>
        <p className={styles.desc}>{w.description}</p>
        <span className={styles.watch} aria-hidden="true">
          Watch film <span className={styles.chev}>›</span>
        </span>
      </div>
    </article>
  );
}
