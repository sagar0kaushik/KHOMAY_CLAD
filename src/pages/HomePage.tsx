import { faqs } from '../data/faq';
import RoadMap from '../components/RoadMap';
import DesktopHero from '../components/DesktopHero';
import { Link } from 'react-router-dom';
import { ArrowRight, Plus } from 'lucide-react';
import CardFileHero from '../components/CardFileHero';
import MaterialCards from '../components/MaterialCards';
import FeaturedWork from '../components/FeaturedWork';
import ImageAccordion from '../components/ImageAccordion';
import ElevationServices from '../components/ElevationServices';
import Owners from '../components/Owners';
import { AnimatedStats } from '../components/AnimatedStats';
import { projects } from '../data/projectsData';

const featured = projects.filter(p => p.featured).slice(0, 5);
const strip = projects.slice(0, 8).map(p => ({ src: p.image, label: p.title, to: `/projects/${p.slug}` }));

const Heading = ({ title, to, link }: { title: string; to?: string; link?: string }) => (
  <div className="reveal flex items-end justify-between gap-4 mb-6 md:mb-10">
    <h2 className="text-3xl md:text-5xl font-light text-white">{title}</h2>
    {to && <Link to={to} className="shrink-0 inline-flex items-center gap-1.5 text-sm text-neutral-400 hover:text-white py-2">{link}<ArrowRight size={14} /></Link>}
  </div>
);

export default function HomePage() {
  const wrap = 'max-w-7xl mx-auto px-5 md:px-8';
  return (
    <div className="bg-black text-white">
      <div className="md:hidden"><CardFileHero /></div>
      <div className="hidden md:block"><DesktopHero /></div>
      <AnimatedStats />

      <section className={`${wrap} py-14 md:py-20`}>
        <Heading title="Surfaces" to="/products" link="All" />
        <MaterialCards />
      </section>

      <section className="py-14 md:py-20">
        <div className={wrap}>
          <Heading title="Work" to="/projects" link="All projects" />
          <div className="reveal md:hidden"><FeaturedWork items={featured} /></div>
        </div>
        <div className="hidden md:block"><ImageAccordion items={strip} /></div>
      </section>

      <section className={`${wrap} py-14 md:py-20`}>
        <Heading title="How it works" />
        <RoadMap />
      </section>

      <Owners />

      <section className={`${wrap} py-14 md:py-20`}>
        <div className="reveal rounded-3xl border border-white/15 bg-[#0d0d0d] px-6 py-12 md:py-16 text-center">
          <h2 className="text-3xl md:text-5xl font-light text-white">Have a drawing?</h2>
          <div className="mt-7 flex flex-col sm:flex-row justify-center gap-3">
            <Link to="/send-a-drawing" className="rounded-full bg-white text-black px-7 py-4 text-sm font-medium active:scale-95 transition-transform">Upload drawing</Link>
            <Link to="/contact" className="rounded-full border border-white/20 px-7 py-4 text-sm text-white active:scale-95 transition-transform">Talk to us</Link>
          </div>
        </div>
      </section>

      <section className={`${wrap} pb-12`}>
        <h2 className="mb-4 text-2xl md:text-3xl font-light">House front and facade elevation: common questions</h2>
        {faqs.map(([q, a]) => (
          <details key={q} className="border-b border-white/10">
            <summary className="cursor-pointer py-4 text-white">{q}</summary>
            <p className="pb-4 text-neutral-400">{a}</p>
          </details>
        ))}
      </section>

      {/* Stays in the page for search engines, folded away for visitors. */}
      <details className={`${wrap} group pb-10`}>
        <summary className="flex items-center justify-between cursor-pointer list-none py-4 border-y border-white/10 text-sm text-neutral-400">
          Elevation and facade services<Plus size={16} className="transition-transform group-open:rotate-45" />
        </summary>
        <ElevationServices compact />
      </details>
    </div>
  );
}
