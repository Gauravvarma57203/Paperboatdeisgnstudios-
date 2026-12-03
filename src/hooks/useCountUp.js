import { useEffect, useState } from 'react';
import useReducedMotion from './useReducedMotion.js';

/** Counts from 0 to `to` (expo ease-out, 1.8 s) once `active` turns true. */
export default function useCountUp(to, active, duration = 1800) {
  const reduced = useReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return undefined;
    if (reduced) {
      setValue(to);
      return undefined;
    }
    let raf;
    const t0 = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - t0) / duration);
      setValue(p < 1 ? Math.round(to * (1 - 2 ** (-10 * p))) : to);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to, active, duration, reduced]);

  return value;
}
