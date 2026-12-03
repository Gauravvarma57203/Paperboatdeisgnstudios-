import { useEffect, useRef } from 'react';

const COLORS = [[27, 161, 210], [0, 119, 168], [200, 75, 40], [224, 99, 62], [61, 184, 230]];

/**
 * Watercolour ink blooms (ported from the reference hero canvas). Always dark-mode blending.
 * Spawns blooms on its own and under the pointer while it moves over `hostRef`.
 * Draws nothing while `running` is false.
 */
export default function InkCanvas({ hostRef, running, className }) {
  const cvRef = useRef(null);
  const runningRef = useRef(running);

  useEffect(() => {
    runningRef.current = running;
  }, [running]);

  useEffect(() => {
    const cv = cvRef.current;
    const ctx = cv?.getContext('2d');
    if (!ctx) return undefined;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const blooms = [];
    let W = 0;
    let H = 0;
    let lastSpawn = 0;
    let lastMouse = 0;
    let raf = 0;
    let prev = performance.now();
    let drawn = false;

    const size = () => {
      W = cv.clientWidth;
      H = cv.clientHeight;
      cv.width = W * dpr;
      cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const spawn = (x, y, r, life) => {
      if (blooms.length > 42) blooms.shift();
      blooms.push({
        x, y, r0: 2,
        r: r || 60 + Math.random() * 160,
        c: COLORS[(Math.random() * COLORS.length) | 0],
        t: 0,
        life: life || 6000 + Math.random() * 4000,
        dx: (Math.random() - 0.5) * 0.08,
        dy: -0.03 - Math.random() * 0.05,
      });
    };
    const onMove = (e) => {
      if (!runningRef.current || e.pointerType !== 'mouse') return;
      const now = performance.now();
      if (now - lastMouse < 70) return;
      lastMouse = now;
      const r = cv.getBoundingClientRect();
      spawn(e.clientX - r.left, e.clientY - r.top, 26 + Math.random() * 40, 2600);
    };

    size();
    for (let i = 0; i < 10; i++) spawn(Math.random() * W, Math.random() * H);
    const ro = new ResizeObserver(size);
    ro.observe(cv);
    const host = hostRef?.current;
    host?.addEventListener('pointermove', onMove, { passive: true });

    const frame = (now) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.max(0, Math.min(64, now - prev));
      prev = now;
      if (!runningRef.current) {
        if (drawn) { ctx.clearRect(0, 0, W, H); drawn = false; }
        return;
      }
      if (now - lastSpawn > 700) {
        spawn(Math.random() * W, Math.random() * H * 0.9);
        lastSpawn = now;
      }
      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'lighter';
      for (let i = blooms.length - 1; i >= 0; i--) {
        const b = blooms[i];
        b.t += dt; b.x += b.dx * dt; b.y += b.dy * dt;
        const p = b.t / b.life;
        if (p >= 1) { blooms.splice(i, 1); continue; }
        const ease = 1 - (1 - p) ** 3;
        const rad = Math.max(1, b.r0 + (b.r - b.r0) * ease);
        const a = 0.12 * Math.sin(Math.PI * p);
        const g = ctx.createRadialGradient(b.x, b.y, rad * 0.1, b.x, b.y, rad);
        g.addColorStop(0, `rgba(${b.c[0]},${b.c[1]},${b.c[2]},${a})`);
        g.addColorStop(0.7, `rgba(${b.c[0]},${b.c[1]},${b.c[2]},${a * 0.55})`);
        g.addColorStop(1, `rgba(${b.c[0]},${b.c[1]},${b.c[2]},0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(b.x, b.y, rad, 0, Math.PI * 2);
        ctx.fill();
      }
      drawn = true;
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      host?.removeEventListener('pointermove', onMove);
    };
  }, [hostRef]);

  return <canvas ref={cvRef} className={className} aria-hidden="true" />;
}
