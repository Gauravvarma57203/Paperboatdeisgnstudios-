import SectionHeader from '../components/common/SectionHeader.jsx';
import styles from './SectionPlaceholder.module.css';

/* Temporary section shell with the right id + header, so nav links and the active
   highlight work. Each one is replaced by its real section in Phases 4–7. */
export default function SectionPlaceholder({ id, header, alt = false, phase }) {
  return (
    <section id={id} className={`${styles.section} ${alt ? styles.alt : ''}`} aria-labelledby={`${id}-title`}>
      <div className="container">
        <SectionHeader {...header} titleId={`${id}-title`} />
        <div className={styles.slot}>Content arrives in Phase {phase}</div>
      </div>
    </section>
  );
}
