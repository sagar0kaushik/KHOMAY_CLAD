import ProjectsDesktop from './ProjectsDesktop';
import { useEffect, useMemo, useState } from 'react';
import DepthCarousel from '../components/DepthCarousel';
import { projects, projectFilterCategories } from '../data/projectsData';

export default function ProjectsPage() {
  const [filter, setFilter] = useState<string>('All Projects');
  const list = useMemo(() => filter === 'All Projects' ? projects : projects.filter(p => p.category === filter || p.type === filter), [filter]);
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const q = matchMedia('(min-width: 1024px)');
    const sync = () => setWide(q.matches);
    sync(); q.addEventListener('change', sync);
    return () => q.removeEventListener('change', sync);
  }, []);
  if (wide) return <ProjectsDesktop />;
  return (
    <div className="bg-black text-white min-h-screen pt-28 pb-16">
      <h1 className="text-center text-4xl md:text-6xl font-light">Projects</h1>
      <div className="mt-6 flex gap-2 overflow-x-auto px-5 md:justify-center [scrollbar-width:none]">
        {projectFilterCategories.map(c => (
          <button key={c} type="button" aria-pressed={c === filter} onClick={() => setFilter(c)}
            className={`shrink-0 rounded-full border px-5 py-3 text-sm ${c === filter ? 'bg-white text-black border-white' : 'border-white/15 text-neutral-400'}`}>{c}</button>
        ))}
      </div>
      <div className="mt-6">{list.length ? <DepthCarousel items={list} /> : <p className="text-center py-20 text-neutral-500">No projects in this group yet.</p>}</div>
    </div>
  );
}
