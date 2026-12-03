import Chip from '../components/common/Chip.jsx';
import { Laurel } from '../components/common/Glyphs.jsx';
import Reveal from '../components/common/Reveal.jsx';
import SectionHeader from '../components/common/SectionHeader.jsx';
import { ABOUT } from '../data/site.js';
import useCountUp from '../hooks/useCountUp.js';
import useTilt from '../hooks/useTilt.js';
import styles from './About.module.css';

function Metric({ m, inView }) {
  const n = useCountUp(m.count, inView);
  const glow = useTilt({ tilt: false });
  const orange = m.accent === 'orange';
  return (
    <div {...glow} className={`glow ${styles.metric} ${orange ? styles.o : ''} ${inView ? styles.in : ''}`}>
      <div className={styles.top}>
        <span>{m.code}</span>
        {m.top === 'laurel' ? (
          <span className={styles.miniLaurel} aria-hidden="true">
            <Laurel />
            <Laurel flip />
          </span>
        ) : (
          <span>{m.top}</span>
        )}
      </div>
      <div>
        {/* Screen readers get the final figure, not the count */}
        <p className={styles.num} aria-label={`${m.count}${m.suffix ?? ''} ${m.unit ?? ''}`.trim()}>
          <span aria-hidden="true">{n}</span>
          {m.suffix && <sup aria-hidden="true">{m.suffix}</sup>}
          {m.unit && <small aria-hidden="true">{m.unit}</small>}
        </p>
        <p className={styles.lbl}>{m.label}</p>
        <p className={styles.sub}>{m.sub}</p>
        {m.ticks && (
          <div className={styles.ticks} aria-hidden="true">
            {Array.from({ length: m.ticks }, (_, i) => (
              <i key={i} style={{ '--d': `${(0.4 + i * 0.025).toFixed(3)}s` }} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* (01) Who We Are — story on the left, four count-up metric tiles on the right. */
export default function About() {
  const [first, ...rest] = ABOUT.paragraphs;
  return (
    <section id="about" className={styles.section} aria-labelledby="about-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <SectionHeader n={ABOUT.n} label={ABOUT.label} title={ABOUT.title} titleId="about-title" />
          <Reveal as="p" delay={0.1} className={styles.dropcap}>{first}</Reveal>
          {rest.map((p, i) => (
            <Reveal as="p" key={i} delay={0.15}>{p}</Reveal>
          ))}
          <Reveal delay={0.2} className={styles.chips}>
            {ABOUT.chips.map((c) => (
              <Chip key={c.text} accent={c.accent}>{c.text}</Chip>
            ))}
          </Reveal>
        </div>

        <div className={styles.bento}>
          {ABOUT.metrics.map((m, i) => (
            <Reveal key={m.code} delay={0.05 + i * 0.07}>
              {(inView) => <Metric m={m} inView={inView} />}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
