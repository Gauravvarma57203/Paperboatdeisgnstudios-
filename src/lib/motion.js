/* Small motion helpers shared across components. */

export const EASE_IO = 'cubic-bezier(.65,0,.35,1)';

export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Smooth-scroll to a section id (html has scroll-padding-top for the fixed navbar). */
export function scrollToId(id, { updateHash = true } = {}) {
  // 'instant' (not 'auto') so CSS scroll-behavior: smooth can't override reduced motion
  const behavior = prefersReducedMotion() ? 'instant' : 'smooth';
  if (id === 'top') {
    window.scrollTo({ top: 0, behavior });
  } else {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior, block: 'start' });
  }
  if (updateHash) history.replaceState(null, '', id === 'top' ? location.pathname : `#${id}`);
}
