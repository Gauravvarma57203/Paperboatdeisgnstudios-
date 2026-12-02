/* Thin wrappers around the <Sprite/> symbols. Decorative by default. */

export function Boat({ className, style }) {
  return (
    <svg className={className} style={style} viewBox="0 0 120 84" aria-hidden="true" focusable="false">
      <use href="#boat" />
    </svg>
  );
}

export function Fish({ className, style }) {
  return (
    <svg className={className} style={style} viewBox="0 0 60 44" aria-hidden="true" focusable="false">
      <use href="#fish" />
    </svg>
  );
}

/** Laurel branch; `flip` mirrors it for the right-hand side. */
export function Laurel({ className, style, flip = false }) {
  return (
    <svg
      className={className}
      style={{ ...(flip ? { transform: 'scaleX(-1)' } : null), ...style }}
      viewBox="0 0 24 50"
      aria-hidden="true"
      focusable="false"
    >
      <use href="#laurel" />
    </svg>
  );
}
