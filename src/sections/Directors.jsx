import Chip from '../components/common/Chip.jsx';
import Reveal from '../components/common/Reveal.jsx';
import SectionHeader from '../components/common/SectionHeader.jsx';
import { DIRECTORS, SECTIONS } from '../data/site.js';
import styles from './Directors.module.css';

/* Watercolour monogram portrait; a real photo replaces it once `photo` is set in site.js. */
function Portrait({ d, i }) {
  return (
    <div className={styles.portrait}>
      {d.photo ? (
        <img className={styles.photo} src={d.photo} alt={`Portrait of ${d.name}`} loading="lazy" decoding="async" />
      ) : (
        <>
          {d.blobs.map((b, k) => (
            <span
              key={k}
              className={`${styles.pblob} ${k ? styles.b : styles.a}`}
              style={{ width: b.size, height: b.size, background: b.color, ...b.pos }}
              aria-hidden="true"
            />
          ))}
          <span className={styles.mono} aria-hidden="true">{d.initials}</span>
        </>
      )}
      <span className={styles.lbl} aria-hidden="true">Founder · {String(i + 1).padStart(2, '0')}</span>
      <span className={styles.ln} aria-hidden="true" />
    </div>
  );
}

/* (05) Directors — the three founders, in the agreed order (Soumitra → Aashish → Mayank). */
export default function Directors() {
  const copy = SECTIONS.directors;
  return (
    <section id="directors" className={styles.section} aria-labelledby="directors-title">
      <div className="container">
        <SectionHeader n={copy.n} label={copy.label} title={copy.title} lede={copy.lede} titleId="directors-title" />
        <div className={styles.dirs}>
          {DIRECTORS.map((d, i) => (
            <Reveal key={d.name} delay={i * 0.1} className={styles.cell}>
              <article className={styles.dir}>
                <Portrait d={d} i={i} />
                <div className={styles.body}>
                  <p className={styles.role}>{d.role}</p>
                  <h3 className={styles.name}>{d.name}</h3>
                  <p className={styles.bio}>{d.bio}</p>
                  <div className={styles.creds}>
                    {d.creds.map((c) => (
                      <Chip key={c.text} accent={c.accent}>{c.text}</Chip>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
