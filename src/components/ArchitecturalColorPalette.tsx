import { useState } from 'react';
import { Link } from 'react-router-dom';

// AkzoNobel Interpon D2525 Structura shades.
const shades = [['RAL 9016', 'YA316F', '#f1f0ea'], ['RAL 9010', 'YA310F', '#f1ece1'], ['RAL 1013', 'YD313F', '#e3d9c6'], ['RAL 1015', 'YD315F', '#e6d2b5'], ['RAL 7035', 'YL335F', '#c5c7c4'], ['RAL 7016', 'YL316F', '#383e42'], ['RAL 7024', 'YL324F', '#474a51'], ['RAL 7022', 'YL322F', '#4b4d46'], ['RAL 9005', 'YN305F', '#0e0e10'], ['RAL 8014', 'YM314F', '#4a3526'], ['RAL 8019', 'YM319F', '#3d3635'], ['RAL 3005', 'YG305F', '#5e2028'], ['RAL 5010', 'YJ310F', '#0e4c92'], ['RAL 6005', 'YK305F', '#114232']];

export default function ArchitecturalColorPalette() {
  const [i, setI] = useState(5);
  const [ral, code, hex] = shades[i];
  return (
    <section className="palette max-w-3xl mx-auto px-5 py-14 md:py-20 text-center">
      <h2 className="text-3xl md:text-5xl font-light text-white">Name a shade.<br />We'll match it.</h2>
      <p className="mt-3 text-neutral-400">Interpon powder coating shades only.</p>
      <div className="on-media mt-6 h-40 rounded-3xl transition-colors duration-500" style={{ background: hex }} />
      <p aria-live="polite" className="mt-4 text-xl font-light text-white">{ral} <span className="text-sm font-mono text-neutral-500">Interpon D2525 · {code}</span></p>
      <div className="mt-5 flex flex-wrap justify-center gap-3">
        {shades.map(([r, c, h], n) => (
          <button key={c} type="button" aria-label={r} aria-pressed={n === i} onClick={() => setI(n)} className={`w-12 h-12 rounded-full border-2 p-[2px] ${n === i ? 'border-[#295bff] scale-110' : 'border-white/30'}`}>
            <span className="on-media block w-full h-full rounded-full" style={{ background: h }} />
          </button>
        ))}
      </div>
      <p className="mt-5 text-xs text-neutral-500">Screen colours are indicative. Approve a physical sample before ordering.</p>
      <Link to="/contact" className="mt-5 inline-block rounded-full bg-white text-black px-7 py-4 text-sm font-medium">Request a sample</Link>
    </section>
  );
}

export { ArchitecturalColorPalette };
