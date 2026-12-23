import { metalSystems } from '../data/metalSystems';
import { Link } from 'react-router-dom';
import { ArrowRight, Layers, Trees, Shield, Globe, MapPin } from 'lucide-react';
import ArchitecturalColorPalette from '../components/ArchitecturalColorPalette';

export default function ProductsPage() {
  return (
    <main className="bg-black text-[#F5F5F3] pt-32 pb-28 selection:bg-[#E9E6DE]/20 selection:text-white">
      {/* ============================================================
          PRODUCT PAGE HERO INTRO
      ============================================================ */}
      <section className="section-padding max-w-content mx-auto mb-16">
        <span className="text-[11px] font-mono uppercase tracking-wide-arch text-[#737373] block mb-3">
          MATERIAL LIBRARY / 00
        </span>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-4">
          <h1 className="text-hero font-light tracking-tight leading-[0.98]">
            <span>A material for</span>
            <br />
            <span className="text-[#737373] italic font-serif">every ambition.</span>
          </h1>
          <p className="text-sm sm:text-base text-[#A3A3A3] max-w-md font-light leading-relaxed">
            Carefully curated architectural surfaces and engineered envelope systems designed for timeless, high-performance exterior elevations.
          </p>
        </div>
      </section>

      {/* ============================================================
          QUICK SELECTOR CONTROLS (PRIORITY ORDER)
      ============================================================ */}
      <section className="section-padding max-w-content mx-auto mb-20">
        <div className="flex flex-wrap items-center justify-between gap-4 p-5 rounded-2xl bg-[#080808] border border-[#262626]">
          <span className="text-[11px] font-mono uppercase tracking-wide-arch text-[#737373]">
            REPRESENTATION HIERARCHY:
          </span>
          <div className="flex flex-wrap gap-3">
            <a
              href="#metal-facades-section"
              className="px-5 py-2.5 rounded-full bg-[#295BFF]/15 border border-[#295BFF]/40 hover:border-[#295BFF] text-xs uppercase tracking-architectural text-white transition-all flex items-center gap-2 shadow"
            >
              <Shield size={13} className="text-[#295BFF]" />
              <span>01 // Metal Façades (Pan-India)</span>
            </a>
            <a
              href="#wpc-section"
              className="px-5 py-2.5 rounded-full bg-[#141414] border border-[#262626] hover:border-white/30 text-xs uppercase tracking-architectural text-[#A3A3A3] hover:text-white transition-all flex items-center gap-2"
            >
              <Trees size={13} className="text-[#E9E6DE]" />
              <span>02 // WPC Catalogue (Pan-India)</span>
            </a>
            <a
              href="#acp-section"
              className="px-5 py-2.5 rounded-full bg-[#141414] border border-[#262626] hover:border-white/30 text-xs uppercase tracking-architectural text-[#A3A3A3] hover:text-white transition-all flex items-center gap-2"
            >
              <Layers size={13} className="text-[#E9E6DE]" />
              <span>03 // ACP &amp; HPL On-Demand (Delhi NCR)</span>
            </a>
          </div>
        </div>
      </section>

      {/* ============================================================
          COLLECTION 01 — METAL FAÇADES (FLAGSHIP // PRIORITY 01)
      ============================================================ */}
      <section id="metal-facades-section" className="section-padding max-w-content mx-auto mb-28 scroll-mt-28">
        <div className="rounded-3xl bg-[#090C16] border-2 border-[#295BFF]/40 overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-[0_20px_50px_rgba(41,91,255,0.15)]">
          <div className="lg:col-span-7 p-8 sm:p-14 lg:p-16 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="text-[11px] font-mono uppercase tracking-wide-arch text-[#295BFF] font-medium">
                  01 // ARCHITECTURAL METAL SYSTEMS
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-widest bg-[#295BFF] text-white flex items-center gap-1">
                  <Globe size={10} />
                  <span>Pan-India &amp; Global</span>
                </span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-light tracking-tight text-white mb-4">
                Metal Façade Systems
              </h2>
              <p className="text-[#cfd1d5] text-sm sm:text-base leading-relaxed mb-4 font-light">
                Our primary architectural specialty. Expressive metal envelopes that deliver volumetric depth, parametric articulation, and structural precision. Bringing award-winning engineering and bespoke fabrication to landmark developments across Pan-India and overseas.
              </p>
              <p className="text-xs font-mono text-[#A5A8AE] mb-6">
                Featured systems include Coin Matrix, Leaf Matrix, Perforated Panels, Louvers, Shingles, and Kinetic Facades.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 py-6 border-y border-white/10 text-xs font-mono text-[#cfd1d5] mb-8">
                <div>
                  <span className="text-white block font-sans text-sm mb-0.5">{metalSystems.length} Systems</span>
                  <span>Engineered Profiles</span>
                </div>
                <div>
                  <span className="text-[#E9E6DE] block font-sans text-sm mb-0.5">Bespoke CNC</span>
                  <span>Parametric Tooling</span>
                </div>
                <div>
                  <span className="text-white block font-sans text-sm mb-0.5">Nathupur</span>
                  <span>Sonipat Metal Plant</span>
                </div>
              </div>
            </div>
            <div>
              <Link
                to="/products/metal-facades"
                className="px-7 py-3.5 rounded-full text-xs uppercase tracking-architectural font-medium bg-[#295BFF] hover:bg-[#2049d4] text-white transition-all inline-flex items-center gap-2 shadow-lg shadow-[#295BFF]/30"
              >
                <span>Explore Metal Façade Systems</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5 relative aspect-[4/3] lg:aspect-auto bg-neutral-900 overflow-hidden">
            <img
              src="/products/covers/metal.webp"
              alt="Metal Facade Systems"
              className="w-full h-full object-cover transition-transform duration-700 "
            />
          </div>
        </div>
      </section>

      {/* ============================================================
          COLLECTION 02 — WPC EXTERIOR SYSTEMS (CATALOGUE // PAN-INDIA)
      ============================================================ */}
      <section id="wpc-section" className="section-padding max-w-content mx-auto mb-28 scroll-mt-28">
        <div className="rounded-3xl bg-[#080808] border border-[#262626] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-5 order-2 lg:order-1 relative aspect-[4/3] lg:aspect-auto bg-neutral-900 overflow-hidden">
            <img
              src="/products/covers/wpc.webp"
              alt="WPC Architectural Systems and Fluted Louvers"
              className="w-full h-full object-contain bg-black transition-transform duration-700 "
            />
          </div>
          <div className="lg:col-span-7 order-1 lg:order-2 p-8 sm:p-14 lg:p-16 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="text-[11px] font-mono uppercase tracking-wide-arch text-[#737373]">
                  02 // EXTERIOR TIMBER ALTERNATIVE &amp; LOUVERS
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-widest bg-white/10 text-[#E9E6DE] border border-white/15 flex items-center gap-1">
                  <Globe size={10} />
                  <span>Pan-India Catalogue</span>
                </span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-light tracking-tight text-[#F5F5F3] mb-4">
                WPC Exterior Systems
              </h2>
              <p className="text-[#A3A3A3] text-sm sm:text-base leading-relaxed mb-6 font-light">
                Explore our full architectural catalogue of co-extruded wood-polymer composite systems. Fluted louvers, exterior siding planks, ceiling baffles, and outdoor decking manufactured with 360° polymer shield protection at our Rai, Sonipat plant. Complete resistance to termite rot, moisture warping, and UV weathering across all Indian states.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 py-6 border-y border-[#1F1F1F] text-xs font-mono text-[#737373] mb-8">
                <div>
                  <span className="text-white block font-sans text-sm mb-0.5">8 Systems</span>
                  <span>Architectural Catalogue</span>
                </div>
                <div>
                  <span className="text-white block font-sans text-sm mb-0.5">360° Shield</span>
                  <span>Co-Extruded Armour</span>
                </div>
                <div>
                  <span className="text-white block font-sans text-sm mb-0.5">Rai, Sonipat</span>
                  <span>Extrusion Works</span>
                </div>
              </div>
            </div>
            <div>
              <Link
                to="/products/wpc"
                className="fill-button px-7 py-3.5 rounded-full text-xs uppercase tracking-architectural font-medium bg-[#E9E6DE] text-black hover:bg-white transition-all inline-flex items-center gap-2"
              >
                <span>Explore Dedicated WPC Catalogue</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          COLLECTION 03 — ACP & HPL ON-DEMAND (EXCLUSIVELY DELHI NCR)
      ============================================================ */}
      <section id="acp-section" className="section-padding max-w-content mx-auto mb-28 scroll-mt-28">
        <div className="rounded-3xl bg-[#080808] border border-amber-500/25 overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-[0_20px_50px_rgba(245,158,11,0.06)]">
          <div className="lg:col-span-7 p-8 sm:p-14 lg:p-16 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="text-[11px] font-mono uppercase tracking-wide-arch text-amber-400">
                  03 // ACCORDING TO YOUR DEMAND
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-widest bg-amber-500/15 text-amber-300 border border-amber-500/30 flex items-center gap-1">
                  <MapPin size={10} />
                  <span>Delhi NCR Region Only</span>
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight text-[#F5F5F3] mb-4">
                We provide according to your demand in the Delhi NCR region.
              </h2>
              <p className="text-[#A3A3A3] text-sm sm:text-base leading-relaxed mb-6 font-light">
                No rigid fixed catalogue constraints. From high-grade aluminium composite panels (ACP) to EN-438 compact exterior high-pressure laminates (HPL), we engineer and fabricate bespoke elevation packages tailored directly to your elevation drawings across Delhi, Gurugram, Noida, Faridabad, and Ghaziabad.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 py-6 border-y border-[#1F1F1F] text-xs font-mono text-[#737373] mb-8">
                <div>
                  <span className="text-white block font-sans text-sm mb-0.5">3 / 4 / 6 mm</span>
                  <span>Custom Sheet Gauge</span>
                </div>
                <div>
                  <span className="text-amber-300 block font-sans text-sm mb-0.5">Any RAL Shade</span>
                  <span>Physical Swatch Match</span>
                </div>
                <div>
                  <span className="text-white block font-sans text-sm mb-0.5">48–72h</span>
                  <span>NCR Site Dispatch</span>
                </div>
              </div>
            </div>
            <div>
              <Link
                to="/products/acp"
                className="fill-button px-7 py-3.5 rounded-full text-xs uppercase tracking-architectural font-medium bg-[#E9E6DE] text-black hover:bg-white transition-all inline-flex items-center gap-2"
              >
                <span>Request On-Demand ACP / HPL (Delhi NCR)</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5 relative aspect-[4/3] lg:aspect-auto bg-neutral-900 overflow-hidden">
            <img
              src="/products/covers/acp.webp"
              alt="ACP & HPL Custom Fabrication for Delhi NCR"
              className="w-full h-full object-contain bg-black transition-transform duration-700 "
            />
          </div>
        </div>
      </section>

      {/* ============================================================
          COLOR PALETTE & COATING SPECIFICATION LIBRARY
      ============================================================ */}
      <section className="section-padding max-w-content mx-auto mt-8 mb-20">
        <ArchitecturalColorPalette />
      </section>
    </main>
  );
}
