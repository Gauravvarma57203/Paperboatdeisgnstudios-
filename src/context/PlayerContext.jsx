import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { WORKS, getWork } from '../data/works.js';

/* =========================================================
   PLAYER — one theatre modal for the whole site.
   play(id, playlist?) opens a work; playlist is an array of work ids
   (e.g. the Work grid's current filter). Without one it uses all 20.
   ========================================================= */

const ALL_IDS = WORKS.map((w) => w.id);
const PlayerContext = createContext(null);

export function PlayerProvider({ children }) {
  const [state, setState] = useState({ open: false, list: ALL_IDS, index: 0, dir: 0 });

  const play = useCallback((id, playlist) => {
    const list = playlist && playlist.length ? playlist : ALL_IDS;
    const index = Math.max(0, list.indexOf(id));
    setState({ open: true, list, index, dir: 0 });
  }, []);

  const step = useCallback((d) => {
    setState((s) => {
      if (!s.open || s.list.length < 2) return s;
      return { ...s, index: (s.index + d + s.list.length) % s.list.length, dir: d };
    });
  }, []);
  const next = useCallback(() => step(1), [step]);
  const prev = useCallback(() => step(-1), [step]);
  const close = useCallback(() => setState((s) => (s.open ? { ...s, open: false } : s)), []);

  const value = useMemo(() => {
    const { open, list, index, dir } = state;
    return {
      isOpen: open,
      current: getWork(list[index]),
      upNext: list.length > 1 ? getWork(list[(index + 1) % list.length]) : null,
      position: index + 1,
      total: list.length,
      dir,
      play,
      next,
      prev,
      close,
    };
  }, [state, play, next, prev, close]);

  return <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>;
}

export function usePlayer() {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error('usePlayer must be used inside <PlayerProvider>');
  return ctx;
}
