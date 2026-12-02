/* Line-art glyph per category, shown on a card until its Vimeo thumbnail loads. */
const S = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.5 };

const GLYPHS = {
  animation: (
    <g {...S}>
      <circle cx="50" cy="50" r="40" /><circle cx="50" cy="50" r="26" /><circle cx="50" cy="50" r="12" />
      <path d="M10 50h80M50 10v80" strokeDasharray="2 4" />
    </g>
  ),
  brand: (
    <g {...S}>
      <path d="M50 6l44 44-44 44L6 50z" /><path d="M50 26l24 24-24 24-24-24z" /><circle cx="50" cy="50" r="5" />
    </g>
  ),
  'ai-films': (
    <g {...S}>
      <circle cx="50" cy="50" r="8" /><circle cx="16" cy="20" r="5" /><circle cx="84" cy="20" r="5" />
      <circle cx="16" cy="80" r="5" /><circle cx="84" cy="80" r="5" /><circle cx="50" cy="8" r="4" /><circle cx="50" cy="92" r="4" />
      <path d="M20 24l24 20M80 24L56 44M20 76l24-20M80 76L56 56M50 12v30M50 58v30M21 20h58M21 80h58" />
    </g>
  ),
  'ai-product': (
    <g {...S}>
      <path d="M50 8l38 22v40L50 92 12 70V30z" /><path d="M12 30l38 22 38-22M50 52v40" />
    </g>
  ),
  showreels: (
    <g>
      <g {...S}><rect x="8" y="22" width="84" height="56" rx="3" /><path d="M8 34h84M8 66h84" /></g>
      <g fill="currentColor">
        {[14, 30, 46, 62, 78].map((x) => (
          <g key={x}><rect x={x} y="26" width="6" height="5" /><rect x={x} y="69" width="6" height="5" /></g>
        ))}
      </g>
    </g>
  ),
};

export default function WorkGlyph({ cat, className }) {
  const g = GLYPHS[cat];
  if (!g) return null;
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      {g}
    </svg>
  );
}
