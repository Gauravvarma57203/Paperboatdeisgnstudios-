/* =========================================================
   VIMEO helpers — pure ESM (works in the browser and in Node).
   Accepts:
     https://vimeo.com/123456789
     https://vimeo.com/123456789/abcdef1234          (unlisted → privacy hash)
     https://player.vimeo.com/video/123456789?h=abcdef1234
   Tracking params like ?share=copy are ignored.
   ========================================================= */

const DEFAULT_EMBED = {
  title: 0,
  byline: 0,
  portrait: 0,
  dnt: 1,
  color: '1BA1D2',
  autoplay: 1,
  playsinline: 1,
};

/** Hero background reel: muted, looping, no controls. */
export const BACKGROUND_EMBED = { background: 1, autoplay: 1, loop: 1, muted: 1, autopause: 0 };

/** @returns {{ id: string, hash: string | null } | null} */
export function parseVimeo(url) {
  if (!url || typeof url !== 'string') return null;
  let u;
  try {
    u = new URL(url.trim());
  } catch {
    return null;
  }
  if (!/(^|\.)vimeo\.com$/i.test(u.hostname)) return null;

  const parts = u.pathname.split('/').filter(Boolean);
  let id = null;
  let hash = u.searchParams.get('h');

  const vi = parts.indexOf('video'); // player.vimeo.com/video/ID
  if (vi > -1) {
    id = parts[vi + 1];
  } else {
    const i = parts.findIndex((p) => /^\d+$/.test(p)); // vimeo.com/ID[/HASH]
    if (i > -1) {
      id = parts[i];
      if (!hash && parts[i + 1] && /^[a-z0-9]+$/i.test(parts[i + 1])) hash = parts[i + 1];
    }
  }
  if (!id || !/^\d+$/.test(id)) return null;
  return { id, hash: hash || null };
}

/** Clean public page URL, e.g. https://vimeo.com/ID/HASH (used for oEmbed + "Open on Vimeo"). */
export function getVimeoPageUrl(url) {
  const v = parseVimeo(url);
  if (!v) return null;
  return `https://vimeo.com/${v.id}${v.hash ? `/${v.hash}` : ''}`;
}

/** Player embed URL. The privacy hash MUST travel as ?h= or unlisted videos won't play. */
export function getVimeoEmbedUrl(url, options = {}) {
  const v = parseVimeo(url);
  if (!v) return null;
  const p = new URLSearchParams();
  if (v.hash) p.set('h', v.hash);
  const opts = { ...DEFAULT_EMBED, ...options };
  for (const [k, val] of Object.entries(opts)) {
    if (val !== undefined && val !== null) p.set(k, String(val));
  }
  return `https://player.vimeo.com/video/${v.id}?${p.toString()}`;
}

/* ---------- oEmbed metadata (thumbnail + duration) ---------- */
const memCache = new Map();
const STORE_PREFIX = 'pb-vimeo:';

function readStore(key) {
  try {
    const raw = globalThis.sessionStorage?.getItem(STORE_PREFIX + key);
    return raw ? JSON.parse(raw) : undefined;
  } catch {
    return undefined;
  }
}
function writeStore(key, value) {
  try {
    globalThis.sessionStorage?.setItem(STORE_PREFIX + key, JSON.stringify(value));
  } catch {
    /* private mode / quota — ignore */
  }
}

/**
 * Fetch thumbnail + duration via Vimeo oEmbed. Cached in memory and sessionStorage.
 * @returns {Promise<{ thumbnail: string | null, duration: number | null, width?: number, height?: number } | null>}
 */
export function getVimeoMeta(url, { width = 1280 } = {}) {
  const page = getVimeoPageUrl(url);
  if (!page) return Promise.resolve(null);
  const key = `${page}@${width}`;
  if (memCache.has(key)) return memCache.get(key);

  const stored = readStore(key);
  if (stored !== undefined) {
    const p = Promise.resolve(stored);
    memCache.set(key, p);
    return p;
  }

  const endpoint = `https://vimeo.com/api/oembed.json?url=${encodeURIComponent(page)}&width=${width}`;
  const p = fetch(endpoint)
    .then((r) => (r.ok ? r.json() : null))
    .then((d) => {
      const meta = d
        ? { thumbnail: d.thumbnail_url || null, duration: d.duration ?? null, width: d.width, height: d.height }
        : null;
      if (meta) writeStore(key, meta); // don't cache failures, so a later visit can retry
      return meta;
    })
    .catch(() => null);

  memCache.set(key, p);
  return p;
}

/** 95 → "1:35", 3725 → "1:02:05" */
export function formatDuration(sec) {
  if (sec == null || !Number.isFinite(Number(sec))) return '';
  const s = Math.max(0, Math.round(Number(sec)));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = String(s % 60).padStart(2, '0');
  return h ? `${h}:${String(m).padStart(2, '0')}:${r}` : `${m}:${r}`;
}
