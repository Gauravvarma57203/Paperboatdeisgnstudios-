import { useEffect } from 'react';

/* Deep links (e.g. /#work): the browser tries to jump before React has rendered the
   sections, so re-apply the hash once after mount. */
export default function useInitialHash() {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return undefined;
    const raf = requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'instant', block: 'start' });
    });
    return () => cancelAnimationFrame(raf);
  }, []);
}
