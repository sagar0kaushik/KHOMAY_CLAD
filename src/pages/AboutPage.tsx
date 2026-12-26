import { lazy, Suspense, useEffect, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import Owners from '../components/Owners';

const ConceptToCreationJourney = lazy(() => import('../components/ConceptToCreationJourney'));

const Row = ({ tag, title, children }: { tag: string; title: string; children: ReactNode }) => (
  <details className="group border-b border-white/10">
    <summary className="flex items-center justify-between gap-4 cursor-pointer list-none py-5">
      <span><span className="block text-xs uppercase tracking-widest text-neutral-500">{tag}</span><span className="text-xl md:text-2xl font-light text-white">{title}</span></span>
      <Plus size={18} className="shrink-0 transition-transform duration-300 group-open:rotate-45" />
    </summary>
    <div className="pb-6 text-neutral-400 leading-relaxed">{children}</div>
  </details>
);
const More = ({ to, children }: { to: string; children: ReactNode }) => <Link to={to} className="mt-3 inline-block py-2 text-white underline">{children}</Link>;
const Title = ({ children }: { children: ReactNode }) => <h2 className="reveal mt-14 mb-2 text-3xl md:text-4xl font-light text-white">{children}</h2>;

export default function AboutPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return (
    <div className="bg-black text-white">
      {mounted ? <Suspense fallback={<div className="min-h-screen" />}><ConceptToCreationJourney /></Suspense> : <div className="min-h-screen" />}
      <div className="about-wrap max-w-3xl mx-auto px-5 py-10">
        <Title>Materials and reach</Title>
        <Row tag="Priority 01 · Pan-India and global" title="Metal Architecture Façades">
          <p>Our primary architectural specialty. Sculptural 3D folded cassettes, parametric perforated screens, kinetic surfaces and aerodynamic fins, engineered and executed across India and on international landmark developments. Plant: Nathupur, Sonipat.</p>
          <More to="/products/metal-facades">Explore metal</More>
        </Row>
        <Row tag="Priority 02 · Pan-India" title="WPC Systems & Louvers">
          <p>Nationwide supply and engineered installation of high-density wood-plastic composite fluted louvers, decking and ceiling baffles, designed to resist warping and weather across India's coastal and tropical climates. Plant: Rai Industrial Area, Sonipat.</p>
          <More to="/products/wpc">View WPC</More>
        </Row>
        <Row tag="Priority 03 · Delhi NCR only" title="ACP & HPL Cladding">
          <p>High-precision ACP elevation fabrication and cassette execution, exclusively for Delhi NCR (Delhi, Gurugram, Noida, Faridabad and Ghaziabad), alongside EN-438 certified exterior HPL compact rain-screens. Grades: Class A2 and B-s1 fire-retardant.</p>
          <More to="/products/acp">View ACP</More>
        </Row>
        <Title>Plants in Sonipat</Title>
        <p className="text-neutral-400">Direct ownership and technical collaboration across two dedicated facilities for fabrication precision and batch consistency.</p>
        <Row tag="Facility 01 · Metal" title="Nathupur, Sonipat">
          <p>Multi-axis CNC routing beds, fiber laser cutting, hydraulic sheet bending, PVD coating booths and assembly lines. Output: parametric screens, 3D cassettes, kinetic tiles, fins and perforated panels.</p>
        </Row>
        <Row tag="Facility 02 · Composite" title="Rai Industrial Area, Sonipat">
          <p>High-capacity WPC extrusion and co-extrusion with proprietary mould tooling. Output: fluted louvers, interlocking cladding, UV-shielded decking and ceiling baffles.</p>
        </Row>
        <Title>Metal engineering</Title>
        <Row tag="Priority 01" title="Precision architectural metalcraft">
          <p>Computational parametric surface modelling, structural wind load analysis and CNC tooling deliver turnkey metal elevations from concept to execution. Featured systems: Coin Matrix, Leaf Matrix, Perforated Panels, Kinetic Facades, Rafters and Cassettes.</p>
          <More to="/send-a-drawing">Submit your drawing</More>
        </Row>
      </div>
      <Owners />
      <p className="max-w-xl mx-auto px-5 text-center text-neutral-400">Every drawing, specification and enquiry is reviewed directly by our founding partners.</p>
      <div className="py-10 text-center"><Link to="/contact" className="inline-block rounded-full bg-white text-black px-7 py-4 text-sm font-medium">Discuss your elevation</Link></div>
    </div>
  );
}
