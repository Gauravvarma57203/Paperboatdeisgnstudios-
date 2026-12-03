import useReducedMotion from './useReducedMotion.js';

/**
 * Magnetic hover (reference ".magnetic"): the element leans toward the mouse.
 * Spread the returned handlers onto the element. Off for touch and reduced motion.
 */
export default function useMagnetic({ x = 0.22, y = 0.3 } = {}) {
  const reduced = useReducedMotion();
  if (reduced) return {};
  return {
    onPointerMove(e) {
      if (e.pointerType !== 'mouse') return;
      const el = e.currentTarget;
      const r = el.getBoundingClientRect();
      el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * x}px, ${(e.clientY - r.top - r.height / 2) * y}px)`;
    },
    onPointerLeave(e) {
      e.currentTarget.style.transform = '';
    },
  };
}
