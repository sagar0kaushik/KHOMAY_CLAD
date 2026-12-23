import FeaturedWork from '../components/FeaturedWork';
import MaterialCards from '../components/MaterialCards';
import ImageAccordion from '../components/ImageAccordion';
import ElevationServices from '../components/ElevationServices';
import CardFileHero from '../components/CardFileHero';
import GradientReveal from '../components/GradientReveal';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight, Phone, MessageSquare, Compass } from 'lucide-react';
import { projects as allProjects } from '../data/projectsData';
import { owners } from '../data/owners';
import { AnimatedStats } from '../components/AnimatedStats';

const marqueeImages = allProjects.slice(0, 12).map(project => ({ src: project.image, label: project.title, to: `/projects/${project.slug}` }));


export default function HomePage() {
  const featuredProjects = allProjects.filter((p) => p.featured).slice(0, 5);

  return (
    <main className="bg-black text-[#F5F5F3] overflow-x-clip selection:bg-[#E9E6DE]/20 selection:text-white">
      <CardFileHero />

      {/* ============================================================
          SECTION A — BRAND STATEMENT (01 / OUR PHILOSOPHY)
      ============================================================ */}
      <section id="studio-introduction" className="section-spacing section-padding max-w-content mx-auto border-t border-[#262626] scroll-mt-24">
        <div className="max-w-4xl">
          <span className="text-[11px] font-mono uppercase tracking-wide-arch text-[#737373] block mb-6">
            01 / OUR PHILOSOPHY
          </span>
          <h2 className="reveal text-3xl sm:text-5xl lg:text-6xl font-light tracking-tight text-[#F5F5F3] leading-[1.15] mb-8">
            "Every surface has a story."
          </h2>
        </div>
      </section>

      {/* ============================================================
          LANDMARK METRICS & STUDIO STATISTICS (SCROLL CALCULATION ANIMATION)
      ============================================================ */}
      <AnimatedStats />

      {/* ============================================================
          SECTION B — EXPLORE OUR MATERIALS (02 / MATERIAL COLLECTIONS)
      ============================================================ */}
      <section className="section-spacing section-padding max-w-content mx-auto border-t border-[#262626]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 md:mb-12">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wide-arch text-[#737373] block mb-3">
              02 / MATERIAL COLLECTIONS
            </span>
            <h2 className="reveal text-section font-light tracking-tight text-[#F5F5F3]">
              Materials that define architecture.
            </h2>
          </div>
          <Link
            to="/products"
            className="text-xs uppercase tracking-architectural text-[#A3A3A3] hover:text-white transition-colors inline-flex items-center gap-1.5 py-1 group"
          >
            <span>View Full Catalogue</span>
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <MaterialCards />
      </section>

      {/* ============================================================
          HORIZONTAL ARCHITECTURAL IMAGE STRIP / MARQUEE
      ============================================================ */}
      <section className="py-12 border-y border-[#262626] overflow-hidden bg-[#050505]">
        <ImageAccordion items={marqueeImages} />
      </section>

      {/* ============================================================
          SECTION C — FEATURED ARCHITECTURE (03 / SELECTED WORK)
      ============================================================ */}
      <section className="section-spacing section-padding max-w-content mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 md:mb-12">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wide-arch text-[#737373] block mb-3">
              03 / SELECTED WORK
            </span>
            <h2 className="reveal text-section font-light tracking-tight text-[#F5F5F3]">
              Built around expression.
            </h2>
            <p className="text-sm text-[#737373] mt-2">
              Our latest project photography, from full elevations to crafted surface details.
            </p>
          </div>
          <Link
            to="/projects"
            className="text-xs uppercase tracking-architectural text-[#A3A3A3] hover:text-white transition-colors inline-flex items-center gap-1.5 py-1 group"
          >
            <span>Explore All Projects</span>
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="reveal"><FeaturedWork items={featuredProjects} /></div>
      </section>

      {/* ============================================================
          SECTION D — MATERIAL PHILOSOPHY
      ============================================================ */}
      <GradientReveal />

      {/* ============================================================
          SECTION E — PROCESS (4 Stages)
      ============================================================ */}
      <section className="section-spacing section-padding max-w-content mx-auto border-t border-[#262626]">
        <div className="mb-8 md:mb-12">
          <span className="text-[11px] font-mono uppercase tracking-wide-arch text-[#737373] block mb-3">
            04 // METHODOLOGY
          </span>
          <h2 className="reveal text-section font-light tracking-tight text-[#F5F5F3]">
            How we bring elevations to life.
          </h2>
        </div>

        <div className="process-grid stagger grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
          {[
            {
              step: '01',
              title: 'Share Your Vision',
              desc: 'Submit your architectural elevations, Revit/CAD files, or concept hand sketches for preliminary evaluation.',
            },
            {
              step: '02',
              title: 'Explore Materials',
              desc: 'Review physical samples, mock-ups, investment tiers, and finish durability tailored to your climate zone.',
            },
            {
              step: '03',
              title: 'Refine The Direction',
              desc: 'Engineer sub-frame details, wind pressure tolerance, joint reveals, and corner mitres with founding partners.',
            },
            {
              step: '04',
              title: 'Bring It To Life',
              desc: 'Coordinate fabrication precision, batch colour consistency, and seamless delivery onto your site.',
            },
          ].map((item) => (
            <div
              key={item.step}
              className="p-6 rounded-xl bg-[#080808] border border-[#262626] hover:border-white/30 hover:bg-[#0D0D0D] transition-all duration-300 ease-expo-out  flex flex-col justify-between group"
            >
              <div>
                <span className="text-3xl font-light text-[#737373] group-hover:text-[#E9E6DE] transition-colors block mb-4 font-mono">
                  {item.step}
                </span>
                <h3 className="text-lg font-medium text-[#F5F5F3] group-hover:text-white transition-colors mb-2">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#A3A3A3] group-hover:text-[#C5C5C2] transition-colors leading-relaxed">
                  {item.desc}
                </p>
              </div>
              <div className="w-8 h-0.5 bg-[#262626] group-hover:w-16 group-hover:bg-[#E9E6DE] transition-all duration-300 mt-6" />
            </div>
          ))}
        </div>
      </section>

      {/* ============================================================
          SECTION F — SEND US A DRAWING
      ============================================================ */}
      <section className="section-spacing section-padding max-w-content mx-auto border-t border-[#262626]">
        <div className="rounded-3xl bg-gradient-to-br from-[#121212] to-[#080808] border border-[#262626] hover:border-white/30 transition-all duration-500 p-8 sm:p-14 lg:p-20 relative overflow-hidden group">
          <div className="max-w-2xl relative z-10">
            <span className="text-[11px] font-mono uppercase tracking-wide-arch text-[#737373] block mb-4">
              CONVERSION // SUBMISSION PORTAL
            </span>
            <h2 className="reveal text-3xl sm:text-5xl lg:text-6xl font-light tracking-tight text-[#F5F5F3] leading-[1.08] mb-6">
              Have an elevation in mind?
            </h2>
            <p className="text-base sm:text-lg text-[#A3A3A3] leading-relaxed mb-10">
              Share your architectural drawing or design brief and start a conversation about your project. We accept PDF, DWG, DXF, and high-resolution renders up to 25MB.
            </p>
            <div className="flex flex-wrap items-center gap-5">
              <Link
                to="/send-a-drawing"
                className="fill-button px-8 py-4 rounded-full text-xs uppercase tracking-architectural font-medium bg-[#E9E6DE] text-black hover:bg-white transition-all duration-300 shadow-lg  active:scale-[0.98] inline-flex items-center gap-2 group/btn"
              >
                <span>Upload Your Drawing</span>
                <ArrowRight size={15} className="transition-transform group-hover/btn:translate-x-1" />
              </Link>
              <Link
                to="/contact"
                className="px-8 py-4 rounded-full text-xs uppercase tracking-architectural border border-white/20 text-[#F5F5F3] hover:bg-white/10 hover:border-white/40 transition-all inline-flex items-center gap-2"
              >
                <span>Talk to Our Team</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION G — MEET THE PARTNERS (05 / PEOPLE BEHIND KHOMAY CLAD)
      ============================================================ */}
      <section className="section-spacing section-padding max-w-content mx-auto border-t border-[#262626]">
        <div className="mb-8 md:mb-12">
          <span className="text-[11px] font-mono uppercase tracking-wide-arch text-[#737373] block mb-3">
            05 / PEOPLE BEHIND KHOMAY CLAD
          </span>
          <h2 className="reveal text-section font-light tracking-tight text-[#F5F5F3]">
            Built on a shared vision.
          </h2>
          <p className="text-sm text-[#A3A3A3] mt-2 max-w-xl">
            Direct personal involvement in every architectural consultation, specification review, and client relationship.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {owners.map((owner) => (
            <div
              key={owner.id}
              className="p-8 sm:p-10 rounded-2xl border bg-[#080808] border-[#262626] hover:border-white/40 transition-all duration-500 ease-expo-out  flex flex-col justify-between group shadow-lg"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-mono uppercase tracking-wide-arch px-2.5 py-0.5 rounded-full bg-white/5 text-[#E9E6DE] border border-white/10">
                    {owner.badge}
                  </span>
                  <span className="text-xs font-mono text-[#737373]">
                    {owner.role}
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-light text-[#F5F5F3] group-hover:text-white transition-colors mb-2">
                  {owner.name}
                </h3>
                <p className="text-xs font-mono text-[#E9E6DE] mb-4">
                  {owner.focusArea}
                </p>
                <p className="text-sm text-[#A3A3A3] group-hover:text-[#C5C5C2] leading-relaxed mb-8 transition-colors font-light">
                  {owner.consultationMsg}
                </p>
              </div>

              <div className="pt-6 border-t border-[#1C1C1C] group-hover:border-[#2C2C2C] flex items-center justify-between gap-4 transition-colors">
                <span className="text-xs font-mono text-[#737373]">
                  Direct Studio Leadership
                </span>
                <Link
                  to="/send-a-drawing"
                  className="px-5 py-2.5 rounded-full text-xs uppercase tracking-architectural font-medium flex items-center gap-2 transition-all duration-300  bg-white/10 hover:bg-white/20 text-[#F5F5F3] border border-white/15"
                >
                  <MessageSquare size={13} className="text-[#E9E6DE]" />
                  <span>Consult on Project ↗</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ============================================================
          SECTION H — FINAL CTA
      ============================================================ */}
      <section className="py-28 section-padding max-w-content mx-auto border-t border-[#262626] text-center flex flex-col items-center">
        <h2 className="reveal text-4xl sm:text-6xl lg:text-7xl font-light tracking-tight text-[#F5F5F3] mb-8 leading-[1.05]">
          Let's shape what comes next.
        </h2>
        <div className="flex flex-wrap items-center justify-center gap-5">
          <Link
            to="/send-a-drawing"
            className="fill-button px-8 py-4 rounded-full text-xs uppercase tracking-architectural font-medium bg-[#E9E6DE] text-black hover:bg-white transition-all duration-300 shadow-lg  active:scale-[0.98] inline-flex items-center gap-2 group"
          >
            <span>Start a Project</span>
            <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            to="/products"
            className="px-8 py-4 rounded-full text-xs uppercase tracking-architectural border border-white/20 text-[#F5F5F3] hover:bg-white/10 hover:border-white/40 transition-all inline-flex items-center gap-2"
          >
            <span>Explore Our Materials</span>
          </Link>
        </div>
      </section>
      <ElevationServices compact />
    </main>
  );
}
