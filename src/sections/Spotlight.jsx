import { useState } from 'react';
import { Laurel } from '../components/common/Glyphs.jsx';
import Reveal from '../components/common/Reveal.jsx';
import SectionHeader from '../components/common/SectionHeader.jsx';
import SpotArt from '../components/video/SpotArt.jsx';
import { usePlayer } from '../context/PlayerContext.jsx';
import { SECTIONS } from '../data/site.js';
import { SPOTLIGHT_WORKS } from '../data/works.js';
import useInView from '../hooks/useInView.js';
import useTilt from '../hooks/useTilt.js';
import useVimeoMeta from '../hooks/useVimeoMeta.js';
import styles from './Spotlight.module.css';

const IDS = SPOTLIGHT_WORKS.map((w) => w.id);

function SpotCard({ work: w }) {
  const { play } = usePlayer();
  const [nearRef, near] = useInView({ rootMargin: '300px 0px' });
  const meta = useVimeoMeta(w.url, { enabled: near, width: 1280 });
  const [imgOk, setImgOk] = useState(false);
  const tilt = useTilt();

  return (
    <div ref={nearRef} className={styles.cell}>
      <button
        type="button"
        {...tilt}
        className={`${styles.card} ${styles[w.theme] ?? ''}`}
        data-cursor="play"
        aria-label={`Play ${w.title}`}
        onClick={() => play(w.id, IDS)}
      >
        <span className={styles.bg}>
          <SpotArt theme={w.theme} className={styles.art} />
        </span>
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
        <span className={styles.shade} />
        <span className={styles.shine} />

        <span className={styles.inner}>
          <span className={styles.top}>
            <span className={styles.laurel}>
              <Laurel />
              <span className={styles.lt}>
                <b>{w.laurel[0]}</b>
                {w.laurel[1]}
              </span>
              <Laurel flip />
            </span>
          </span>
          <span>
            <span className={styles.tag}>{w.tag}</span>
            <span className={styles.title}>{w.title}</span>
            <span className={styles.desc}>{w.description}</span>
            <span className={styles.play}>
              <span className={styles.pb} aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z" /></svg>
              </span>
              {w.cta}
            </span>
          </span>
        </span>
      </button>
    </div>
  );
}

/* (02) Spotlight — the two festival features (#02, #03), each playing in the shared theatre. */
export default function Spotlight() {
  const copy = SECTIONS.spotlight;
  return (
    <section id="spotlight" className={styles.section} aria-labelledby="spotlight-title">
      <div className="container">
        <SectionHeader n={copy.n} label={copy.label} title={copy.title} lede={copy.lede} titleId="spotlight-title" />
        <div className={styles.grid}>
          {SPOTLIGHT_WORKS.map((w, i) => (
            <Reveal key={w.id} delay={i * 0.12} className={styles.revealCell}>
              <SpotCard work={w} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
