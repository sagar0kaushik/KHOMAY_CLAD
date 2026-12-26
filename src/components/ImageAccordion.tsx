import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';

type Item = { src: string; label: string; to: string };

// Desktop: panels open sideways on hover or keyboard focus. Mobile: they stack, and a tap opens one.
export default function ImageAccordion({ items }: { items: Item[] }) {
  const [active, setActive] = useState(0);
  const timer = useRef(0);
  // A short pause before opening stops panels flickering as the mouse sweeps across.
  const hover = (i: number) => { window.clearTimeout(timer.current); timer.current = window.setTimeout(() => setActive(i), 90); };
  return (
    <div className="flex flex-col md:flex-row gap-2 px-4 md:px-6 md:h-[440px] [container-type:inline-size]">
      {items.map((item, i) => {
        const open = i === active;
        return (
          <Link
            key={item.to}
            to={item.to}
            aria-label={item.label}
            onPointerEnter={e => { if (e.pointerType === 'mouse') hover(i); }}
            onPointerLeave={() => window.clearTimeout(timer.current)}
            onFocus={e => { if (e.currentTarget.matches(':focus-visible')) setActive(i); }}
            onClick={e => { if (!open) { e.preventDefault(); setActive(i); } }}
            style={{ flexGrow: open ? 7 : 1 }}
            className={`on-media relative block shrink-0 md:shrink md:basis-0 min-w-0 overflow-hidden rounded-xl border bg-[#101010] transition-[flex-grow,height,border-color] duration-[900ms] ease-[cubic-bezier(.33,1,.35,1)] motion-reduce:transition-none ${open ? 'h-[260px] md:h-auto border-white/40' : 'h-12 md:h-auto border-[#262626]'}`}
          >
            <img src={item.src} alt={`${item.label} facade elevation`} loading="lazy" decoding="async" style={{ '--open-w': `calc(100cqw * ${7 / (items.length + 6)} + 4px)` } as React.CSSProperties}
              className={`absolute left-0 top-1/2 -translate-y-1/2 w-full h-[260px] max-w-none object-cover md:left-1/2 md:-translate-x-1/2 md:w-[var(--open-w)] md:h-full transition-[transform,filter] duration-[900ms] ease-out motion-reduce:transition-none ${open ? 'scale-100 brightness-100' : 'scale-[1.06] brightness-50'}`} />
            <span className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
            <span className={`absolute left-4 bottom-4 right-4 truncate text-[11px] font-mono uppercase tracking-widest text-white transition-opacity duration-500 ${open ? 'opacity-100 delay-200' : 'opacity-100 md:opacity-0'}`}>
              {item.label}
            </span>
            <span aria-hidden="true" className={`hidden md:block absolute bottom-4 left-1/2 -translate-x-1/2 text-[10px] font-mono uppercase tracking-widest text-white/80 whitespace-nowrap [writing-mode:vertical-rl] rotate-180 transition-opacity duration-300 ${open ? 'opacity-0' : 'opacity-100'}`}>
              {String(i + 1).padStart(2, '0')}
            </span>
          </Link>
        );
      })}
    </div>
  );
}
