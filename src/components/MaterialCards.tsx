import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const cards = [
  { to: '/products/metal-facades', img: '/products/covers/metal.webp', title: 'Metal Façades', note: 'Pan-India & international' },
  { to: '/products/wpc', img: '/products/covers/wpc.webp', title: 'WPC Systems', note: 'Louvers & decking · Pan-India' },
  { to: '/products/acp', img: '/products/covers/acp.webp', title: 'ACP & HPL', note: 'Made to order · Delhi NCR' },
];

export default function MaterialCards() {
  return (
    <div className="grid gap-3 md:grid-cols-3 md:gap-4">
      {cards.map(c => (
        <Link key={c.to} to={c.to} className="reveal on-media group relative block aspect-[16/11] md:aspect-[3/4] overflow-hidden rounded-2xl bg-neutral-900 active:scale-[.98] transition-transform">
          <img src={c.img} alt="" loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105 motion-reduce:transition-none" />
          <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
          <span className="absolute inset-x-5 bottom-5 flex items-end justify-between">
            <span>
              <span className="block text-2xl font-light text-white">{c.title}</span>
              <span className="block text-xs text-white/70 mt-1">{c.note}</span>
            </span>
            <ArrowUpRight size={20} className="text-white transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </span>
        </Link>
      ))}
    </div>
  );
}
