import { useState } from 'react';
import { Link } from 'react-router-dom';
import { owners } from '../data/owners';

// Tap a founder to see what they look after.
export default function Owners() {
  const [id, setId] = useState(owners[0].id);
  const owner = owners.find(o => o.id === id)!;
  return (
    <section className="owners max-w-4xl mx-auto px-5 py-14 md:py-20 text-center">
      <h2 className="reveal text-3xl md:text-5xl font-light text-white">Meet the founders</h2>
      <div className="mt-8 flex justify-center gap-6">
        {owners.map(o => (
          <button key={o.id} type="button" aria-pressed={o.id === id} onClick={() => setId(o.id)} className="w-32 active:scale-95 transition-transform">
            <span className={`mx-auto grid place-items-center rounded-full border text-xl transition-all duration-300 ${o.id === id ? 'w-24 h-24 border-[#295bff] bg-[#295bff]/20 text-white' : 'w-20 h-20 my-2 border-white/15 text-neutral-500'}`}>
              {o.name.split(' ').map(w => w[0]).join('')}
            </span>
            <span className={`mt-3 block text-sm ${o.id === id ? 'text-white' : 'text-neutral-500'}`}>{o.name}</span>
          </button>
        ))}
      </div>
      <div aria-live="polite" className="mt-8 rounded-3xl border border-white/15 bg-[#0d0d0d] p-6 md:p-10">
        <p className="text-xs uppercase tracking-widest text-neutral-500">{owner.role}</p>
        <p className="mt-3 text-xl md:text-2xl font-light text-white">{owner.focusArea}</p>
        <Link to={owner.consultLink} className="mt-6 inline-block rounded-full bg-white text-black px-7 py-4 text-sm font-medium active:scale-95 transition-transform">Start a project</Link>
      </div>
    </section>
  );
}
