import { useEffect, useRef } from 'react';

export type Surface = 'Louvers' | 'Wave fins' | 'Coin matrix' | 'Scales' | 'Pyramids';

// Lighten (k > 1) or darken (k < 1) a #rrggbb colour.
const tone = (hex: string, k: number) => 'rgb(' + [1, 3, 5].map(i => {
  const v = parseInt(hex.slice(i, i + 2), 16);
  return Math.round(k > 1 ? v + (255 - v) * (k - 1) : v * k);
}).join(',') + ')';

// Every surface is drawn in code and reacts to the pointer. With no pointer a slow light sweeps across.
export default function FacadeCanvas({ surface, colour }: { surface: Surface; colour: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const pointer = useRef<{ x: number; y: number } | null>(null);
  useEffect(() => {
    const canvas = ref.current, ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0, h = 0, frame = 0, x = 0, y = 0;
    const resize = () => {
      const ratio = Math.min(devicePixelRatio, 1.5);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * ratio; canvas.height = h * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    };
    const near = (px: number, py: number) => Math.exp(-((px - x) ** 2 + (py - y) ** 2) / 22000);
    const shape = (points: number[][], fill: string) => {
      ctx.beginPath();
      points.forEach(([a, b], i) => (i ? ctx.lineTo(a, b) : ctx.moveTo(a, b)));
      ctx.fillStyle = fill; ctx.fill();
    };
    const draw = (time: number) => {
      const p = pointer.current;
      const tx = p ? p.x : w * (0.5 + 0.38 * Math.sin(time / 2200)), ty = p ? p.y : h * (0.5 + 0.25 * Math.cos(time / 1700));
      x += (tx - x) * (still ? 1 : 0.12); y += (ty - y) * (still ? 1 : 0.12);
      ctx.fillStyle = tone(colour, 0.18); ctx.fillRect(0, 0, w, h);
      if (surface === 'Louvers') {
        for (let c = 8; c < w; c += 22) {
          const d = (c - x) / 160, k = Math.exp(-d * d), width = 7 + 11 * k;
          ctx.fillStyle = tone(colour, 0.55 + 0.85 * k);
          ctx.fillRect(c - width / 2, 0, width, h);
        }
      } else if (surface === 'Wave fins') {
        ctx.lineWidth = 5;
        for (let c = 6; c < w; c += 13) {
          ctx.beginPath();
          for (let r = 0; r <= h + 8; r += 8) {
            const off = Math.sin(r / 34 + c / 70 - (still ? 0 : time / 900)) * 3 + near(c, r) * 16 * Math.sin((r - y) / 30);
            r ? ctx.lineTo(c + off, r) : ctx.moveTo(c + off, r);
          }
          ctx.strokeStyle = tone(colour, 0.6 + 0.75 * Math.exp(-(((c - x) / 180) ** 2)));
          ctx.stroke();
        }
      } else {
        const size = 34;
        for (let row = 0; row * size * 0.86 < h + size; row++) {
          for (let col = -1; col * size < w + size; col++) {
            const cx = col * size + (row % 2) * size / 2, cy = row * size * 0.86, k = near(cx, cy);
            const light = tone(colour, 0.7 + 0.8 * k);
            if (surface === 'Coin matrix') {
              ctx.beginPath(); ctx.arc(cx, cy, 13, 0, 7); ctx.fillStyle = tone(colour, 0.12); ctx.fill();
              // Each disc hinges open as the pointer gets close.
              ctx.beginPath(); ctx.ellipse(cx, cy - 7 * k, 13, 13 * (1 - 0.65 * k), 0, 0, 7); ctx.fillStyle = light; ctx.fill();
            } else if (surface === 'Scales') {
              ctx.beginPath(); ctx.arc(cx, cy + 8 * k, size * 0.58, 0, 7); ctx.fillStyle = light; ctx.fill();
              ctx.strokeStyle = tone(colour, 0.3); ctx.lineWidth = 1.5; ctx.stroke();
            } else {
              const r = size / 2 - 1, tipX = cx + (x - cx) * 0.08 * k, tipY = cy + (y - cy) * 0.08 * k;
              const corners = [[cx, cy - r], [cx + r, cy], [cx, cy + r], [cx - r, cy]];
              [1.15, 0.6, 0.45, 0.85].forEach((face, i) => shape([corners[i], corners[(i + 1) % 4], [tipX, tipY]], tone(colour, face * (0.75 + 0.6 * k))));
            }
          }
        }
      }
      if (!still) frame = requestAnimationFrame(draw);
    };
    const size = new ResizeObserver(() => { resize(); if (still) draw(0); });
    size.observe(canvas); resize();
    const seen = new IntersectionObserver(([entry]) => { cancelAnimationFrame(frame); if (entry.isIntersecting) frame = requestAnimationFrame(draw); });
    seen.observe(canvas);
    const redraw = () => { if (still) draw(0); };
    canvas.addEventListener('pointermove', redraw);
    return () => { cancelAnimationFrame(frame); size.disconnect(); seen.disconnect(); canvas.removeEventListener('pointermove', redraw); };
  }, [surface, colour]);
  const track = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    pointer.current = { x: e.clientX - box.left, y: e.clientY - box.top };
  };
  return <canvas ref={ref} aria-hidden="true" onPointerMove={track} onPointerDown={track} onPointerLeave={() => { pointer.current = null; }} className="block w-full h-full" />;
}
