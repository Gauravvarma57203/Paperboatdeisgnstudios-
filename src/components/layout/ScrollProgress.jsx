import { useRef } from 'react';
import useScroll from '../../hooks/useScroll.js';
import styles from './ScrollProgress.module.css';

/* Thin blue → orange line under the navbar showing how far down the page you are. */
export default function ScrollProgress() {
  const ref = useRef(null);
  useScroll(({ progress }) => {
    ref.current?.style.setProperty('--p', progress.toFixed(4));
  });
  return <div ref={ref} className={styles.bar} aria-hidden="true" />;
}
