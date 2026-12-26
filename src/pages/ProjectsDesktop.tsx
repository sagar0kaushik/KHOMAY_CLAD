import { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Filter, Layers, Compass, Sparkles } from 'lucide-react';
import { projects, projectFilterCategories, ProjectStudy } from '../data/projectsData';
import CurvedFacadeCarousel from '../components/CurvedFacadeCarousel';

const BATCH_SIZE = 8;

export default function ProjectsDesktop() {
  const [activeFilter, setActiveFilter] = useState('All Projects');
  const [visibleCount, setVisibleCount] = useState(BATCH_SIZE);
  const [loadingMore, setLoadingMore] = useState(false);
  const sentinelRef = useRef<HTMLDivElement>(null);

  // Filtered dataset
  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All Projects') return projects;
    if (activeFilter === 'Residential' || activeFilter === 'Commercial' || activeFilter === 'Details') {
      return projects.filter((p) => p.type === activeFilter);
    }
    return projects.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  // Reset pagination when filter changes
  useEffect(() => {
    setVisibleCount(BATCH_SIZE);
    setLoadingMore(false);
  }, [activeFilter]);

  const visibleProjects = useMemo(() => {
    return filteredProjects.slice(0, visibleCount);
  }, [filteredProjects, visibleCount]);

  const hasMore = visibleCount < filteredProjects.length;

  useEffect(() => {
    if (!hasMore || !sentinelRef.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setVisibleCount(count => Math.min(count + BATCH_SIZE, filteredProjects.length));
    }, { rootMargin: '250px' });
    observer.observe(sentinelRef.current);
    return () => observer.disconnect();
  }, [hasMore, visibleCount, filteredProjects.length]);

  return (
    <main className="bg-black text-[#F5F5F3] pt-32 pb-28 selection:bg-[#E9E6DE]/20 selection:text-white">
      {/* ============================================================
          PAGE HERO INTRO
      ============================================================ */}
      <section className="section-padding max-w-content mx-auto mb-8">
        <span className="text-[11px] font-mono uppercase tracking-wide-arch text-[#737373] block mb-3">
          ARCHITECTURAL JOURNAL / 01
        </span>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-4">
          <h1 className="text-hero font-light tracking-tight leading-[0.98]">
            <span>Spaces shaped</span>
            <br />
            <span className="text-[#737373] italic font-serif">by material.</span>
          </h1>
          <p className="text-sm sm:text-base text-[#A3A3A3] font-light leading-relaxed max-w-md">
            Explore our latest collection of metal facades, residential elevations and architectural details. Drag to rotate, use the arrow controls, or select a photograph to explore the project.
          </p>
        </div>
      </section>

      {/* ============================================================
          3D CURVED FACADE CYLINDRICAL CAROUSEL IN PROJECTS PAGE HERO
      ============================================================ */}
      <section className="w-full mb-16 relative">
        <CurvedFacadeCarousel className="minimal" />
      </section>

      {/* ============================================================
          PROJECT FILTERS
      ============================================================ */}
      <section id="project-grid" className="section-padding max-w-content mx-auto mb-12 scroll-mt-28">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4 pb-4 border-b border-[#262626] mb-6">
          <span className="text-[11px] font-mono uppercase tracking-wide-arch text-[#737373]">
            FILTER ARCHITECTURAL STUDIES:
          </span>
          <span className="text-xs font-mono text-[#A3A3A3]">
            Showing {visibleProjects.length} of {filteredProjects.length} Studies
          </span>
        </div>

        <div className="project-filter-buttons flex flex-wrap items-center gap-2 sm:gap-2.5 pb-4" role="group" aria-label="Filter projects">
          {projectFilterCategories.map((cat) => {
            const count =
              cat === 'All Projects'
                ? projects.length
                : cat === 'Residential' || cat === 'Commercial' || cat === 'Details'
                ? projects.filter((p) => p.type === cat).length
                : projects.filter((p) => p.category === cat).length;

            return (
              <button
                key={cat}
                type="button"
                aria-pressed={activeFilter === cat}
                onClick={() => setActiveFilter(cat)}
                className={`shrink-0 min-h-[44px] px-3 sm:px-5 py-2.5 rounded-full text-[11px] sm:text-xs uppercase tracking-[0.06em] sm:tracking-architectural whitespace-nowrap transition-colors duration-200 flex items-center gap-2 group border focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                  activeFilter === cat
                    ? 'bg-[#E9E6DE] text-black font-medium shadow-md border-[#E9E6DE]'
                    : 'bg-[#101010] text-[#A3A3A3] hover:text-white border border-[#262626] hover:border-white/30 hover:bg-[#141414]'
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`text-[10px] font-mono transition-colors ${
                    activeFilter === cat ? 'text-black/60' : 'text-[#737373] group-hover:text-white/60'
                  }`}
                >
                  ({count})
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* ============================================================
          PROJECTS EDITORIAL GRID WITH PREMIUM HOVER ANIMATIONS
      ============================================================ */}
      <section className="section-padding max-w-content mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {visibleProjects.map((p, idx) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: (idx % BATCH_SIZE) * 0.04 }}
              >
                <Link to={`/projects/${p.slug}`} className="reveal-card on-media block relative aspect-[4/5] overflow-hidden rounded-2xl bg-neutral-900">
                  <img src={p.image} alt={p.title} loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
                  <div className="reveal-text">
                    <span>{p.studyNumber} · {p.category}</span>
                    <h3>{p.title}</h3>
                    <p>{p.description}</p>
                    <span>{[p.type, p.area, p.material].filter(Boolean).join(" · ")}</span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* ============================================================
            SCROLL-TO-LOAD SENTINEL & 3 PULSING BARS ANIMATION
        ============================================================ */}
        <div ref={sentinelRef} className="pt-16 pb-8 flex flex-col items-center justify-center">
          {loadingMore && (
            <div className="flex flex-col items-center gap-3">
              <div className="flex items-center gap-1.5 h-6">
                <div className="w-[3px] h-full bg-[#E9E6DE] rounded-full animate-bar-pulse" style={{ animationDelay: '0ms' }} />
                <div className="w-[3px] h-full bg-[#E9E6DE] rounded-full animate-bar-pulse" style={{ animationDelay: '200ms' }} />
                <div className="w-[3px] h-full bg-[#E9E6DE] rounded-full animate-bar-pulse" style={{ animationDelay: '400ms' }} />
              </div>
              <span className="text-[10px] font-mono uppercase tracking-wide-arch text-[#A3A3A3]">
                LOADING MORE PROJECTS
              </span>
            </div>
          )}

          {!hasMore && (
            <div className="text-center pt-8 border-t border-[#262626] w-full max-w-md">
              <span className="text-[11px] font-mono uppercase tracking-wide-arch text-[#737373]">
                ALL {filteredProjects.length} PROJECTS LOADED
              </span>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
