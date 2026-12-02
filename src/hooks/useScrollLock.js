import { useEffect } from 'react';

/** Locks page scroll while `locked` is true, padding for the scrollbar so nothing jumps. */
export default function useScrollLock(locked) {
  useEffect(() => {
    if (!locked) return undefined;
    const body = document.body;
    const gap = window.innerWidth - document.documentElement.clientWidth;
    body.style.paddingRight = gap > 0 ? `${gap}px` : '';
    body.classList.add('is-locked');
    return () => {
      body.classList.remove('is-locked');
      body.style.paddingRight = '';
    };
  }, [locked]);
}
