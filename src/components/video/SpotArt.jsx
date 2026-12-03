/* Watercolour poster art shown behind a Spotlight card until its Vimeo thumbnail loads
   (ported from the reference design). Uses the #wcBig filter from <Sprite/>. */
const ART = {
  goopi: (
    <g filter="url(#wcBig)" opacity=".85">
      <circle cx="590" cy="150" r="90" fill="#F0B23A" opacity=".85" />
      <circle cx="590" cy="150" r="130" fill="none" stroke="#F0B23A" strokeWidth="3" strokeDasharray="6 14" opacity=".5" />
      <path d="M0 420 Q 120 330 260 400 T 520 380 T 800 360 V550 H0Z" fill="#C84B28" opacity=".7" />
      <path d="M0 470 Q 160 410 330 460 T 640 440 T 800 450 V550 H0Z" fill="#7a2a12" opacity=".8" />
      <path d="M150 330 q 20 -60 40 0 M175 300 v-40 m-12 10 l12 -10 l12 10" stroke="#F0B23A" strokeWidth="4" fill="none" opacity=".6" />
      <path d="M90 120 c 30 -20 60 20 90 0 s 60 20 90 0" stroke="#fff" strokeWidth="2" fill="none" opacity=".25" />
    </g>
  ),
  rose: (
    <g filter="url(#wcBig)" opacity=".85">
      <g fill="#E0457E" opacity=".75">
        <circle cx="560" cy="170" r="46" />
        <circle cx="610" cy="140" r="40" />
        <circle cx="620" cy="200" r="44" />
        <circle cx="575" cy="230" r="38" />
        <circle cx="530" cy="205" r="36" />
      </g>
      <circle cx="580" cy="190" r="20" fill="#7a1840" />
      <path d="M580 236 Q 570 300 590 380" stroke="#3a8a5a" strokeWidth="5" fill="none" opacity=".8" />
      <path d="M0 550 V420 h40 v-60 h30 v80 h50 v-110 h40 v90 h30 v-50 h60 v120 h40 v-160 h50 v140 h40 v-70 h60 v90 h50 v-120 h40 v130 h60 v-60 h70 v40 h90 V550Z" fill="#160b26" opacity=".95" />
      <g fill="#F0B23A" opacity=".7">
        <rect x="52" y="380" width="6" height="8" />
        <rect x="250" y="330" width="6" height="8" />
        <rect x="392" y="300" width="6" height="8" />
        <rect x="560" y="360" width="6" height="8" />
      </g>
    </g>
  ),
};

export default function SpotArt({ theme, className }) {
  if (!ART[theme]) return null;
  return (
    <svg className={className} viewBox="0 0 800 550" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      {ART[theme]}
    </svg>
  );
}
