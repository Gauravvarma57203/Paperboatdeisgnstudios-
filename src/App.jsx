import styles from './App.module.css';

/* Phase 1 placeholder: proves the build, fonts, tokens and theme work.
   Real sections replace this from Phase 3 onward. */
export default function App() {
  return (
    <main className={`${styles.stage} theme-dark`}>
      <div className={styles.blob} aria-hidden="true" />
      <div className={`container ${styles.content}`}>
        <h1 className={styles.line}>
          We love doing <span className={styles.blue}>different things,</span> and doing things{' '}
          <span className={styles.orange}>differently.</span>
        </h1>
        <p className={styles.lead}>
          From Venice-acclaimed hand-painted cinema to AI-driven brand worlds — 15+ years of visual
          storytelling by Paperboat Design Studios.
        </p>
        <p className={styles.note}>Phase 1 scaffold · Bebas Neue + Inter</p>
      </div>
    </main>
  );
}
