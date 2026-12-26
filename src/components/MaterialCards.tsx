import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const cards = [
  { to: '/products/metal-facades', img: '/products/covers/metal-install.webp', title: 'Metal Façades', note: 'Pan-India & international' },
  { to: '/products/wpc', img: '/products/covers/wpc-samples.webp', title: 'WPC Systems', note: 'Louvers & decking · Pan-India' },
  { to: '/products/acp', img: '/products/covers/acp-install.webp', title: 'ACP & HPL', note: 'Available in Delhi NCR only' },
];

// Phones: tall cards that stack over one another while scrolling. Desktop: three columns.
export default function MaterialCards() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {cards.map((c, i) => (
        <div key={c.to} className="sticky md:static" style={{ top: `${88 + i * 14}px` }}>
          <Link to={c.to} className="on-media group relative block h-[62svh] max-h-[520px] md:h-[560px] md:max-h-none overflow-hidden rounded-[28px] bg-neutral-900 shadow-2xl active:scale-[.98] transition-transform">
            <img src={c.img} alt={`${c.title} elevation`} decoding="async" className="absolute inset-0 w-full h-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105 motion-reduce:transition-none" />
            <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
            <span className="absolute inset-x-6 bottom-6 flex items-end justify-between gap-3">
              <span>
                <span className="block text-3xl font-light text-white">{c.title}</span>
                <span className="block text-sm text-white/75 mt-1">{c.note}</span>
              </span>
              <span className="shrink-0 grid place-items-center w-12 h-12 rounded-full bg-white text-black"><ArrowUpRight size={20} /></span>
            </span>
          </Link>
        </div>
      ))}
    </div>
  );
}
