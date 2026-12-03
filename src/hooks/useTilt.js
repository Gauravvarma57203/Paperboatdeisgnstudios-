import { useCallback, useRef } from 'react';
import useReducedMotion from './useReducedMotion.js';

/**
 * Pointer-follow surface (mouse only). Always writes --mx / --my (as %) for shine/glow
 * gradients; with `tilt` it also rotates the element in 3D (skipped with reduced motion).
 * Spread the result on the element: <div {...useTilt()} />.
 */
export default function useTilt({ tilt = true, max = 7 } = {}) {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  const onPointerMove = useCallback(
    (e) => {
      const el = ref.current;
      if (!el || e.pointerType !== 'mouse') return;
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      el.style.setProperty('--mx', `${px * 100}%`);
      el.style.setProperty('--my', `${py * 100}%`);
      if (tilt && !reduced) {
        el.style.transform = `perspective(1100px) rotateY(${(px - 0.5) * max}deg) rotateX(${(0.5 - py) * max}deg)`;
      }
    },
    [tilt, max, reduced],
  );

  const onPointerLeave = useCallback(() => {
    if (tilt && ref.current) ref.current.style.transform = '';
  }, [tilt]);

  return { ref, onPointerMove, onPointerLeave };
}
