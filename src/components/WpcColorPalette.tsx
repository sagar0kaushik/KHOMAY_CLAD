import { useState } from 'react';
import { wpcColorPalette } from '../data/wpcProducts';

// Colours rest as an avatar stack and fan out into an arc-shaped grid.
export default function WpcColorPalette() {
  const [open, setOpen] = useState(false);
  const [id, setId] = useState(wpcColorPalette[0].id);
  const c = wpcColorPalette.find(s => s.id === id)!;
  const n = wpcColorPalette.length;
  return (
    <section className="palette max-w-3xl mx-auto px-5 py-10 md:py-16 text-center">
      <h2 className="reveal text-3xl md:text-5xl font-light text-white">Colours</h2>
      <div className="on-media mt-6 h-32 md:h-48 rounded-3xl transition-[background] duration-500" style={{ background: c.gradient }} />
      <p aria-live="polite" className="mt-4 text-xl font-light text-white">{c.name} <span className="text-xs font-mono text-neutral-500">{c.code}</span></p>
      <div className="relative mt-4 transition-[height] duration-500" style={{ height: open ? 168 : 72 }}>
        {wpcColorPalette.map((s, i) => {
          const col = (i % 6) - 2.5;
          const x = open ? col * 52 : (i - (n - 1) / 2) * 17;
          const y = open ? Math.floor(i / 6) * 68 + col * col * 4 : 0;
          return (
            <button key={s.id} type="button" aria-label={open ? s.name : 'Show all colours'} aria-pressed={open ? s.id === id : undefined}
              onClick={() => { if (open) setId(s.id); else setOpen(true); }}
              className={`absolute left-1/2 top-2 -ml-6 w-12 h-12 rounded-full border-2 p-[2px] shadow-lg motion-reduce:!transition-none ${open && s.id === id ? 'border-[#295bff]' : 'border-white/40'}`}
              style={{ transform: `translate(${x}px, ${y}px) scale(${open && s.id === id ? 1.15 : 1})`, transition: `transform .55s cubic-bezier(.34,1.5,.5,1) ${i * 25}ms`, zIndex: i }}>
              <span className="on-media block w-full h-full rounded-full" style={{ background: s.gradient }} />
            </button>
          );
        })}
      </div>
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="mt-4 rounded-full border border-white/15 px-6 py-3 text-sm text-white">{open ? 'Stack colours' : `See all ${n} colours`}</button>
    </section>
  );
}

export { WpcColorPalette };
