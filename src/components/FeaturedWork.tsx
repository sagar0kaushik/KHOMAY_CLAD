import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

type Project = { id: string | number; slug: string; image: string; title: string; material: string };

// Mobile: swipeable cards with a peek of the next one. Desktop: a clean grid.
export default function FeaturedWork({ items }: { items: Project[] }) {
  const [active, setActive] = useState(0);
  return (
    <>
      <div
        onScroll={e => {
          const el = e.currentTarget;
          setActive(Math.round((el.scrollLeft / Math.max(1, el.scrollWidth - el.clientWidth)) * (items.length - 1)));
        }}
        className="flex gap-3 overflow-x-auto snap-x snap-mandatory -mx-5 px-5 scroll-px-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:px-0 md:grid md:grid-cols-6 md:gap-4 md:overflow-visible"
      >
        {items.map((p, i) => (
          <Link key={p.id} to={`/projects/${p.slug}`}
            className={`${i === active ? '' : 'max-md:[scale:.94]'} [transition:scale_.4s] on-media group relative shrink-0 w-[82%] aspect-[4/5] snap-start overflow-hidden rounded-2xl bg-neutral-900 md:w-auto md:aspect-auto md:h-[420px] ${i < 2 ? 'md:col-span-3' : 'md:col-span-2'}`}>
            <img src={p.image} alt="" loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105 motion-reduce:transition-none" />
            <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
            <span className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-3">
              <span>
                <span className="block text-[10px] font-mono uppercase tracking-widest text-white/70 mb-1">{p.material}</span>
                <span className="block text-xl font-light text-white">{p.title}</span>
              </span>
              <span className="shrink-0 grid place-items-center w-10 h-10 rounded-full bg-white/15 backdrop-blur-md text-white transition-colors group-hover:bg-white group-hover:text-black">
                <ArrowUpRight size={16} />
              </span>
            </span>
          </Link>
        ))}
      </div>
      <div aria-hidden="true" className="flex justify-center gap-1.5 mt-5 md:hidden">
        {items.map((p, i) => <span key={p.id} className={`h-1 rounded-full transition-all duration-300 ${i === active ? 'w-6 bg-white' : 'w-1.5 bg-white/30'}`} />)}
      </div>
    </>
  );
}
