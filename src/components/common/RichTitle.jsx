import styles from './RichTitle.module.css';

/* Renders title parts from site.js: 'plain text' | { em: 'highlight', accent?: 'orange' } */
export default function RichTitle({ parts }) {
  const list = Array.isArray(parts) ? parts : [parts];
  return list.map((p, i) =>
    typeof p === 'string' ? (
      <span key={i}>{p}</span>
    ) : (
      <em key={i} className={p.accent === 'orange' ? styles.orange : styles.blue}>
        {p.em}
      </em>
    ),
  );
}
