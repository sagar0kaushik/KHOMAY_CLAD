import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import ViewportPortal from './ViewportPortal';
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Check, ArrowRight, Layers, Eye, X, Factory, Shield } from 'lucide-react';
import { wpcColorPalette, WpcColorSwatch } from '../data/wpcProducts';
import { Link } from 'react-router-dom';

export const WpcColorPalette: React.FC = () => {
  const [selectedFamily, setSelectedFamily] = useState<string>('All');
  const [selectedTexture, setSelectedTexture] = useState<string>('All');
  const [activeModalSwatch, setActiveModalSwatch] = useState<WpcColorSwatch | null>(null);

  useBodyScrollLock(Boolean(activeModalSwatch));
  // Close modal on Escape key & lock background scroll
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveModalSwatch(null);
      }
    };
    if (activeModalSwatch) {

      window.addEventListener('keydown', handleKeyDown);
    } else {

    }
    return () => {

      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeModalSwatch]);

  const families = ['All', 'Teaks & Blondes', 'Walnuts & Exotic Woods', 'Architectural Monochromes'];
  const textures = ['All', 'Co-Ex Shield', '3D Wood Grain', 'Lining Groove', 'Non-CoEx'];

  const filteredSwatches = wpcColorPalette.filter((swatch) => {
    const matchFamily = selectedFamily === 'All' || swatch.family === selectedFamily;
    const matchTexture =
      selectedTexture === 'All' || swatch.texturesAvailable.includes(selectedTexture);
    return matchFamily && matchTexture;
  });

  return (
    <section id="wpc-color-palette" className="scroll-mt-24">
      {/* ============================================================
          SECTION HEADER
      ============================================================ */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 pb-8 border-b border-[#262626]">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2 h-2 rounded-full bg-[#9E7B59] animate-pulse" />
            <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#C5BCAB]">
              WPC ARCHITECTURAL COLOR &amp; TEXTURE LIBRARY
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-light text-white tracking-tight leading-[1.08] mb-3">
            <span>12 Masterbatch Shades.</span>
            <br />
            <span className="italic font-serif text-[#C5BCAB] font-normal">
              Formulated for permanence.
            </span>
          </h2>
          <p className="text-sm sm:text-base text-[#A3A3A3] font-light max-w-2xl leading-relaxed">
            Every WPC extrusion is available in our 12 signature UV-stabilized exterior masterbatch colors. Zero white tints — only rich, organic wood grains, deep walnuts, and architectural monochromes with co-extruded shield durability.
          </p>
        </div>

        {/* Physical Board Badge */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
          <div className="px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/10 flex items-center gap-3">
            <Factory size={16} className="text-[#9E7B59]" />
            <div className="text-left">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#737373] block">
                EXTRUSION PLANT
              </span>
              <span className="text-xs font-mono text-[#F5F5F3]">
                Rai Industrial Area, Sonipat
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ============================================================
          FILTER CONTROLS WITH TACTILE TABS
      ============================================================ */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10 pb-4">
        {/* Color Family Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[10.5px] font-mono uppercase tracking-widest text-[#737373] mr-2 hidden sm:inline">
            SHADE FAMILY:
          </span>
          {families.map((fam) => (
            <button
              key={fam}
              onClick={() => setSelectedFamily(fam)}
              className={`px-4 py-2 rounded-full text-xs font-sans tracking-wide transition-all duration-300 font-light ${
                selectedFamily === fam
                  ? 'bg-[#E9E6DE] text-black font-normal shadow-md scale-[1.02]'
                  : 'bg-[#101010] text-[#A3A3A3] hover:text-white border border-[#262626] hover:border-white/20'
              }`}
            >
              {fam === 'All' ? 'All 12 Shades' : fam}
            </button>
          ))}
        </div>

        {/* Texture Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[10.5px] font-mono uppercase tracking-widest text-[#737373] mr-1 hidden sm:inline">
            TEXTURE:
          </span>
          {textures.map((tex) => (
            <button
              key={tex}
              onClick={() => setSelectedTexture(tex)}
              className={`px-3.5 py-1.5 rounded-lg text-[11px] font-mono tracking-wider transition-all duration-200 ${
                selectedTexture === tex
                  ? 'bg-[#9E7B59]/25 text-[#E9E6DE] border border-[#9E7B59]/50'
                  : 'bg-[#0A0A0A] text-[#737373] hover:text-white border border-[#1F1F1F]'
              }`}
            >
              {tex}
            </button>
          ))}
        </div>
      </div>

      {/* ============================================================
          12 INTERACTIVE COLOR SWATCH CARDS WITH 3D HOVER ANIMATION
      ============================================================ */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-16">
        {filteredSwatches.map((swatch) => (
          <motion.div
            key={swatch.id}
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4 }}
            onClick={() => setActiveModalSwatch(swatch)}
            className="group relative rounded-2xl bg-[#090909] border border-[#222222] hover:border-[#9E7B59]/60 p-4 transition-all duration-500 ease-out  hover:shadow-[0_24px_50px_rgba(0,0,0,0.85)] cursor-pointer flex flex-col justify-between overflow-hidden"
          >
            {/* Dynamic Ambient Hover Glow behind swatch */}
            <div
              className="absolute -top-12 -right-12 w-32 h-32 rounded-full opacity-0 group-hover:opacity-20 blur-2xl transition-opacity duration-500 pointer-events-none"
              style={{ backgroundColor: swatch.hex }}
            />

            {/* Top Swatch Rect with Simulated Wood Grain & Specular Sheen */}
            <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden mb-4 shadow-inner border border-white/5">
              {/* Main Simulated Finish Surface */}
              <div
                className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-105"
                style={{
                  background: swatch.gradient,
                  boxShadow: 'inset 0 1px 2px rgba(255,255,255,0.25), inset 0 -2px 4px rgba(0,0,0,0.4)',
                }}
              >
                {/* Organic Fine Grain Lines Overlay */}
                <div
                  className="w-full h-full opacity-35 mix-blend-overlay pointer-events-none"
                  style={{
                    backgroundImage: `repeating-linear-gradient(
                      90deg,
                      rgba(0,0,0,0.18) 0px,
                      rgba(0,0,0,0.18) 1.5px,
                      transparent 1.5px,
                      transparent 5px
                    )`,
                  }}
                />
              </div>

              {/* Specular Diagonal Sheen Sweep on Hover */}
              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/15 to-transparent pointer-events-none" />

              {/* Top Code Badge */}
              <div className="absolute top-2.5 left-2.5 bg-black/75 backdrop-blur-md px-2 py-0.5 rounded text-[9px] font-mono tracking-widest text-white/90 border border-white/10">
                {swatch.code}
              </div>

              {/* Inspect Zoom Pill on Hover */}
              <div className="absolute bottom-2.5 right-2.5 bg-black/85 backdrop-blur-md px-2 py-1 rounded text-[9.5px] font-mono uppercase tracking-wider text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-1.5 border border-white/10">
                <Eye size={10} />
                <span>Inspect Swatch</span>
              </div>
            </div>

            {/* Swatch Information */}
            <div>
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#737373]">
                  {swatch.family}
                </span>
                <span className="text-[10px] font-mono uppercase text-[#A3A3A3] flex items-center gap-1">
                  <span
                    className="w-2.5 h-2.5 rounded-full inline-block border border-white/20"
                    style={{ backgroundColor: swatch.hex }}
                  />
                  {swatch.hex}
                </span>
              </div>

              {/* Color Name */}
              <h3 className="text-lg font-normal text-white group-hover:text-[#E9E6DE] transition-colors mb-2 tracking-tight flex items-center justify-between">
                <span>{swatch.name}</span>
                <ArrowRight
                  size={14}
                  className="text-neutral-500 group-hover:text-white transition-transform group-hover:translate-x-1"
                />
              </h3>

              {/* Brief Description */}
              <p className="text-xs text-[#A3A3A3] line-clamp-2 leading-relaxed font-light mb-4">
                {swatch.finishDescription}
              </p>

              {/* Texture Compatibility Pills */}
              <div className="pt-3 border-t border-white/5 flex flex-wrap gap-1.5">
                {swatch.texturesAvailable.map((tex) => (
                  <span
                    key={tex}
                    className="text-[9.5px] font-mono px-2 py-0.5 rounded bg-white/[0.03] text-[#8C8A85] border border-white/5"
                  >
                    {tex}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* ============================================================
          FACTORY MASTERBATCH SWATCH BOARDS SHOWCASE
      ============================================================ */}
      <div className="p-8 sm:p-12 rounded-3xl bg-[#0A0A0A] border border-[#222222] mb-12">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <span className="text-[10.5px] font-mono uppercase tracking-[0.22em] text-[#9E7B59] block mb-2 font-medium">
              SONIPAT FACTORY MASTERBATCH SWATCH BOARDS
            </span>
            <h3 className="text-2xl sm:text-3xl font-light text-white tracking-tight mb-3">
              Direct physical sample verification for architects &amp; builders.
            </h3>
            <p className="text-sm text-[#A3A3A3] font-light leading-relaxed mb-6">
              Our factory sample books hold all 12 physical masterbatch extrusions in real co-extruded fluted profiles. Held in hand under natural daylight, you can inspect the exact sheen, 3D grain depth, and polymer armor before ordering production runs.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/send-a-drawing"
                className="fill-button px-6 py-3 rounded-full text-xs uppercase tracking-architectural font-medium bg-[#E9E6DE] text-black hover:bg-white transition-all inline-flex items-center gap-2 shadow"
              >
                <span>Request Physical Swatch Box</span>
                <ArrowRight size={14} />
              </Link>
              <span className="text-xs font-mono text-[#737373]">
                Dispatched nationwide across Pan-India
              </span>
            </div>
          </div>

          {/* Three Thumbnail Swatch Board Previews */}
          <div className="grid grid-cols-3 gap-3 w-full lg:w-auto shrink-0">
            {[
              { src: '/wpc/swatch-board-1.webp', label: 'Board 01 / Teaks & Walnuts' },
              { src: '/wpc/swatch-board-2.webp', label: 'Board 02 / Greys & Blacks' },
              { src: '/wpc/swatch-board-3.webp', label: 'Board 03 / Deep Woods' },
            ].map((b, i) => (
              <div
                key={i}
                className="relative w-24 sm:w-28 h-32 sm:h-36 rounded-xl overflow-hidden border border-white/10 bg-neutral-900 group"
              >
                <img
                  src={b.src}
                  alt={b.label}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-colors" />
                <span className="absolute bottom-1.5 inset-x-1 text-[8.5px] font-mono text-center text-white/90 bg-black/75 rounded py-0.5 backdrop-blur-sm truncate">
                  {b.label.split('/')[0]}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ============================================================
          INTERACTIVE INSPECT MODAL FOR SELECTED SWATCH
      ============================================================ */}
      <ViewportPortal>
      <AnimatePresence>
        {activeModalSwatch && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setActiveModalSwatch(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md cursor-pointer select-none"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ type: 'spring', damping: 28, stiffness: 350, mass: 0.8 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl rounded-3xl bg-[#0D0D0D] border border-white/15 p-6 sm:p-8 shadow-2xl overflow-hidden cursor-default select-text"
            >
              <button
                onClick={() => setActiveModalSwatch(null)}
                className="absolute top-5 right-5 p-2 rounded-full bg-white/5 hover:bg-white/15 text-neutral-400 hover:text-white transition-colors"
                aria-label="Close modal"
              >
                <X size={18} />
              </button>

              <div className="flex items-center gap-2 mb-4">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#9E7B59]">
                  {activeModalSwatch.family}
                </span>
                <span className="text-white/20">•</span>
                <span className="text-[10px] font-mono uppercase text-neutral-400">
                  {activeModalSwatch.code}
                </span>
              </div>

              <h3 className="text-3xl font-light text-white mb-6 tracking-tight">
                {activeModalSwatch.name}
              </h3>

              {/* Large Zoomed Color Surface */}
              <div
                className="w-full h-44 rounded-2xl mb-6 shadow-inner relative overflow-hidden border border-white/10"
                style={{
                  background: activeModalSwatch.gradient,
                  boxShadow: 'inset 0 2px 4px rgba(255,255,255,0.2), inset 0 -3px 6px rgba(0,0,0,0.5)',
                }}
              >
                <div
                  className="w-full h-full opacity-40 mix-blend-overlay"
                  style={{
                    backgroundImage: `repeating-linear-gradient(
                      90deg,
                      rgba(0,0,0,0.2) 0px,
                      rgba(0,0,0,0.2) 2px,
                      transparent 2px,
                      transparent 6px
                    )`,
                  }}
                />
                <span className="absolute bottom-3 left-3 bg-black/80 px-2.5 py-1 rounded text-xs font-mono text-white backdrop-blur-md">
                  Hex Code: {activeModalSwatch.hex}
                </span>
              </div>

              <p className="text-sm text-[#A3A3A3] font-light leading-relaxed mb-6">
                {activeModalSwatch.finishDescription}
              </p>

              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5 mb-6">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#737373] block mb-2">
                  AVAILABLE TEXTURE EXTRUSIONS:
                </span>
                <div className="flex flex-wrap gap-2">
                  {activeModalSwatch.texturesAvailable.map((tex) => (
                    <span
                      key={tex}
                      className="px-2.5 py-1 rounded-md bg-white/5 text-xs font-mono text-white border border-white/10 flex items-center gap-1.5"
                    >
                      <Check size={11} className="text-[#9E7B59]" />
                      <span>{tex}</span>
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 pt-2">
                <Link
                  to="/send-a-drawing"
                  onClick={() => setActiveModalSwatch(null)}
                  className="fill-button w-full py-3 rounded-full text-xs uppercase tracking-architectural font-medium bg-[#E9E6DE] text-black hover:bg-white text-center transition-all shadow"
                >
                  Request Swatch Sample in {activeModalSwatch.name} ↗
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      </ViewportPortal>
    </section>
  );
};

export default WpcColorPalette;
