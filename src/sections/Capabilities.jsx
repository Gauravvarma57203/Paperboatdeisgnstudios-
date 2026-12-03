import Reveal from '../components/common/Reveal.jsx';
import SectionHeader from '../components/common/SectionHeader.jsx';
import { useBrief } from '../context/BriefContext.jsx';
import { CAPABILITIES, SECTIONS } from '../data/site.js';
import useTilt from '../hooks/useTilt.js';
import styles from './Capabilities.module.css';

function Cap({ c }) {
  const { startBrief } = useBrief();
  const glow = useTilt({ tilt: false });
  return (
    <article {...glow} className={`glow ${styles.cap} ${c.isLab ? styles.lab : ''}`}>
      <div className={styles.capTop}>
        <span className={styles.no}>{c.no}</span>
        {c.badge && <span className={styles.badge}>{c.badge}</span>}
      </div>
      {/* Icon markup is static, trusted data from site.js */}
      <svg
        className={styles.ic}
        viewBox="0 0 64 64"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        focusable="false"
        dangerouslySetInnerHTML={{ __html: c.icon }}
      />
      <h3 className={styles.title}>{c.title}</h3>
      <p className={styles.line}>{c.line}</p>
      <ul className={styles.list}>
        {c.items.map((item, i) => (
          <li key={item} style={{ '--i': i }}>{item}</li>
        ))}
      </ul>
      <a
        href="#contact"
        className={styles.cta}
        onClick={(e) => {
          e.preventDefault();
          startBrief(c.briefType);
        }}
      >
        {c.cta} <span aria-hidden="true">→</span>
      </a>
    </article>
  );
}

/* (04) Capabilities — four disciplines; "Start a brief" pre-selects the Contact form's project type. */
export default function Capabilities() {
  const copy = SECTIONS.capabilities;
  return (
    <section id="capabilities" className={styles.section} aria-labelledby="capabilities-title">
      <div className="container">
        <SectionHeader n={copy.n} label={copy.label} title={copy.title} lede={copy.lede} titleId="capabilities-title" />
        <div className={styles.caps}>
          {CAPABILITIES.map((c, i) => (
            <Reveal key={c.no} delay={i * 0.08} className={styles.cell}>
              <Cap c={c} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
