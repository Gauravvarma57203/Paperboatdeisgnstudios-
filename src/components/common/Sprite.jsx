/* Shared SVG symbols (watercolour boat, goldfish, laurel) — rendered once in App.
   Ported from reference/original.html. Use via <Boat/>, <Fish/>, <Laurel/> in Glyphs.jsx. */
export default function Sprite() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <defs>
        <filter id="wc" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" seed="4" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="2.6" />
        </filter>
        <filter id="wcBig" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="4" seed="9" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="7" />
        </filter>
        <linearGradient id="gSail" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0E7FB6" />
          <stop offset="1" stopColor="#1BA1D2" />
        </linearGradient>
        <linearGradient id="gHullL" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1BA1D2" />
          <stop offset="1" stopColor="#0077A8" />
        </linearGradient>
        <linearGradient id="gHullR" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#3DB8E6" />
          <stop offset="1" stopColor="#1BA1D2" />
        </linearGradient>
        <linearGradient id="gFish" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#E0633E" />
          <stop offset="1" stopColor="#C84B28" />
        </linearGradient>
      </defs>

      {/* Origami boat: notched sail + hull split in two pieces */}
      <symbol id="boat" viewBox="0 0 120 84">
        <g filter="url(#wc)">
          <path d="M50 4 L62 22 L55 24 L70 31 L72 54 L44 53 Z" fill="url(#gSail)" />
          <path d="M8 55 L60 57 L38 80 Z" fill="url(#gHullL)" />
          <path d="M65 57 L116 61 L106 70 L44 82 Z" fill="url(#gHullR)" />
        </g>
      </symbol>

      {/* Goldfish */}
      <symbol id="fish" viewBox="0 0 60 44">
        <g filter="url(#wc)" fill="url(#gFish)">
          <path d="M14 22 C18 9 36 6 50 16 C54 19 55 25 50 28 C36 38 18 35 14 22 Z" />
          <path d="M16 22 L3 11 L7 22 L3 33 Z" />
          <path d="M30 12 L34 3 L40 4 L38 12 Z" />
          <path d="M30 32 L32 41 L38 40 L36 31 Z" />
        </g>
        <path d="M41 15 L48 21 L43 26 L39 21 Z" fill="none" stroke="#fff" strokeWidth="2" opacity=".9" />
        <path d="M26 15 C24 19 24 25 26 29" fill="none" stroke="#fff" strokeWidth="2" opacity=".55" />
      </symbol>

      {/* Laurel branch */}
      <symbol id="laurel" viewBox="0 0 24 50">
        <path d="M19 48 C7 40 3 25 9 3" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        <g fill="currentColor">
          <ellipse cx="12" cy="42" rx="5.5" ry="2.3" transform="rotate(-30 12 42)" />
          <ellipse cx="6.5" cy="34" rx="5.5" ry="2.3" transform="rotate(-60 6.5 34)" />
          <ellipse cx="13" cy="31" rx="5" ry="2.1" transform="rotate(20 13 31)" />
          <ellipse cx="4.5" cy="24" rx="5" ry="2.1" transform="rotate(-75 4.5 24)" />
          <ellipse cx="11" cy="21" rx="4.6" ry="2" transform="rotate(35 11 21)" />
          <ellipse cx="5" cy="13" rx="4.4" ry="1.9" transform="rotate(-80 5 13)" />
          <ellipse cx="11" cy="11" rx="4" ry="1.8" transform="rotate(45 11 11)" />
        </g>
      </symbol>
    </svg>
  );
}
