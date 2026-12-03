import { useEffect, useMemo, useRef } from 'react';
import { BACKGROUND_EMBED, getVimeoEmbedUrl } from '../../lib/vimeo.js';

/**
 * Muted, looping background reel (the one iframe allowed outside the modal).
 * Calls onPlaying once frames are actually moving, so the parent can fade it in.
 * `active` = false pauses it (off-screen, modal open, tab hidden).
 * If Vimeo refuses background mode (needs Plus+) it never plays and the poster stays.
 */
export default function HeroReel({ url, title, active, onPlaying, className }) {
  const iframeRef = useRef(null);
  const playerRef = useRef(null);
  const activeRef = useRef(active);
  const onPlayingRef = useRef(onPlaying);
  const src = useMemo(() => getVimeoEmbedUrl(url, BACKGROUND_EMBED), [url]);

  useEffect(() => {
    onPlayingRef.current = onPlaying;
  });

  const apply = (player, on) => {
    (on ? player.play() : player.pause()).catch(() => {
      /* autoplay blocked / not ready — the poster simply stays */
    });
  };

  /* Wire up @vimeo/player (lazy-loaded so it never blocks first paint) */
  useEffect(() => {
    if (!src) return undefined;
    let alive = true;
    let player = null;
    const started = () => {
      onPlayingRef.current?.();
      player?.off('timeupdate', onTime);
    };
    const onTime = (d) => {
      if (d?.seconds > 0) started();
    };

    import('@vimeo/player').then(({ default: Player }) => {
      if (!alive || !iframeRef.current) return;
      player = new Player(iframeRef.current);
      playerRef.current = player;
      player.on('playing', started);
      player.on('timeupdate', onTime); // catches a reel that started before we listened
      player.ready().then(() => {
        if (alive) apply(player, activeRef.current);
      }).catch(() => {});
    }).catch(() => {});

    return () => {
      alive = false;
      if (player) {
        player.off('playing', started);
        player.off('timeupdate', onTime);
      }
      playerRef.current = null;
    };
  }, [src]);

  /* Pause / resume */
  useEffect(() => {
    activeRef.current = active;
    if (playerRef.current) apply(playerRef.current, active);
  }, [active]);

  if (!src) return null;
  return (
    <iframe
      ref={iframeRef}
      className={className}
      src={src}
      title={`${title} (background)`}
      allow="autoplay; fullscreen; picture-in-picture"
      tabIndex={-1}
      aria-hidden="true"
    />
  );
}
