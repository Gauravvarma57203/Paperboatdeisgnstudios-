import { useEffect, useRef } from 'react';
import { Boat } from './Glyphs.jsx';
import styles from './WaterLine.module.css';

/* Wave geometry, in viewBox units (0 0 2880 110). The path is a chain of quadratic arcs, each
   SEG wide, alternating crest/trough around MID. It repeats every 2*SEG, and the 200%-wide
   layer slides by exactly half its width, so the loop has no seam. */
const VB_W = 2880;
const VB_H = 110;
const MID = 58;
const SEG = 360;
const CTRL = 22; // control-point y of a crest arc (troughs mirror it)
const PATH = (() => {
  let d = `M0 ${MID} Q ${SEG / 2} ${CTRL} ${SEG} ${MID}`;
  for (let x = SEG * 2; x <= VB_W; x += SEG) d += ` T ${x} ${MID}`;
  return `${d} V${VB_H} H0 Z`;
})();

const WAVE_S = 14; // seconds for one full slide of the wave
const SAIL_S = 46; // seconds for the boat to cross the screen
const BOAT_W = 44; // px
const BOAT_H = (BOAT_W * 84) / 120; // boat glyph is 120×84
const WATERLINE = BOAT_H * 0.8; // how far down the boat the water reaches (hull sits in, sail stays out)

/** Exact surface height (viewBox y) and slope (dy/du) at viewBox x = u. */
function surface(u) {
  const k = Math.floor(u / SEG);
  const t = (u - k * SEG) / SEG;
  const amp = 2 * (CTRL - MID) * (k % 2 === 0 ? 1 : -1); // crest arcs bulge up, trough arcs down
  return { y: MID + amp * t * (1 - t), dy: (amp * (1 - 2 * t)) / SEG };
}

/**
 * The hero's water: one seamlessly looping wave with a paper boat riding its surface.
 * Wave and boat run on one rAF clock, so the boat always floats exactly on the water.
 */
export default function WaterLine({ running = true, reduced = false }) {
  const hostRef = useRef(null);
  const layerRef = useRef(null);
  const boatRef = useRef(null);
  const clockRef = useRef(SAIL_S * 0.3); // seconds of animation elapsed; survives pauses

  useEffect(() => {
    const host = hostRef.current;
    const layer = layerRef.current;
    const boat = boatRef.current;
    if (!host || !layer || !boat) return undefined;

    let W = host.clientWidth;
    let H = host.clientHeight;
    const ro = new ResizeObserver(() => {
      W = host.clientWidth;
      H = host.clientHeight;
      if (reduced || !running) place(clockRef.current);
    });
    ro.observe(host);

    function place(s) {
      const offset = ((s / WAVE_S) % 1) * W; // px the wave has slid left
      const bx = -BOAT_W - 20 + ((s / SAIL_S) % 1) * (W + BOAT_W + 40);
      const cx = bx + BOAT_W / 2;
      const pxPerU = W / (VB_W / 2); // the layer is 2W wide for VB_W units
      const u = ((cx + offset) / pxPerU) % (SEG * 2);
      const { y, dy } = surface(u < 0 ? u + SEG * 2 : u);
      const yPx = (y / VB_H) * H;
      const slope = (dy * (H / VB_H)) / pxPerU;
      const deg = (Math.atan(slope) * 180) / Math.PI;
      layer.style.transform = `translate3d(${-offset}px,0,0)`;
      boat.style.transform = `translate3d(${bx}px,${yPx - WATERLINE}px,0) rotate(${deg * 0.85}deg)`;
    }

    place(clockRef.current);
    if (reduced || !running) return () => ro.disconnect();

    let raf;
    let prev = performance.now();
    const frame = (now) => {
      clockRef.current += Math.min(0.064, (now - prev) / 1000);
      prev = now;
      place(clockRef.current);
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [running, reduced]);

  return (
    <div ref={hostRef} className={styles.waves} aria-hidden="true">
      <svg ref={layerRef} className={styles.layer} viewBox={`0 0 ${VB_W} ${VB_H}`} preserveAspectRatio="none">
        <defs>
          <linearGradient id="pb-water" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1BA1D2" />
            <stop offset="1" stopColor="#0077A8" />
          </linearGradient>
        </defs>
        <path d={PATH} />
      </svg>
      <div ref={boatRef} className={styles.boat} style={{ width: BOAT_W, height: BOAT_H }}>
        <Boat />
      </div>
    </div>
  );
}
