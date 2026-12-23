import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { completedProjects } from '../data/completedProjects';
export default function CompletedMetalGallery() {
  return <section className="section-padding max-w-content mx-auto py-16" aria-labelledby="completed-metal-title">
    <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
      <div><p className="text-xs uppercase tracking-widest text-neutral-400 mb-4">Completed work / Metal facades</p><h2 id="completed-metal-title" className="text-3xl sm:text-5xl font-light">Metal, brought to life.</h2><p className="text-neutral-400 text-sm leading-relaxed max-w-xl mt-5">Installed elevations and close-up details: folded panels, sculptural screens and overlapping metal surfaces.</p></div>
      <Link to="/projects" className="inline-flex items-center gap-2 text-sm border-b border-white/30 pb-2">Explore the circular gallery <ArrowUpRight size={16} /></Link>
    </div>
    <div className="columns-1 sm:columns-2 lg:columns-3 gap-6">
      {completedProjects.flatMap(project => project.galleryImages.map((image, index) => <Link key={image} to={`/projects/${project.slug}`} className="group block break-inside-avoid mb-6 rounded-xl overflow-hidden border border-white/15 bg-neutral-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
        <div className="overflow-hidden"><img src={image} alt={`${project.title}${index ? ' — alternate view' : ''}`} width="1024" height="1280" loading="lazy" decoding="async" className="w-full h-auto transition-transform duration-500 motion-safe:group-hover:scale-[1.025]" /></div>
        <div className="p-5"><span className="text-[10px] uppercase tracking-widest text-neutral-400">Completed / Metal facade</span><h3 className="text-lg mt-2 flex items-center justify-between gap-3">{project.title}<ArrowUpRight className="shrink-0" size={16} /></h3></div>
      </Link>))}
    </div>
  </section>;
}
