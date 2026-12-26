import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import ViewportPortal from './ViewportPortal';
import Owners from './Owners';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';

export type Item = { id: string; name: string; group: string; images: string[]; description: string; specs: string[] };

// One layout for every range: filter chips, photo grid, detail sheet.
export default function ProductShowcase({ title, intro, items, children }: { title: string; intro: string; items: Item[]; children?: ReactNode }) {
  const [group, setGroup] = useState('All');
  const [open, setOpen] = useState<Item | null>(null);
  const [shot, setShot] = useState(0);
  useBodyScrollLock(!!open);
  const groups = ['All', ...new Set(items.map(i => i.group))];
  return (
    <div className="bg-black text-white pt-28">
      <header className="max-w-7xl mx-auto px-5 md:px-8 pb-6">
        <h1 className="text-4xl md:text-7xl font-light">{title}</h1>
        <p className="mt-3 max-w-xl text-neutral-400">{intro}</p>
      </header>
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="flex gap-2 overflow-x-auto py-3 [scrollbar-width:none]">
          {groups.map(g => (
            <button key={g} type="button" aria-pressed={g === group} onClick={() => setGroup(g)}
              className={`shrink-0 rounded-full border px-5 py-3 text-sm transition-colors ${g === group ? 'bg-white text-black border-white' : 'border-white/15 text-neutral-400'}`}>{g}</button>
          ))}
        </div>
        <ul className="stagger grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5 gap-3 md:gap-4 pt-3 pb-14">
          {items.filter(i => group === 'All' || i.group === group).map(i => (
            <li key={i.id}>
              <button type="button" onClick={() => { setOpen(i); setShot(0); }} className="group block w-full text-left active:scale-[.97] transition-transform">
                <span className="block aspect-[4/5] overflow-hidden rounded-2xl bg-neutral-900">
                  <img src={i.images[0]} alt={i.name} loading="lazy" decoding="async" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </span>
                <span className="mt-2 block text-sm">{i.name}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      {children}
      <Owners />
      {open && (
        <ViewportPortal>
          <div role="dialog" aria-modal="true" aria-label={open.name} onClick={() => setOpen(null)} onKeyDown={e => { if (e.key === 'Escape') setOpen(null); }}
            className="fixed inset-0 z-[80] flex items-end md:items-center justify-center bg-black/75 md:p-6">
            <div onClick={e => e.stopPropagation()} data-lenis-prevent className="relative w-full md:max-w-3xl max-h-[88svh] overflow-y-auto overscroll-contain rounded-t-3xl md:rounded-3xl bg-[#0d0d0d] text-white p-5">
              <button type="button" autoFocus onClick={() => setOpen(null)} aria-label="Close" className="absolute right-4 top-4 z-10 grid place-items-center w-11 h-11 rounded-full bg-[#141414] text-white border border-white/20"><X size={18} /></button>
              <img src={open.images[shot]} alt={open.name} className="w-full max-h-[48svh] object-contain rounded-2xl bg-neutral-900" />
              {open.images.length > 1 && (
                <div className="flex gap-2 overflow-x-auto mt-3">
                  {open.images.map((src, n) => <button key={src} type="button" aria-label={`View ${n + 1}`} aria-pressed={n === shot} onClick={() => setShot(n)} className={`shrink-0 rounded-lg overflow-hidden border-2 ${n === shot ? 'border-[#295bff]' : 'border-transparent'}`}><img src={src} alt="" className="w-14 h-14 object-cover" /></button>)}
                </div>
              )}
              <h2 className="mt-4 text-2xl font-light">{open.name}</h2>
              <p className="mt-2 text-sm text-neutral-400">{open.description}</p>
              <ul className="mt-3 flex flex-wrap gap-2">{open.specs.map(s => <li key={s} className="rounded-full border border-white/15 px-3 py-1.5 text-xs">{s}</li>)}</ul>
              <Link to="/contact" onClick={() => setOpen(null)} className="mt-5 block rounded-full bg-white text-black py-4 text-center text-sm font-medium">Enquire</Link>
            </div>
          </div>
        </ViewportPortal>
      )}
    </div>
  );
}
