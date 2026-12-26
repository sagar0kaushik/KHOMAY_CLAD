import { Link } from 'react-router-dom';

const areas = ['Delhi', 'Gurugram', 'Noida', 'Faridabad', 'Ghaziabad'];
const details = [
  ['What we do', 'Custom ACP elevation fabrication and cassette execution, and exterior HPL compact rain-screens.'],
  ['Grades', 'Class A2 and B-s1 fire-retardant ACP. EN-438 certified exterior HPL.'],
  ['How to start', 'Send your drawing or a site photo with your location. We review it and contact you.'],
];

export default function AcpPage() {
  return (
    <div className="bg-black text-white min-h-screen px-5 pt-32 pb-20">
      <div className="max-w-3xl mx-auto text-center">
        <p className="inline-block rounded-full border border-[#295bff] px-4 py-2 text-xs uppercase tracking-widest">Delhi NCR region only</p>
        <h1 className="mt-6 text-4xl md:text-6xl font-light">ACP &amp; HPL elevation</h1>
        <p className="mt-4 text-neutral-400">ACP support is available only in the NCR region. We do not take up ACP work outside it.</p>
        <ul className="mt-6 flex flex-wrap justify-center gap-2">
          {areas.map(a => <li key={a} className="rounded-full border border-white/15 px-4 py-2 text-sm">{a}</li>)}
        </ul>
        <dl className="mt-10 text-left">
          {details.map(([term, text]) => (
            <div key={term} className="grid md:grid-cols-[1fr_2fr] gap-2 border-t border-white/10 py-5">
              <dt className="text-white">{term}</dt>
              <dd className="text-neutral-400">{text}</dd>
            </div>
          ))}
        </dl>
        <Link to="/send-a-drawing" className="mt-6 inline-block rounded-full bg-white text-black px-7 py-4 text-sm font-medium">Enquire for NCR</Link>
      </div>
    </div>
  );
}
