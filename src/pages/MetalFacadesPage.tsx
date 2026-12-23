import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import CompletedMetalGallery from '../components/CompletedMetalGallery';
import ViewportPortal from '../components/ViewportPortal';
import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight, X, Shield, ArrowRight, MessageSquare, CheckCircle, Sparkles, Filter, Factory, MapPin } from 'lucide-react';
import { metalSystems, MetalSystem } from '../data/metalSystems';

const CATEGORIES = ['All Systems', 'Matrix & Screens', 'Shingles & Cassettes', 'Kinetic & Parametric', 'Rafters & Louvers'] as const;

export default function MetalFacadesPage() {
  const [selectedSystem, setSelectedSystem] = useState<MetalSystem | null>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('All Systems');

  useBodyScrollLock(Boolean(selectedSystem));
  useEffect(() => {
    if (!selectedSystem) return;
    const close = (event: KeyboardEvent) => { if (event.key === 'Escape') setSelectedSystem(null); };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [selectedSystem]);
  const filteredSystems = useMemo(() => {
    if (activeCategory === 'All Systems') return metalSystems;
    return metalSystems.filter((s) => s.category === activeCategory);
  }, [activeCategory]);

  return (
    <main className="bg-black text-[#F5F5F3] pt-36 pb-28 selection:bg-[#E9E6DE]/20 selection:text-white">
      {/* ============================================================
          PAGE HERO — FLAGSHIP PRIORITY 01 (PAN-INDIA & GLOBAL)
      ============================================================ */}
      <section className="section-padding max-w-content mx-auto mb-16">
        <div className="pb-12 border-b border-[#262626]">
          {/* Priority 01 Pan-India & Global Badge */}
          <div className="mb-6 inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/5 border border-white/15 text-xs font-mono text-[#E9E6DE]">
            <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
            <span className="uppercase tracking-wider font-medium">PRIORITY 01 // FLAGSHIP ARCHITECTURAL VERTICAL · PAN-INDIA &amp; GLOBAL</span>
          </div>

          <div className="flex items-center gap-2 mb-4">
            <Shield size={14} className="text-[#E9E6DE]" />
            <span className="text-[11px] font-mono uppercase tracking-wide-arch text-[#A5A8AE]">
              ARCHITECTURAL METAL SYSTEMS / 01 // BESPOKE ENVELOPE ENGINEERING
            </span>
          </div>

          <h1 className="text-hero font-light tracking-tight leading-[1] mb-6">
            <span>Beyond the</span>
            <br />
            <span className="text-[#737373] italic font-serif">ordinary façade.</span>
          </h1>

          <p className="text-base sm:text-lg text-[#A3A3A3] font-light leading-relaxed max-w-readable mb-8">
            Expressive architectural metal systems that bring sculptural depth, kinetic movement, and distinctive identity to building elevations. Engineered from structural wind-load calculation to micro-millimetre joint execution across Pan-India and international landmark developments.
          </p>

          <div className="p-5 sm:p-6 rounded-2xl bg-[#080808] border border-[#262626] max-w-3xl flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-xl">
            <div className="text-xs text-[#cfd1d5] leading-relaxed">
              <strong className="text-white block font-medium mb-1 flex items-center gap-2">
                <Factory size={15} className="text-[#E9E6DE]" />
                Metal Fabrication Plant: Nathupur, Sonipat (Haryana)
              </strong>
              <span className="text-[#A3A3A3]">
                Equipped with multi-axis CNC routing beds, fiber laser cutting units, hydraulic sheet bending machines, PVD coating booths, and assembly lines for parametric 3D cassettes, fins, shingles, and kinetic screens.
              </span>
            </div>
            <Link
              to="/send-a-drawing"
              className="fill-button text-xs text-black bg-[#E9E6DE] hover:bg-white px-5 py-2.5 rounded-full shrink-0 inline-flex items-center gap-2 font-medium transition-all shadow"
            >
              <span>Send Drawing ↗</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ============================================================
          CATEGORY FILTER CONTROLS
      ============================================================ */}
      <section className="section-padding max-w-content mx-auto mb-10">
        <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-[#080808] border border-[#262626]">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wide-arch text-[#737373]">
            <Filter size={14} />
            <span>FILTER BY SYSTEM TYPE:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs uppercase tracking-architectural transition-all ${
                  activeCategory === cat
                    ? 'bg-[#E9E6DE] text-black font-medium shadow-md'
                    : 'bg-white/5 text-[#A3A3A3] hover:text-white hover:bg-white/10 border border-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          METAL SYSTEMS CATALOGUE
      ============================================================ */}
      <section className="section-padding max-w-content mx-auto mb-28">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-7">
          {filteredSystems.map((system) => (
            <div
              key={system.id}
              onClick={() => { setSelectedSystem(system); setSelectedImage(system.image); }}
              role="button" tabIndex={0}
              onKeyDown={event => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); setSelectedSystem(system); setSelectedImage(system.image); } }}
              className="group relative cursor-pointer rounded-2xl bg-[#080808] border border-[#262626] hover:border-white/40 p-4 transition-all duration-500 ease-expo-out  hover:shadow-[0_20px_50px_rgba(0,0,0,0.85)] hover:bg-[#0D0D0D] flex flex-col justify-between"
            >
              <div className="absolute top-0 left-6 right-6 h-[1px] bg-gradient-to-r from-transparent via-[#E9E6DE]/0 group-hover:via-[#E9E6DE]/60 to-transparent transition-all duration-700 pointer-events-none" />

              <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-neutral-900 mb-4 border border-white/5">
                <img
                  src={system.image}
                  alt={system.name}
                  className="w-full h-full object-contain transition-transform duration-500 motion-safe:group-hover:scale-[1.025]"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 opacity-60 group-hover:opacity-20 transition-opacity duration-500" />

                <span className="absolute top-3 left-3 bg-black/80 backdrop-blur-md px-2.5 py-1 rounded text-[9px] font-mono uppercase tracking-widest text-white shadow border border-white/10">
                  {system.id}
                </span>

                <span className="absolute top-3 right-3 bg-white/15 backdrop-blur-md text-[#E9E6DE] border border-white/20 px-2.5 py-1 rounded text-[9px] font-mono uppercase tracking-wider shadow">
                  {system.category}
                </span>
              </div>

              <div>
                <span className="text-[10px] font-mono uppercase tracking-wide-arch text-[#737373] block mb-1">
                  {system.type}
                </span>
                <h3 className="text-xl font-medium text-[#F5F5F3] group-hover:text-white mb-2 flex items-center justify-between transition-colors">
                  <span>{system.name}</span>
                  <ArrowUpRight
                    size={16}
                    className="text-[#737373] group-hover:text-[#E9E6DE] transition-transform duration-300 ease-expo-out group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </h3>
                <p className="text-xs text-[#A3A3A3] group-hover:text-[#BCBCB9] line-clamp-2 leading-relaxed mb-4 transition-colors">
                  {system.subtitle}
                </p>

                <div className="pt-3 border-t border-[#1C1C1C] group-hover:border-[#2C2C2C] flex items-center justify-between text-[11px] transition-colors">
                  <span className="text-[#737373] group-hover:text-[#A3A3A3]">Engineered Metal</span>
                  <span className="text-[#E9E6DE] group-hover:underline flex items-center gap-1">
                    <span>Inspect System</span>
                    <ArrowUpRight size={11} />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ============================================================
          MANUFACTURING & FABRICATION CAPABILITY SECTION
      ============================================================ */}
      <section className="section-padding max-w-content mx-auto mb-20">
        <div className="p-8 sm:p-14 rounded-3xl bg-[#080808] border border-[#262626] hover:border-white/25 transition-all duration-500 flex flex-col lg:flex-row lg:items-center justify-between gap-8 shadow-xl">
          <div className="max-w-2xl">
            <span className="text-[11px] font-mono uppercase tracking-wide-arch text-[#737373] block mb-2">
              PRECISION FABRICATION INFRASTRUCTURE
            </span>
            <h3 className="text-2xl sm:text-4xl font-light text-[#F5F5F3] mb-4">
              From calculation to sub-millimetre execution.
            </h3>
            <p className="text-sm sm:text-base text-[#A3A3A3] leading-relaxed mb-4">
              KHOMAY CLAD brings bespoke architectural elevation consulting, parametric design translation, structural wind-load engineering, and state-of-the-art metal CNC fabrication to landmark projects across India.
            </p>
            <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[#E9E6DE]">
              <span className="flex items-center gap-1.5">
                <MapPin size={13} className="text-[#E9E6DE]" />
                Metal Plant: Nathupur, Sonipat
              </span>
              <span className="text-neutral-600">•</span>
              <span className="flex items-center gap-1.5">
                <MapPin size={13} className="text-[#E9E6DE]" />
                WPC Plant: Rai Industrial Area, Sonipat
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 shrink-0">
            <Link
              to="/send-a-drawing"
              className="fill-button px-7 py-3.5 rounded-full text-xs uppercase tracking-architectural font-medium bg-[#E9E6DE] text-black hover:bg-white transition-all inline-flex items-center gap-2 group/btn shadow"
            >
              <span>Submit Elevation Brief</span>
              <ArrowRight size={13} className="transition-transform group-hover/btn:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* ============================================================
          SYSTEM DETAIL MODAL
      ============================================================ */}
      <ViewportPortal>
      <AnimatePresence>
        {selectedSystem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedSystem(null)}
              className="fixed inset-0 bg-black/85 backdrop-blur-xl"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              className="relative w-full max-w-3xl bg-[#0D0D0D] border border-[#262626] rounded-2xl p-6 sm:p-10 shadow-2xl z-10 max-h-[90vh] overflow-y-auto text-[#F5F5F3]"
            >
              <button
                onClick={() => setSelectedSystem(null)}
                className="absolute top-6 right-6 p-2 rounded-full text-[#737373] hover:text-white"
                aria-label="Close modal"
              >
                <X size={18} />
              </button>

                {selectedSystem.galleryImages && <div className="flex gap-3 mb-5" aria-label="Product image views">{selectedSystem.galleryImages.map((image, index) => <button type="button" key={image} onClick={() => setSelectedImage(image)} aria-label={`View ${index + 1} of ${selectedSystem.name}`} aria-pressed={selectedImage === image} className={`w-24 h-20 rounded-lg overflow-hidden border ${selectedImage === image ? 'border-white' : 'border-white/20'}`}><img src={image} alt={`${selectedSystem.name} view ${index + 1}`} className="w-full h-full object-contain" /></button>)}</div>}

              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                <div className="md:col-span-5 relative aspect-[4/5] rounded-xl overflow-hidden bg-neutral-900 border border-[#262626]">
                  <img
                    src={selectedImage || selectedSystem.image}
                    alt={selectedSystem.name}
                    className="w-full h-full object-contain"
                  />
                  <div className="absolute top-3 left-3 bg-black/80 backdrop-blur-md px-2.5 py-1 rounded text-[10px] font-mono text-white border border-white/10">
                    {selectedSystem.id}
                  </div>
                </div>

                <div className="md:col-span-7">
                  <span className="text-[10px] font-mono uppercase tracking-wide-arch text-[#737373] block mb-1">
                    {selectedSystem.type}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-light text-[#F5F5F3] mb-1">
                    {selectedSystem.name}
                  </h3>
                  <p className="text-xs text-[#E9E6DE] font-mono mb-4">
                    {selectedSystem.subtitle}
                  </p>
                  <p className="text-sm text-[#A3A3A3] leading-relaxed mb-6 font-light">
                    {selectedSystem.description}
                  </p>

                  <div className="space-y-4 py-4 border-y border-[#262626] mb-6 text-xs">
                    <div>
                      <span className="font-mono text-[#737373] uppercase tracking-wider block mb-1">
                        Application:
                      </span>
                      <p className="text-[#F5F5F3]">{selectedSystem.application}</p>
                    </div>
                    <div>
                      <span className="font-mono text-[#737373] uppercase tracking-wider block mb-1">
                        Engineered Specifications:
                      </span>
                      <ul className="list-disc list-inside text-[#A3A3A3] space-y-1">
                        {selectedSystem.specs.map((s, idx) => (
                          <li key={idx}>{s}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4">
                    <Link
                      to="/send-a-drawing"
                      onClick={() => setSelectedSystem(null)}
                      className="fill-button px-6 py-3 rounded-full text-xs uppercase tracking-architectural font-medium bg-[#E9E6DE] text-black hover:bg-white transition-all flex items-center gap-2 shadow"
                    >
                      <MessageSquare size={14} />
                      <span>Request Elevation Brief</span>
                    </Link>
                    <Link
                      to="/projects"
                      onClick={() => setSelectedSystem(null)}
                      className="px-6 py-3 rounded-full text-xs uppercase tracking-architectural border border-white/20 text-[#F5F5F3] hover:bg-white/5 transition-all inline-flex items-center gap-1.5"
                    >
                      <span>View Projects ↗</span>
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      </ViewportPortal>
      <CompletedMetalGallery />
    </main>
  );
}
