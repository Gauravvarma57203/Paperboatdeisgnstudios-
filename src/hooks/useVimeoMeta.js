import { useEffect, useState } from 'react';
import { getVimeoMeta } from '../lib/vimeo.js';

/**
 * Thumbnail + duration for a Vimeo URL (oEmbed, cached in sessionStorage).
 * Fetches only while `enabled` is true — pass the card's in-view flag.
 * @returns {{ thumbnail: string | null, duration: number | null } | null}
 */
export default function useVimeoMeta(url, { enabled = true, width = 960 } = {}) {
  const [meta, setMeta] = useState(null);

  useEffect(() => {
    if (!enabled || !url) return undefined;
    let alive = true;
    getVimeoMeta(url, { width }).then((m) => {
      if (alive) setMeta(m);
    });
    return () => {
      alive = false;
    };
  }, [url, enabled, width]);

  return meta;
}
