import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import ViewportPortal from '../components/ViewportPortal';
import { useState, useMemo, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Search,
  X,
  Check,
  ArrowRight,
  Factory,
  CheckCircle2,
  Upload,
} from 'lucide-react';
import { wpcProducts, wpcSections, WpcProduct } from '../data/wpcProducts';
import WpcColorPalette from '../components/WpcColorPalette';

/* ============================================================
   PRODUCT CARD IMAGE — hover slideshow with cross-dissolve
   Single-image products just show the image with no slideshow UI.
============================================================ */
function ProductCardImage({ product }: { product: WpcProduct }) {
  const images = product.images ?? [product.image];
  const hasMultiple = images.length > 1;

  const [hovered, setHovered] = useState(false);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [imgErrors, setImgErrors] = useState<Record<number, boolean>>({});

  // Auto-advance slides while hovered (every 1.4 s)
  useEffect(() => {
    if (!hovered || !hasMultiple || window.matchMedia('(prefers-reduced-motion: reduce), (hover: none)').matches) return;
    const timer = setInterval(() => {
      setCurrentIdx((i) => (i + 1) % images.length);
    }, 1400);
    return () => clearInterval(timer);
  }, [hovered, hasMultiple, images.length]);

  // Reset to first slide on mouse-leave
  const handleMouseLeave = useCallback(() => {
    setHovered(false);
    setCurrentIdx(0);
  }, []);

  return (
    <div
      className="relative aspect-[16/11] w-full rounded-2xl overflow-hidden bg-neutral-900 mb-5 border border-white/5"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
    >
      {/* Image layers — cross-dissolve opacity transition */}
      {images.map((src, idx) => (
        <img
          key={idx}
          src={imgErrors[idx] ? product.image : src}
          alt={`${product.name} — view ${idx + 1}`}
          onError={() => setImgErrors((e) => ({ ...e, [idx]: true }))}
          className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out"
          style={{ opacity: currentIdx === idx ? 1 : 0 }}
          loading="lazy"
        />
      ))}

      {/* Subtle scale on hover */}
      <div
        className="absolute inset-0 transition-transform duration-700 ease-out pointer-events-none"
        style={{ transform: hovered ? 'scale(1.04)' : 'scale(1)' }}
      />

      {/* Profile Code Pill */}
      <div className="absolute top-3 left-3 bg-black/80 backdrop-blur-md px-2.5 py-1 rounded-md text-[10px] font-mono tracking-widest text-[#E9E6DE] border border-white/10 shadow z-10">
        {product.code}
      </div>

      {/* Primary Color Badge */}
      <div className="absolute top-3 right-3 bg-black/80 backdrop-blur-md px-2.5 py-1 rounded-md text-[9.5px] font-mono tracking-wider text-white border border-white/10 flex items-center gap-1.5 shadow z-10">
        <span
          className="w-2 h-2 rounded-full inline-block border border-white/30"
          style={{ backgroundColor: product.primaryColorHex }}
        />
        <span>{product.primaryColorName}</span>
      </div>

      {/* Slide indicator dots — visible while hovered */}
      {hasMultiple && (
        <div
          className="absolute bottom-9 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-10 transition-opacity duration-300"
          style={{ opacity: hovered ? 1 : 0 }}
        >
          {images.map((_, idx) => (
            <button
              key={idx}
              onClick={(e) => { e.stopPropagation(); setCurrentIdx(idx); }}
              aria-label={`View image ${idx + 1}`}
              className="transition-all duration-300 cursor-pointer"
              style={{
                width: currentIdx === idx ? 20 : 6,
                height: 6,
                borderRadius: 3,
                backgroundColor: currentIdx === idx ? '#E9E6DE' : 'rgba(255,255,255,0.4)',
              }}
            />
          ))}
        </div>
      )}

      {/* Profile 3D Cutaway Mini-Preview */}
      {product.cutawayImage && (
        <div className="absolute bottom-2.5 right-2.5 w-16 h-12 rounded-lg overflow-hidden bg-black/85 border border-white/15 p-1 backdrop-blur-md hidden sm:block z-10">
          <img
            src={product.cutawayImage}
            alt="3D Profile Cutaway"
            className="w-full h-full object-contain"
          />
        </div>
      )}

      {/* Section Badge */}
      <div className="absolute bottom-2.5 left-2.5 bg-black/80 backdrop-blur-md px-2.5 py-1 rounded text-[9px] font-mono tracking-wider text-[#9E7B59] border border-[#9E7B59]/30 z-10">
        {product.badge}
      </div>

      {/* Multi-image hint — shown at rest when >1 image */}
      {hasMultiple && !hovered && (
        <div className="absolute bottom-2.5 inset-x-0 flex justify-center z-10">
          <span className="bg-black/60 backdrop-blur-sm px-2 py-0.5 rounded text-[9px] font-mono text-white/60 tracking-wider">
            {images.length} VIEWS — HOVER TO SLIDE
          </span>
        </div>
      )}
    </div>
  );
}

/* ============================================================
   MAIN PAGE
============================================================ */
export default function WpcHplPage() {
  const [activeSection, setActiveSection] = useState<string>('All Sections');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<WpcProduct | null>(null);

  useBodyScrollLock(Boolean(selectedProduct));
  // Escape key + body scroll lock
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProduct(null);
    };
    if (selectedProduct) {

      window.addEventListener('keydown', handleKeyDown);
    } else {

    }
    return () => {

      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProduct]);

  const filteredProducts = useMemo(() => {
    return wpcProducts.filter((product) => {
      const matchesSection =
        activeSection === 'All Sections' || product.category === activeSection;
      const matchesSearch =
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.textures.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase())) ||
        product.specs.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesSection && matchesSearch;
    });
  }, [activeSection, searchQuery]);

  // 12 Core Characteristics
  const coreCharacteristics = [
    { title: 'Natural Wood Looks', desc: 'Authentic physical grain pores & warm timber tones without annual oiling' },
    { title: 'Extra Long Life', desc: 'High-density composite matrix engineered for 25+ years structural durability' },
    { title: 'Weather Proof', desc: 'Resistant to torrential monsoon moisture, humidity, and water swelling' },
    { title: 'Anti Fading', desc: 'UV 50+ masterbatch polymer capping prevents sun bleaching and chalking' },
    { title: 'Low Maintenance', desc: 'Zero painting, sanding, or chemical sealing required over lifetime' },
    { title: 'Anti Corrosive', desc: 'Immune to coastal saline air, acid rain, and environmental oxidation' },
    { title: 'Fire Retardant', desc: 'Certified Class B1 flame-retardant rating with low smoke index' },
    { title: 'Environment Friendly', desc: '100% recyclable reclaimed wood fiber and eco-polymer matrix' },
    { title: 'Easy to Install', desc: 'Concealed stainless-steel clips and precision tongue & groove systems' },
    { title: 'Termite Proof', desc: 'Impenetrable composite core prevents insect bore, fungi, and dry rot' },
    { title: 'High Strength', desc: 'Reinforced multi-chamber structural ribs withstand heavy point loads' },
    { title: 'Multiple Applications', desc: 'Engineered for facades, louvers, soffits, pergolas, and pool decks' },
  ];

  return (
    <main className="bg-black text-[#F5F5F3] pt-36 pb-28 selection:bg-[#E9E6DE]/20 selection:text-white min-h-screen">
      {/* ============================================================
          WPC CATALOGUE HERO SECTION
      ============================================================ */}
      <section className="section-padding max-w-content mx-auto mb-16">
        <div className="pb-12 border-b border-[#262626]">
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[#E9E6DE]">
              <span className="w-2 h-2 rounded-full bg-[#9E7B59] animate-pulse" />
              <span className="uppercase tracking-wider font-medium">
                PRIORITY 02 // PAN-INDIA NATIONWIDE SUPPLY &amp; INSTALLATION
              </span>
            </div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/60 border border-white/10 text-xs font-mono text-[#A5A8AE]">
              <Factory size={13} className="text-[#9E7B59]" />
              <span>Plant: Rai Industrial Area, Sonipat (Haryana)</span>
            </div>
          </div>

          <span className="text-[11px] font-mono uppercase tracking-wide-arch text-[#737373] block mb-4">
            ARCHITECTURAL CATALOGUE / 02 // HIGH-DENSITY CO-EXTRUDED WPC
          </span>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-3xl">
              <h1 className="text-hero font-light tracking-tight leading-[1] mb-6">
                <span>Warmth of timber.</span>
                <br />
                <span className="text-[#A3A3A3] italic font-serif">Permanence of composite.</span>
              </h1>
              <p className="text-base sm:text-lg text-[#A3A3A3] font-light leading-relaxed max-w-readable">
                Engineered WPC architectural systems divided section-wise across 4-fluted louvers, 5-fluted profiles, co-ex &amp; non-coex decking, interlocking wall planks, deck tiles, and rafters. Manufactured with 360° ShieldTech polymer capping at our Rai, Sonipat facility.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <a
                href="#wpc-color-palette"
                className="px-6 py-3 rounded-full text-xs uppercase tracking-architectural font-medium border border-white/20 hover:border-white text-white hover:bg-white/10 transition-all text-center inline-flex items-center justify-center gap-2"
              >
                <span>Jump to Color Palette ↓</span>
              </a>
              <Link
                to="/send-a-drawing"
                className="fill-button px-6 py-3 rounded-full text-xs uppercase tracking-architectural font-medium bg-[#E9E6DE] text-black hover:bg-white transition-all inline-flex items-center justify-center gap-2 shadow"
              >
                <span>Request Sample Kit ↗</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION FILTER NAVIGATION TABS (6 SECTIONS)
      ============================================================ */}
      <section className="section-padding max-w-content mx-auto mb-10">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-[#1C1C1C]">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {wpcSections.map((sec) => (
              <button
                key={sec}
                onClick={() => setActiveSection(sec)}
                className={`px-4 py-2.5 rounded-full text-xs uppercase tracking-architectural whitespace-nowrap transition-all duration-300 font-light ${
                  activeSection === sec
                    ? 'bg-[#E9E6DE] text-black font-medium shadow-md scale-[1.02]'
                    : 'bg-[#101010] text-[#A3A3A3] hover:text-white border border-[#262626] hover:border-white/30'
                }`}
              >
                {sec}
              </button>
            ))}
          </div>

          <div className="relative min-w-[280px] self-start lg:self-auto">
            <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#737373]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search code, fluting, decking..."
              className="w-full bg-[#121212] border border-[#262626] rounded-full pl-9 pr-4 py-2.5 text-xs text-[#F5F5F3] placeholder-[#737373] focus:border-[#E9E6DE] focus:outline-none transition-colors"
            />
          </div>
        </div>
      </section>

      {/* ============================================================
          PRODUCT CATALOGUE GRID — hover to cycle through images
      ============================================================ */}
      <section className="section-padding max-w-content mx-auto mb-28">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              onClick={() => setSelectedProduct(product)}
              className="group cursor-pointer rounded-3xl bg-[#090909] border border-[#222222] hover:border-[#9E7B59]/70 p-5 transition-all duration-500 ease-out  hover:shadow-[0_24px_50px_rgba(0,0,0,0.85)] flex flex-col justify-between overflow-hidden"
            >
              <div>
                {/* Hover slideshow image component */}
                <ProductCardImage product={product} />

                {/* Category & Plant */}
                <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-[#737373] mb-1.5">
                  <span>{product.category}</span>
                  <span className="text-[#9E7B59] font-medium">Sonipat Plant</span>
                </div>

                {/* Product Name */}
                <h3 className="text-xl font-light text-white group-hover:text-[#E9E6DE] mb-2.5 transition-colors flex items-center justify-between tracking-tight">
                  <span>{product.name}</span>
                  <ArrowUpRight
                    size={16}
                    className="text-[#737373] group-hover:text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </h3>

                {/* Dimensions */}
                <div className="flex items-center gap-2 text-xs font-mono text-[#8C8C85] mb-3">
                  <span className="text-[#9E7B59] font-medium">Dim:</span>
                  <span>{product.dimensions.length} × {product.dimensions.width} × {product.dimensions.thickness}</span>
                  {product.dimensions.sqft && (
                    <>
                      <span className="text-white/20">•</span>
                      <span className="text-[#A3A3A3]">{product.dimensions.sqft}</span>
                    </>
                  )}
                </div>

                {/* Wall Cladding Placeholder Notice */}
                {product.isCladdingPlaceholder && (
                  <div className="mb-3 px-3 py-1.5 rounded-lg bg-[#14120F] border border-[#3D2C1E] text-[11px] flex items-center gap-2 text-[#9E7B59] font-mono">
                    <Upload size={12} />
                    <span>Elevation Images In Production</span>
                  </div>
                )}

                <p className="text-xs text-[#A3A3A3] line-clamp-2 leading-relaxed mb-4 font-light">
                  {product.description}
                </p>
              </div>

              {/* Card Footer */}
              <div className="pt-3 border-t border-[#1A1A1A] flex items-center justify-between text-xs font-mono">
                <span className="text-[#737373]">12 Colors • {product.textures[0]}</span>
                <span className="text-[#E9E6DE] group-hover:text-white text-[11.5px] font-sans flex items-center gap-1.5 transition-colors">
                  <span>Inspect Spec</span>
                  <ArrowRight size={13} className="transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ============================================================
          12 CORE CHARACTERISTICS
      ============================================================ */}
      <section className="section-padding max-w-content mx-auto mb-28">
        <div className="mb-10 text-center max-w-2xl mx-auto">
          <span className="text-[11px] font-mono uppercase tracking-[0.24em] text-[#9E7B59] block mb-3 font-medium">
            CERTIFIED ARCHITECTURAL STANDARDS
          </span>
          <h2 className="text-3xl sm:text-4xl font-light text-white tracking-tight mb-3">
            Engineered for extreme performance.
          </h2>
          <p className="text-sm text-[#A3A3A3] font-light">
            Every WPC profile extrusion undergoes strict multi-point quality testing at our Sonipat manufacturing facility.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {coreCharacteristics.map((item, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-[#090909] border border-[#1E1E1E] hover:border-white/20 transition-all duration-300"
            >
              <div className="w-7 h-7 rounded-full bg-[#9E7B59]/15 border border-[#9E7B59]/30 flex items-center justify-center text-[#9E7B59] mb-3 text-xs font-mono">
                {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
              </div>
              <h3 className="text-sm font-normal text-white mb-1.5">{item.title}</h3>
              <p className="text-xs text-[#8C8C85] leading-relaxed font-light">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ============================================================
          12 MASTERBATCH COLOR PALETTE
      ============================================================ */}
      <section className="section-padding max-w-content mx-auto mb-28">
        <WpcColorPalette />
      </section>

      {/* ============================================================
          FACTORY / PLANT BANNER
      ============================================================ */}
      <section className="section-padding max-w-content mx-auto mb-20">
        <div className="rounded-3xl bg-[#090C12] border border-[#222A3A] p-8 sm:p-12 lg:p-16 relative overflow-hidden">
          <div className="max-w-2xl relative z-10">
            <span className="text-[11px] font-mono uppercase tracking-wide-arch text-[#E9E6DE] block mb-3 font-medium flex items-center gap-2">
              <Factory size={14} className="text-[#9E7B59]" />
              <span>RAI INDUSTRIAL AREA, SONIPAT // CO-EXTRUSION PLANT</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-light text-white tracking-tight mb-4">
              Precision extrusion with custom profile dies.
            </h2>
            <p className="text-sm sm:text-base text-[#A3A3A3] font-light leading-relaxed mb-8">
              Operating our dedicated composite facility in Rai Industrial Area, Sonipat, KHOMAY CLAD provides architects with custom profile die manufacturing, bespoke fluting geometries, and batch-consistent pre-finished spans delivered onto Pan-India construction sites.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/send-a-drawing"
                className="fill-button px-7 py-3.5 rounded-full text-xs uppercase tracking-architectural font-medium bg-[#E9E6DE] text-black hover:bg-white transition-all inline-flex items-center gap-2"
              >
                <span>Submit WPC Elevation Brief</span>
                <ArrowRight size={14} />
              </Link>
              <a
                href="#wpc-color-palette"
                className="px-7 py-3.5 rounded-full text-xs uppercase tracking-architectural border border-white/20 text-[#F5F5F3] hover:bg-white/10 transition-all inline-flex items-center gap-2"
              >
                <span>View All 12 Colors</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          PRODUCT SPECIFICATION MODAL
          — Click backdrop or press Escape to dismiss
          — Spring physics: damping 30, stiffness 360
      ============================================================ */}
      <ViewportPortal>
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            onClick={() => setSelectedProduct(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-8 bg-black/85 backdrop-blur-xl overflow-y-auto cursor-pointer"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ type: 'spring', damping: 30, stiffness: 360, mass: 0.75 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl rounded-3xl bg-[#0D0D0D]/95 border border-white/15 p-6 sm:p-10 shadow-[0_30px_100px_rgba(0,0,0,0.9)] my-auto overflow-hidden cursor-default backdrop-blur-2xl"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-5 right-5 sm:top-6 sm:right-6 p-2 rounded-full bg-white/5 hover:bg-white/15 text-neutral-400 hover:text-white transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X size={20} />
              </button>

              <div className="flex items-center gap-2 mb-3">
                <span className="text-[10.5px] font-mono uppercase tracking-widest text-[#9E7B59]">
                  {selectedProduct.category}
                </span>
                <span className="text-white/20">•</span>
                <span className="text-[10.5px] font-mono text-neutral-400">
                  {selectedProduct.code}
                </span>
              </div>

              <h2 className="text-2xl sm:text-4xl font-light text-white mb-6 tracking-tight">
                {selectedProduct.name}
              </h2>

              {/* Modal Image & 3D Cutaway */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-neutral-900 border border-white/10">
                  <img
                    src={selectedProduct.image}
                    alt={selectedProduct.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-2.5 left-2.5 bg-black/80 px-2.5 py-1 rounded text-[10px] font-mono text-white backdrop-blur-sm">
                    Displayed in: {selectedProduct.primaryColorName}
                  </div>
                </div>

                {selectedProduct.cutawayImage ? (
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#141414] border border-white/10 p-3 flex flex-col items-center justify-center">
                    <img
                      src={selectedProduct.cutawayImage}
                      alt="3D Profile Architecture Cutaway"
                      className="max-h-full max-w-full object-contain"
                    />
                    <span className="absolute bottom-2 text-[9px] font-mono text-neutral-400 uppercase tracking-widest">
                      360° ShieldTech Core Architecture
                    </span>
                  </div>
                ) : (
                  <div className="aspect-[4/3] rounded-2xl bg-[#141414] border border-white/10 p-5 flex flex-col justify-center text-xs text-[#A3A3A3] font-light">
                    <span className="font-mono text-[#9E7B59] uppercase tracking-wider block mb-2">
                      Core Construction
                    </span>
                    <p className="leading-relaxed">
                      Reinforced composite matrix with co-extruded outer protective polymer barrier. Resists UV, moisture, and termite attack across all climate zones.
                    </p>
                  </div>
                )}
              </div>

              {/* Dimensions Table */}
              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 mb-6">
                <span className="text-[10.5px] font-mono uppercase tracking-widest text-[#737373] block mb-2">
                  MANUFACTURING DIMENSIONS:
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-mono">
                  <div>
                    <span className="text-[#8C8C85] block">Length:</span>
                    <span className="text-white font-medium">{selectedProduct.dimensions.length}</span>
                  </div>
                  <div>
                    <span className="text-[#8C8C85] block">Width:</span>
                    <span className="text-white font-medium">{selectedProduct.dimensions.width}</span>
                  </div>
                  <div>
                    <span className="text-[#8C8C85] block">Thickness:</span>
                    <span className="text-white font-medium">{selectedProduct.dimensions.thickness}</span>
                  </div>
                  <div>
                    <span className="text-[#8C8C85] block">Coverage:</span>
                    <span className="text-[#9E7B59] font-medium">{selectedProduct.dimensions.sqft || 'Custom'}</span>
                  </div>
                </div>
              </div>

              {/* Textures */}
              <div className="mb-6">
                <span className="text-[10.5px] font-mono uppercase tracking-widest text-[#737373] block mb-2">
                  TEXTURE VARIATIONS AVAILABLE:
                </span>
                <div className="flex flex-wrap gap-2">
                  {selectedProduct.textures.map((tex) => (
                    <span
                      key={tex}
                      className="px-3 py-1 rounded-md bg-white/5 text-xs font-mono text-white border border-white/10 flex items-center gap-1.5"
                    >
                      <Check size={12} className="text-[#9E7B59]" />
                      <span>{tex}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Technical Specs */}
              <div className="space-y-2 mb-8">
                <span className="text-[10.5px] font-mono uppercase tracking-widest text-[#737373] block mb-2">
                  TECHNICAL CHARACTERISTICS:
                </span>
                {selectedProduct.specs.map((spec, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-[#C5C5C2] font-light">
                    <CheckCircle2 size={13} className="text-[#9E7B59] shrink-0 mt-0.5" />
                    <span>{spec}</span>
                  </div>
                ))}
              </div>

              {/* Modal CTAs */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-white/10">
                <a
                  href="#wpc-color-palette"
                  onClick={() => setSelectedProduct(null)}
                  className="w-full sm:w-auto px-6 py-3 rounded-full text-xs uppercase tracking-architectural border border-white/20 hover:border-white text-white hover:bg-white/10 text-center transition-all"
                >
                  Explore 12 Available Colors ↓
                </a>
                <Link
                  to="/send-a-drawing"
                  onClick={() => setSelectedProduct(null)}
                  className="fill-button w-full sm:w-auto px-7 py-3 rounded-full text-xs uppercase tracking-architectural font-medium bg-[#E9E6DE] text-black hover:bg-white text-center transition-all shadow"
                >
                  Request Sample in This Profile ↗
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      </ViewportPortal>
    </main>
  );
}
