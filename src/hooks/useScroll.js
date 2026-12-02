import { useEffect, useRef } from 'react';

/**
 * Calls onFrame({ y, progress, vh }) at most once per animation frame while the page
 * scrolls or resizes (and once on mount). Use it to write CSS variables / classes via refs
 * so scrolling never re-renders React.
 */
export default function useScroll(onFrame) {
  const cb = useRef(onFrame);
  useEffect(() => {
    cb.current = onFrame;
  });

  useEffect(() => {
    let ticking = false;
    const run = () => {
      ticking = false;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      cb.current({ y, progress: max > 0 ? Math.min(1, Math.max(0, y / max)) : 0, vh: window.innerHeight });
    };
    const schedule = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(run);
      }
    };
    run();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);
}
