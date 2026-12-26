import { useEffect, useRef, useState } from 'react';

const steps = [['Share', 'Send a drawing, sketch or site photo.'], ['Choose', 'Pick materials and finishes with samples.'], ['Refine', 'We engineer the details and confirm the design.'], ['Build', 'Fabrication and delivery to your site.']];
const road = 'M200 0 C330 60 330 170 200 225 C70 280 70 395 200 450 C330 505 330 620 200 675 C70 730 70 845 200 900';

const wideRoad = 'M0 230 C100 110 200 110 300 230 C400 350 500 350 600 230 C700 110 800 110 900 230 C1000 350 1100 350 1200 230';

// Sideways on desktop, top to bottom on phones and tablets.
// The car's position follows how far the map has been scrolled.
export default function RoadMap() {
  const box = useRef<HTMLDivElement>(null);
  const path = useRef<SVGPathElement>(null);
  const trail = useRef<SVGPathElement>(null);
  const car = useRef<SVGGElement>(null);
  const [reached, setReached] = useState(0);
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const q = matchMedia('(min-width: 1024px)');
    const sync = () => setWide(q.matches);
    sync(); q.addEventListener('change', sync);
    return () => q.removeEventListener('change', sync);
  }, []);
  useEffect(() => {
    let frame = 0, shown = 0;
    const draw = () => {
      const el = box.current, p = path.current;
      if (!el || !p) return;
      const r = el.getBoundingClientRect();
      const travel = wide ? (innerHeight * 0.85 - r.top) / (innerHeight * 0.65) : (innerHeight * 0.6 - r.top) / r.height;
      const target = Math.min(1, Math.max(0, travel));
      shown += (target - shown) * 0.15;
      const len = p.getTotalLength(), at = shown * len;
      const a = p.getPointAtLength(at), b = p.getPointAtLength(Math.min(len, at + 2)), c = p.getPointAtLength(Math.max(0, at - 2));
      car.current?.setAttribute('transform', `translate(${a.x} ${a.y}) rotate(${Math.atan2(b.y - c.y, b.x - c.x) * 180 / Math.PI})`);
      if (trail.current) trail.current.style.strokeDashoffset = String(1 - shown);
      setReached(Math.min(4, Math.floor(shown * 4 + 0.6)));
      frame = requestAnimationFrame(draw);
    };
    const io = new IntersectionObserver(([e]) => { cancelAnimationFrame(frame); if (e.isIntersecting) draw(); });
    if (box.current) io.observe(box.current);
    return () => { io.disconnect(); cancelAnimationFrame(frame); };
  }, [wide]);
  const d = wide ? wideRoad : road;
  return (
    <div ref={box} className="relative mx-auto max-w-[520px] lg:max-w-none">
      <svg viewBox={wide ? '0 0 1200 460' : '0 0 400 900'} className="block w-full h-auto" aria-hidden="true">
        <path ref={path} d={d} fill="none" stroke="#2a2a2e" strokeWidth="34" strokeLinecap="round" />
        <path ref={trail} d={d} pathLength={1} fill="none" stroke="#295bff" strokeWidth="34" strokeLinecap="round" strokeDasharray="1" strokeDashoffset="1" />
        <path d={d} fill="none" stroke="#fff" strokeOpacity=".6" strokeWidth="2" strokeDasharray="10 12" />
        <g ref={car} transform="translate(200 0) rotate(90)">
          <rect x="-26" y="-15" width="52" height="30" rx="9" fill="#f5b932" />
          <rect x="-10" y="-11" width="22" height="22" rx="5" fill="#1b1b1f" />
          {[-17, 17].map(x => [-17, 13].map(y => <rect key={`${x}${y}`} x={x - 6} y={y} width="12" height="4" rx="2" fill="#777" />))}
          <circle cx="24" cy="-8" r="3" fill="#fff" /><circle cx="24" cy="8" r="3" fill="#fff" />
        </g>
      </svg>
      <ol>
        {steps.map(([title, text], i) => (
          <li key={title} className={`absolute w-[46%] -translate-y-1/2 lg:w-[22%] lg:translate-y-0 lg:-translate-x-1/2 rounded-2xl border p-3 md:p-5 transition-[scale,opacity,border-color] duration-500 ease-[cubic-bezier(.34,1.5,.5,1)] ${wide ? '' : i % 2 ? 'right-0' : 'left-0'} ${i < reached ? 'border-[#295bff] opacity-100 scale-100' : 'border-white/10 opacity-40 scale-95'}`} style={wide ? { left: `${12.5 + i * 25}%`, ...(i % 2 ? { top: 0 } : { bottom: 0 }) } : { top: `${12.5 + i * 25}%` }}>
            <span className="font-mono text-xs text-[#6d8cff]">0{i + 1}</span>
            <h3 className="text-lg md:text-2xl font-light text-white">{title}</h3>
            <p className="mt-1 text-xs md:text-sm text-neutral-400">{text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
