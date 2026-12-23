import { Link } from 'react-router-dom';
export default function ElevationServices({ compact = false }: { compact?: boolean }) {
  return <section className="section-padding py-20 max-w-content mx-auto border-t border-white/10" aria-labelledby="elevation-services-title">
    <span className="text-xs uppercase tracking-widest text-neutral-400">Facade design / Manufacturing / Fabrication</span>
    <h2 id="elevation-services-title" className="text-3xl md:text-5xl leading-tight mt-5 mb-6 max-w-4xl">House front elevations and metal facades, designed around your building.</h2>
    <div className="grid md:grid-cols-2 gap-8 text-sm leading-relaxed text-neutral-400">
      <p>KHOMAY CLAD works with homeowners, architects and developers on exterior elevation design, material selection and facade fabrication. From a house front elevation in Gurugram to a commercial metal exterior facade in Delhi, we help translate architectural drawings into coordinated cladding and screen systems.</p>
      <p>Our material range includes parametric metal facades, perforated aluminium panels, kinetic screens, architectural fins, WPC louvers, ACP panels and HPL exterior cladding. Metal and WPC systems serve projects across India; custom ACP and HPL fabrication is offered for Delhi NCR.</p>
    </div>
    <div className="flex flex-wrap gap-4 mt-8">
      <Link className="fill-button inline-flex px-6 py-3 rounded-full bg-[#e9e6de] text-black text-sm" to={compact ? '/services/house-front-elevation' : '/send-a-drawing'}>{compact ? 'Explore elevation services' : 'Discuss your elevation drawing'}</Link>
      <Link className="inline-flex items-center text-sm underline underline-offset-4" to="/products/metal-facades">Metal facade systems</Link>
    </div>
    {!compact && <div className="grid md:grid-cols-2 gap-10 mt-16">
      <div><h3 className="text-xl mb-4">Residential and commercial exteriors</h3><p className="text-neutral-400 text-sm leading-relaxed">For house elevations, villa fronts, balconies and exterior feature walls, we consider proportion, privacy, daylight, ventilation and the relationship between materials. Commercial facade briefs may call for large-format cassettes, perforated screens or a distinctive parametric envelope. Final specifications depend on your drawings, site conditions and engineering review.</p></div>
      <div><h3 className="text-xl mb-4">Manufacturing and fabrication</h3><p className="text-neutral-400 text-sm leading-relaxed">Metal fabrication is based in Nathupur, Sonipat, with WPC production in Rai Industrial Area. The team coordinates material selection, panel and profile detailing, sub-frame requirements and fabrication planning. Send elevations and site photographs to discuss scope, finishes and delivery for your project.</p></div>
      <div><h3 className="text-xl mb-4">Gurugram, Delhi NCR and India</h3><p className="text-neutral-400 text-sm leading-relaxed">We welcome exterior elevation enquiries from Gurugram (Gurgaon), Delhi, Noida, Faridabad and Ghaziabad. Metal facade and WPC enquiries are also welcomed from across India. Project scope, installation coordination, transport and timelines are agreed during consultation; service coverage does not imply a local office in every city.</p></div>
      <div><h3 className="text-xl mb-4">Speak with the studio principals</h3><p className="text-neutral-400 text-sm leading-relaxed">Mayank Khurana focuses on metal architecture facades and pan-India WPC systems. Khusvendra Sharma focuses on ACP elevation engineering in Delhi NCR and technical cladding. Both are partners and studio principals at KHOMAY CLAD.</p><Link to="/about" className="inline-block mt-4 underline underline-offset-4 text-sm">Meet Mayank Khurana and Khusvendra Sharma</Link></div>
    </div>}
    {!compact && <div className="mt-16 max-w-3xl"><h3 className="text-2xl mb-6">Planning your exterior elevation</h3>{[
      ['Which material is right for a house front elevation?', 'The choice depends on the architectural design, exposure, maintenance needs and budget. Metal screens and fins can add depth and shade; WPC offers a timber-like appearance; ACP and HPL provide other exterior finish options. The team can review these against your drawings.'],
      ['Can you fabricate a custom metal facade?', 'Share your concept, dimensions and elevation drawings. We can discuss parametric surfaces, perforated panels, folded cassettes and other metal systems, subject to detailing and fabrication feasibility.'],
      ['What should I send for an elevation consultation?', 'Send your site location, elevation drawings or sketches, approximate dimensions, photographs and preferred finishes. Include your intended timeline so the team can discuss a suitable next step.']
    ].map(([question, answer]) => <details key={question} className="py-5 border-b border-white/15"><summary className="cursor-pointer text-base">{question}</summary><p className="text-sm text-neutral-400 leading-relaxed mt-4">{answer}</p></details>)}</div>}
  </section>;
}
