import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { scrollToId } from '../lib/motion.js';

const BriefContext = createContext(null);

/**
 * Lets "Start a brief" buttons hand a project type to the Contact form (Phase 7).
 * `request` is { type, n }; n changes on every call so the same type can be re-sent.
 */
export function BriefProvider({ children }) {
  const [request, setRequest] = useState({ type: null, n: 0 });

  const startBrief = useCallback((type = null) => {
    setRequest((r) => ({ type, n: r.n + 1 }));
    scrollToId('contact');
  }, []);

  const value = useMemo(() => ({ request, startBrief }), [request, startBrief]);
  return <BriefContext.Provider value={value}>{children}</BriefContext.Provider>;
}

export function useBrief() {
  const ctx = useContext(BriefContext);
  if (!ctx) throw new Error('useBrief must be used inside <BriefProvider>');
  return ctx;
}
