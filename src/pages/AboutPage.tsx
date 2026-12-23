import { lazy, Suspense, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageSquare, ArrowUpRight, ArrowRight, Shield, Trees, Layers, MapPin, Globe, Sparkles, Factory, Cpu } from 'lucide-react';
import { owners } from '../data/owners';
const ConceptToCreationJourney = lazy(() => import('../components/ConceptToCreationJourney'));

export default function AboutPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return (
    <main className="bg-black text-[#F5F5F3] pt-16 pb-28 selection:bg-[#E9E6DE]/20 selection:text-white">
      {/* ============================================================
          3D SCROLL-TRIGGERED "FROM CONCEPT. TO CREATION." JOURNEY
      ============================================================ */}
      {mounted ? <Suspense fallback={<div className="min-h-screen" />}><ConceptToCreationJourney /></Suspense> : <div className="min-h-screen" />}

      {/* ============================================================
          SECTION 01: STRATEGIC MATERIAL PRIORITIES & TERRITORY
      ============================================================ */}
      <section className="section-padding max-w-content mx-auto my-28 border-t border-[#262626] pt-24">
        <div className="mb-14">
          <span className="text-[11px] font-mono uppercase tracking-wide-arch text-[#737373] block mb-3">
            01 // CORE REPRESENTATION &amp; TERRITORY
          </span>
          <h2 className="text-3xl sm:text-5xl font-light tracking-tight text-[#F5F5F3] mb-4">
            Specialized Material Hierarchy &amp; Geographic Reach
          </h2>
          <p className="text-sm sm:text-base text-[#A3A3A3] max-w-2xl font-light leading-relaxed">
            KHOMAY CLAD structures its elevation capabilities into three distinct tiers with clear geographic execution mandates.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Priority 1: Metal Architecture Facades (PAN-INDIA & GLOBAL) */}
          <Link
            to="/products/metal-facades"
            className="group relative p-8 rounded-3xl bg-[#0B0D13] border-2 border-[#295BFF]/40 hover:border-[#295BFF] transition-all flex flex-col justify-between shadow-[0_15px_40px_rgba(41,91,255,0.12)]  duration-500"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-xl bg-[#295BFF]/15 border border-[#295BFF]/30 flex items-center justify-center">
                  <Shield size={22} className="text-[#295BFF]" />
                </div>
                <span className="px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-widest bg-[#295BFF] text-white font-medium flex items-center gap-1.5 shadow">
                  <Globe size={11} />
                  <span>PRIORITY 01 // PAN-INDIA</span>
                </span>
              </div>
              <span className="text-[10px] font-mono uppercase tracking-wide-arch text-[#737373] block mb-1">
                FLAGSHIP VERTICAL // ARCHITECTURAL METAL ENVELOPES
              </span>
              <h3 className="text-2xl sm:text-3xl font-light text-white group-hover:text-[#295BFF] mb-3 transition-colors">
                Metal Architecture Façades
              </h3>
              <p className="text-xs sm:text-sm text-[#A3A3A3] leading-relaxed mb-6 font-light">
                Our primary architectural specialty. Sculptural 3D folded cassettes, parametric perforated screens, kinetic surfaces, and aerodynamic fins engineered and executed across Pan-India and international landmark developments.
              </p>
              <div className="space-y-2 text-[11px] font-mono text-[#cfd1d5] border-t border-white/10 pt-4 mb-6">
                <div className="flex items-center gap-2">
                  <Factory size={13} className="text-[#295BFF] shrink-0" />
                  <span>Plant: Nathupur, Sonipat</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#295BFF] shrink-0" />
                  <span>Coverage: Pan-India &amp; Global</span>
                </div>
              </div>
            </div>
            <span className="text-xs uppercase tracking-architectural text-[#295BFF] font-medium inline-flex items-center gap-1.5 group-hover:gap-2.5 transition-all">
              <span>Explore Metal Architecture</span>
              <ArrowUpRight size={14} />
            </span>
          </Link>

          {/* Priority 2: WPC Louvers & Systems (PAN-INDIA) */}
          <Link
            to="/products/wpc-hpl"
            className="group relative p-8 rounded-3xl bg-[#080808] border border-[#262626] hover:border-white/40 transition-all flex flex-col justify-between  duration-500"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                  <Trees size={22} className="text-[#E9E6DE]" />
                </div>
                <span className="px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-widest bg-white/10 text-[#E9E6DE] border border-white/15 flex items-center gap-1.5">
                  <Globe size={11} />
                  <span>PRIORITY 02 // PAN-INDIA</span>
                </span>
              </div>
              <span className="text-[10px] font-mono uppercase tracking-wide-arch text-[#737373] block mb-1">
                EXTERIOR TIMBER ALTERNATIVE // CO-EXTRUDED
              </span>
              <h3 className="text-2xl sm:text-3xl font-light text-[#F5F5F3] group-hover:text-white mb-3 transition-colors">
                WPC Systems &amp; Louvers
              </h3>
              <p className="text-xs sm:text-sm text-[#A3A3A3] leading-relaxed mb-6 font-light">
                Nationwide supply and engineered installation of high-density wood-plastic composite fluted louvers, decking, and ceiling baffles. Zero-warping and weather-resistant across all Indian coastal and tropical climates.
              </p>
              <div className="space-y-2 text-[11px] font-mono text-[#737373] border-t border-[#1F1F1F] pt-4 mb-6">
                <div className="flex items-center gap-2 text-[#E9E6DE]">
                  <Factory size={13} className="text-[#E9E6DE] shrink-0" />
                  <span>Plant: Rai Industrial Area, Sonipat</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E9E6DE] shrink-0" />
                  <span>Coverage: Nationwide (Pan-India)</span>
                </div>
              </div>
            </div>
            <span className="text-xs uppercase tracking-architectural text-[#E9E6DE] inline-flex items-center gap-1.5 group-hover:gap-2.5 transition-all">
              <span>View WPC Catalogue</span>
              <ArrowUpRight size={14} />
            </span>
          </Link>

          {/* Priority 3: ACP Cladding (EXCLUSIVELY DELHI NCR) & HPL */}
          <Link
            to="/products/acp"
            className="group relative p-8 rounded-3xl bg-[#080808] border border-[#262626] hover:border-white/40 transition-all flex flex-col justify-between  duration-500"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                  <Layers size={22} className="text-[#E9E6DE]" />
                </div>
                <span className="px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-widest bg-amber-500/15 text-amber-300 border border-amber-500/30 flex items-center gap-1.5">
                  <MapPin size={11} />
                  <span>PRIORITY 03 // DELHI NCR ONLY</span>
                </span>
              </div>
              <span className="text-[10px] font-mono uppercase tracking-wide-arch text-[#737373] block mb-1">
                PRECISION FABRICATION // REGIONAL FOCUS
              </span>
              <h3 className="text-2xl sm:text-3xl font-light text-[#F5F5F3] group-hover:text-white mb-3 transition-colors">
                ACP &amp; HPL Cladding
              </h3>
              <p className="text-xs sm:text-sm text-[#A3A3A3] leading-relaxed mb-6 font-light">
                High-precision ACP elevation fabrication and cassette execution focused exclusively for Delhi NCR (Delhi, Gurugram, Noida, Faridabad &amp; Ghaziabad), alongside EN-438 certified exterior HPL compact rain-screens.
              </p>
              <div className="space-y-2 text-[11px] font-mono text-[#737373] border-t border-[#1F1F1F] pt-4 mb-6">
                <div className="flex items-center gap-2 text-amber-300">
                  <MapPin size={13} className="shrink-0" />
                  <span>Scope: Delhi, Gurugram, Noida &amp; NCR</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                  <span>Grades: Class A2 &amp; B-s1 Fire-Retardant</span>
                </div>
              </div>
            </div>
            <span className="text-xs uppercase tracking-architectural text-[#E9E6DE] inline-flex items-center gap-1.5 group-hover:gap-2.5 transition-all">
              <span>View ACP Library (Delhi NCR)</span>
              <ArrowUpRight size={14} />
            </span>
          </Link>
        </div>
      </section>

      {/* ============================================================
          SECTION 02: DEDICATED MANUFACTURING INFRASTRUCTURE
      ============================================================ */}
      <section className="section-padding max-w-content mx-auto mb-28 border-t border-[#262626] pt-24">
        <div className="mb-12">
          <span className="text-[11px] font-mono uppercase tracking-wide-arch text-[#295BFF] block mb-3 font-medium">
            02 // MANUFACTURING INFRASTRUCTURE &amp; FACILITIES
          </span>
          <h2 className="text-3xl sm:text-5xl font-light tracking-tight text-[#F5F5F3] mb-4">
            Production Plants in Sonipat, Haryana
          </h2>
          <p className="text-sm sm:text-base text-[#A3A3A3] max-w-2xl font-light leading-relaxed">
            Direct ownership and technical collaboration across two dedicated industrial facilities ensure micro-millimetre fabrication precision and batch consistency.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Metal Architecture Plant: Nathupur, Sonipat */}
          <div className="p-8 sm:p-12 rounded-3xl bg-[#0A0D18] border-2 border-[#295BFF]/30 flex flex-col justify-between shadow-xl">
            <div>
              <div className="flex items-center justify-between gap-4 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-[#295BFF]/15 border border-[#295BFF]/30 flex items-center justify-center text-[#295BFF]">
                  <Cpu size={24} />
                </div>
                <span className="px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-widest bg-[#295BFF] text-white font-medium">
                  METAL FABRICATION
                </span>
              </div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#E9E6DE] block mb-1">
                FACILITY 01 // METAL ARCHITECTURE DIVISION
              </span>
              <h3 className="text-2xl sm:text-3xl font-light text-white mb-3">
                Nathupur, Sonipat Plant
              </h3>
              <p className="text-xs sm:text-sm text-[#cfd1d5] leading-relaxed mb-6 font-light">
                Dedicated metal facade fabrication facility equipped with multi-axis CNC routing beds, fiber laser cutting units, hydraulic sheet bending machines, PVD coating booths, and assembly lines for parametric 3D cassettes, fins, and perforated panels.
              </p>
              <div className="space-y-2 text-xs font-mono text-[#A5A8AE] border-t border-white/10 pt-4">
                <div className="flex items-center gap-2">
                  <MapPin size={13} className="text-[#295BFF]" />
                  <span>Location: Nathupur, Sonipat, Haryana</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield size={13} className="text-[#295BFF]" />
                  <span>Output: Parametric Screens, 3D Cassettes, Kinetic Tiles</span>
                </div>
              </div>
            </div>
          </div>

          {/* WPC Extrusion Plant: Rai Industrial Area, Sonipat */}
          <div className="p-8 sm:p-12 rounded-3xl bg-[#080808] border border-[#262626] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-[#E9E6DE]">
                  <Factory size={24} />
                </div>
                <span className="px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-widest bg-white/10 text-[#E9E6DE] border border-white/15">
                  WPC EXTRUSION
                </span>
              </div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#737373] block mb-1">
                FACILITY 02 // COMPOSITE DIVISION
              </span>
              <h3 className="text-2xl sm:text-3xl font-light text-white mb-3">
                Rai Industrial Area, Sonipat
              </h3>
              <p className="text-xs sm:text-sm text-[#A3A3A3] leading-relaxed mb-6 font-light">
                High-capacity wood-plastic composite extrusion and co-extrusion profile plant. Features proprietary mold tooling for fluted exterior louvers, interlocking cladding panels, UV-shielded composite decking, and exterior ceiling baffles.
              </p>
              <div className="space-y-2 text-xs font-mono text-[#737373] border-t border-[#1F1F1F] pt-4">
                <div className="flex items-center gap-2 text-[#E9E6DE]">
                  <MapPin size={13} />
                  <span>Location: Rai Industrial Area, Sonipat, Haryana</span>
                </div>
                <div className="flex items-center gap-2">
                  <Trees size={13} />
                  <span>Output: Fluted Louvers, Decking, Wall Cladding Baffles</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 03: ADVANCED METAL ENGINEERING & FABRICATION
      ============================================================ */}
      <section className="section-padding max-w-content mx-auto mb-28">
        <div className="p-8 sm:p-14 rounded-3xl bg-[#080808] border border-[#262626] flex flex-col lg:flex-row lg:items-center justify-between gap-8 shadow-2xl">
          <div className="max-w-2xl">
            <span className="text-[11px] font-mono uppercase tracking-wide-arch text-[#E9E6DE] block mb-2 font-medium flex items-center gap-2">
              <Sparkles size={13} />
              <span>BESPOKE METAL ENGINEERING // PRIORITY 01</span>
            </span>
            <h3 className="text-3xl sm:text-4xl font-light text-[#F5F5F3] mb-4">
              Precision Architectural Metalcraft
            </h3>
            <p className="text-sm sm:text-base text-[#A3A3A3] leading-relaxed mb-4 font-light">
              For all architectural metal façade systems, KHOMAY CLAD operates with end-to-end engineering excellence. Our studio unites computational parametric surface modelling, structural wind load analysis, and CNC tooling to deliver turnkey metal elevations from concept through micro-millimetre execution.
            </p>
            <p className="text-xs font-mono text-[#737373]">
              Featured systems: Coin Matrix, Leaf Matrix, Perforated Panels, Kinetic Facades, Rafters, and Cassettes.
            </p>
          </div>

          <div className="shrink-0 flex flex-col sm:flex-row items-center gap-4">
            <Link
              to="/products/metal-facades"
              className="fill-button px-8 py-4 rounded-full text-xs uppercase tracking-architectural font-medium bg-[#E9E6DE] text-black hover:bg-white transition-all inline-flex items-center gap-2 shadow-lg"
            >
              <span>Explore Metal Systems ↗</span>
            </Link>
            <Link
              to="/send-a-drawing"
              className="px-6 py-4 rounded-full text-xs uppercase tracking-architectural border border-white/20 text-[#F5F5F3] hover:bg-white/10 transition-all inline-flex items-center gap-2"
            >
              <span>Submit Elevation Brief</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 04: STUDIO LEADERSHIP & PARTNERS
          (PRIORITY 01: MAYANK KHURANA / PRIORITY 02: KHUSVENDRA SHARMA)
          (NO PERSONAL PHONE NUMBERS DISPLAYED // PRESTIGIOUS PARTNER TITLES)
      ============================================================ */}
      <section className="section-padding max-w-content mx-auto mb-28 border-t border-[#262626] pt-24">
        <div className="mb-14">
          <span className="text-[11px] font-mono uppercase tracking-wide-arch text-[#737373] block mb-3">
            04 // STUDIO LEADERSHIP
          </span>
          <h2 className="text-section font-light tracking-tight text-[#F5F5F3]">
            Founding Partners &amp; Studio Direction
          </h2>
          <p className="text-sm text-[#A3A3A3] max-w-xl mt-2 leading-relaxed font-light">
            Every architectural drawing submission, technical specification, and elevation inquiry is reviewed directly by our founding partners.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {owners.map((owner) => (
            <div
              key={owner.id}
              className="p-8 sm:p-12 rounded-3xl border bg-[#080808] border-[#262626] hover:border-white/40 flex flex-col justify-between transition-all duration-300 shadow-xl"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] font-mono uppercase tracking-widest px-3 py-1 rounded-full bg-white/5 text-[#E9E6DE] border border-white/10 font-medium">
                    {owner.badge}
                  </span>
                  <span className="text-xs font-mono uppercase tracking-wide text-[#737373]">
                    {owner.role}
                  </span>
                </div>

                <h3 className="text-3xl sm:text-4xl font-light text-white mb-2">
                  {owner.name}
                </h3>

                <p className="text-xs font-mono text-[#E9E6DE] mb-6">
                  {owner.focusArea}
                </p>

                <p className="text-sm text-[#A3A3A3] leading-relaxed mb-8 font-light">
                  {owner.consultationMsg}
                </p>
              </div>

              <div className="pt-6 border-t border-[#1F1F1F] flex items-center justify-between gap-4">
                <span className="text-xs font-mono text-[#737373]">
                  Direct Studio Leadership
                </span>
                <Link
                  to="/send-a-drawing"
                  className="px-6 py-3 rounded-full text-xs uppercase tracking-architectural font-medium flex items-center gap-2 transition-all bg-white/10 hover:bg-white/20 text-white border border-white/15"
                >
                  <MessageSquare size={13} />
                  <span>Consult on Elevation ↗</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ============================================================
          SECTION 05: CONTACT CTA
      ============================================================ */}
      <section className="py-24 section-padding max-w-content mx-auto border-t border-[#262626] text-center flex flex-col items-center">
        <h2 className="text-4xl sm:text-6xl font-light tracking-tight text-[#F5F5F3] mb-6">
          Let's discuss your next elevation.
        </h2>
        <p className="text-base text-[#A3A3A3] max-w-readable mb-8 font-light">
          Share your project details for parametric metal (Pan-India), WPC louvers (Pan-India), or ACP cladding (Delhi NCR).
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/send-a-drawing"
            className="px-8 py-4 rounded-full text-xs uppercase tracking-architectural font-medium bg-[#295BFF] hover:bg-[#2049d4] text-white transition-all inline-flex items-center gap-2 shadow-lg shadow-[#295BFF]/30"
          >
            <span>Submit Drawing Brief</span>
            <ArrowRight size={14} />
          </Link>
          <Link
            to="/contact"
            className="px-8 py-4 rounded-full text-xs uppercase tracking-architectural border border-white/20 text-[#F5F5F3] hover:bg-white/5 transition-all inline-flex items-center gap-2"
          >
            <span>Direct Partner Contact</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
