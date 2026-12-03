import { Laurel } from '../components/common/Glyphs.jsx';
import Reveal from '../components/common/Reveal.jsx';
import SectionHeader from '../components/common/SectionHeader.jsx';
import { AWARDS, SECTIONS } from '../data/site.js';
import styles from './Awards.module.css';

/* (06) Awards — the reference's ruled list, with the big "2× Studio of the Year" laurel. */
export default function Awards() {
  const copy = SECTIONS.awards;
  const badge = (
    <Reveal variant="scale" className={styles.bigLaurel}>
      <Laurel />
      <div className={styles.blCenter}>
        <div className={styles.blNum}>{copy.badge.num}</div>
        <div className={styles.blTxt}>
          {copy.badge.text[0]}
          <br />
          {copy.badge.text[1]}
        </div>
      </div>
      <Laurel flip />
    </Reveal>
  );

  return (
    <section id="awards" className={styles.section} aria-labelledby="awards-title">
      <div className="container">
        <SectionHeader n={copy.n} label={copy.label} title={copy.title} aside={badge} titleId="awards-title" />
        <ul className={styles.awards}>
          {AWARDS.map((a, i) => (
            <Reveal as="li" key={a.work} delay={i * 0.05} className={styles.award}>
              <span className={styles.no}>{String(i + 1).padStart(2, '0')}</span>
              <div className={styles.hon}>
                <small>{a.body}</small>
                {a.honour}
              </div>
              <div className={styles.wk}>
                {a.work}
                <span>{a.detail}</span>
              </div>
              <span className={styles.lic} aria-hidden="true">
                <Laurel />
              </span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
