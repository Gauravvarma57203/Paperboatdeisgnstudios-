import Chip from '../components/common/Chip.jsx';
import Reveal from '../components/common/Reveal.jsx';
import SectionHeader from '../components/common/SectionHeader.jsx';
import { DIRECTORS, SECTIONS } from '../data/site.js';
import styles from './Directors.module.css';

/* The director's photo, shown as-is and cropped to the card. Without a photo: watercolour monogram. */
function Portrait({ d }) {
  if (d.photo) {
    return (
      <div className={styles.portrait}>
        <img
          className={styles.photo}
          src={d.photo}
          alt={`Portrait of ${d.name}`}
          width="900"
          height="880"
          loading="lazy"
          decoding="async"
        />
      </div>
    );
  }
  return (
    <div className={styles.portrait}>
      {d.blobs.map((b, k) => (
        <span
          key={k}
          className={`${styles.pblob} ${k ? styles.b : styles.a}`}
          style={{ width: b.size, height: b.size, background: b.color, ...b.pos }}
          aria-hidden="true"
        />
      ))}
      <span className={styles.mono} aria-hidden="true">{d.initials}</span>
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
                <Portrait d={d} />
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
