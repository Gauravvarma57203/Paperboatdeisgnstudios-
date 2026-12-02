import { createContext, useCallback, useMemo, useState } from 'react';
import { flushSync } from 'react-dom';
import { EASE_IO, prefersReducedMotion } from '../lib/motion.js';

export const ThemeContext = createContext(null);

const STORAGE_KEY = 'pb-theme';
const THEME_COLOR = { dark: '#06080B', light: '#F6F2EA' };

/* index.html's inline script already applied the saved theme before paint (default dark). */
const readTheme = () => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(readTheme);

  /** Switch theme; with an origin {x, y} it plays a circular reveal from that point. */
  const setTheme = useCallback((next, origin) => {
    const apply = () => {
      const root = document.documentElement;
      root.dataset.theme = next;
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLOR[next]);
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        /* storage blocked — theme still applies for this visit */
      }
      flushSync(() => setThemeState(next));
    };

    if (!document.startViewTransition || prefersReducedMotion() || !origin) {
      apply();
      return;
    }
    const { x, y } = origin;
    const r = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    const vt = document.startViewTransition(apply);
    vt.ready
      .then(() => {
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
          { duration: 900, easing: EASE_IO, pseudoElement: '::view-transition-new(root)' },
        );
      })
      .catch(() => {});
  }, []);

  const toggleTheme = useCallback((origin) => setTheme(readTheme() === 'dark' ? 'light' : 'dark', origin), [setTheme]);

  const value = useMemo(() => ({ theme, setTheme, toggleTheme }), [theme, setTheme, toggleTheme]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
