import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export type Slide = { id: string | number; slug: string; image: string; title: string; material: string };

// Native swipe with scroll snap; depth is drawn from each card's distance to the centre.
export default function DepthCarousel({ items }: { items: Slide[] }) {
  const track = useRef<HTMLDivElement>(null);
  const frame = useRef(0);
  const [active, setActive] = useState(0);
  const paint = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mid = el.scrollLeft + el.clientWidth / 2;
    let best = 0, min = Infinity;
    Array.from(el.children as HTMLCollectionOf<HTMLElement>).forEach((card, i) => {
      const d = (card.offsetLeft + card.offsetWidth / 2 - mid) / card.offsetWidth;
      if (Math.abs(d) < min) { min = Math.abs(d); best = i; }
      const k = Math.max(-1.5, Math.min(1.5, d)), a = Math.abs(k);
      card.style.transform = still ? '' : `perspective(1000px) rotateY(${k * -18}deg) scale(${1 - a * .12})`;
      card.style.opacity = String(1 - a * .3);
    });
    setActive(best);
  }, []);
  useEffect(() => {
    track.current?.scrollTo({ left: 0 });
    paint();
    window.addEventListener('resize', paint);
    return () => { window.removeEventListener('resize', paint); cancelAnimationFrame(frame.current); };
  }, [items, paint]);
  const go = (i: number) => (track.current?.children[i] as HTMLElement | undefined)?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  return (
    <>
      <div ref={track} onScroll={() => { cancelAnimationFrame(frame.current); frame.current = requestAnimationFrame(paint); }}
        className="relative flex gap-3 overflow-x-auto snap-x snap-mandatory py-4 px-[11%] md:px-[33%] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {items.map((p, i) => (
          <Link key={p.id} to={`/projects/${p.slug}`} onFocus={() => go(i)}
            className="on-media relative shrink-0 w-full aspect-[4/5] snap-center overflow-hidden rounded-[28px] bg-neutral-900 shadow-2xl">
            <img src={p.image} alt={`${p.title}, ${p.material} elevation`} loading={i < 3 ? 'eager' : 'lazy'} decoding="async" className="absolute inset-0 w-full h-full object-cover" />
            <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
            <span className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-3">
              <span><span className="block text-[10px] uppercase tracking-widest text-white/70">{p.material}</span><span className="block text-xl font-light text-white">{p.title}</span></span>
              <span className="shrink-0 grid place-items-center w-11 h-11 rounded-full bg-white text-black"><ArrowUpRight size={18} /></span>
            </span>
          </Link>
        ))}
      </div>
      <div className="flex items-center justify-center gap-5 mt-2 text-sm">
        <button type="button" aria-label="Previous project" onClick={() => go(Math.max(0, active - 1))} className="w-11 h-11 rounded-full border border-white/15">←</button>
        <span className="font-mono text-neutral-500">{active + 1} / {items.length}</span>
        <button type="button" aria-label="Next project" onClick={() => go(Math.min(items.length - 1, active + 1))} className="w-11 h-11 rounded-full border border-white/15">→</button>
      </div>
    </>
  );
}
