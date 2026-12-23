import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, ArrowRight, ShieldCheck, MessageSquare, Layers } from 'lucide-react';
import { projects } from '../data/projectsData';

export default function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <main className="min-h-screen bg-black text-[#F5F5F3] pt-40 pb-20 section-padding max-w-content mx-auto text-center flex flex-col items-center justify-center">
        <h1 className="text-4xl font-light mb-4">Project Not Found</h1>
        <p className="text-sm text-[#A3A3A3] mb-8">
          The requested project could not be located in our archive.
        </p>
        <Link
          to="/projects"
          className="fill-button px-6 py-3 rounded-full text-xs uppercase tracking-architectural bg-[#E9E6DE] text-black font-medium"
        >
          Return to Projects Journal
        </Link>
      </main>
    );
  }

  // Related projects
  const relatedProjects = projects
    .filter((p) => p.slug !== project.slug && (p.category === project.category || p.type === project.type))
    .slice(0, 3);


  return (
    <main className="bg-black text-[#F5F5F3] pt-32 pb-28 selection:bg-[#E9E6DE]/20 selection:text-white">
      {/* Back link */}
      <div className="section-padding max-w-content mx-auto mb-8">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-xs uppercase tracking-architectural text-[#A3A3A3] hover:text-white transition-colors"
        >
          <ArrowLeft size={14} />
          <span>Back to Journal</span>
        </button>
      </div>

      {/* Header Info */}
      <section className="section-padding max-w-content mx-auto mb-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#262626]">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-[11px] font-mono uppercase tracking-wide-arch text-[#E9E6DE] bg-white/5 border border-white/10 px-2.5 py-1 rounded">
                {project.studyNumber}
              </span>
              <span className="text-[11px] font-mono uppercase tracking-wide-arch text-[#737373]">
                {project.category} // {project.type}
              </span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-light tracking-tight text-[#F5F5F3] leading-[1.08] mb-4">
              {project.title}
            </h1>
            <p className="text-sm sm:text-base text-[#A3A3A3] max-w-2xl leading-relaxed">
              {project.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              to="/send-a-drawing"
              className="fill-button px-7 py-3.5 rounded-full text-xs uppercase tracking-architectural font-medium bg-[#E9E6DE] text-black hover:bg-white transition-all inline-flex items-center gap-2 shadow"
            >
              <MessageSquare size={14} />
              <span>Discuss a Similar Facade</span>
            </Link>
            <Link
              to="/send-a-drawing"
              className="px-7 py-3.5 rounded-full text-xs uppercase tracking-architectural border border-white/20 text-[#F5F5F3] hover:bg-white/5 transition-all inline-flex items-center gap-2"
            >
              <span>Submit Drawing</span>
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* Full-width Hero Image */}
      <section className="section-padding max-w-content mx-auto mb-16">
        <div className="relative aspect-[16/9] rounded-3xl overflow-hidden bg-[#101010] border border-[#262626]">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-6 right-6 bg-black/80 backdrop-blur-md px-3.5 py-1.5 rounded border border-white/10 text-[10px] font-mono text-[#F5F5F3] uppercase tracking-wider">
            {project.completed ? 'COMPLETED METAL FACADE' : 'PROJECT PHOTOGRAPHY'}
          </div>
        </div>
      </section>

      {/* Technical Specifications Bar */}
      {!project.photography && <section className="section-padding max-w-content mx-auto mb-20">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 p-6 sm:p-8 rounded-2xl bg-[#080808] border border-[#262626]">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-wide-arch text-[#737373] block mb-1">
              MATERIAL SYSTEM
            </span>
            <span className="text-sm text-[#F5F5F3] font-medium block">
              {project.material}
            </span>
          </div>
          <div>
            <span className="text-[10px] font-mono uppercase tracking-wide-arch text-[#737373] block mb-1">
              ENVELOPE AREA
            </span>
            <span className="text-sm text-[#F5F5F3] font-medium block">
              {project.area}
            </span>
          </div>
          <div>
            <span className="text-[10px] font-mono uppercase tracking-wide-arch text-[#737373] block mb-1">
              SUBSTRUCTURE SYSTEM
            </span>
            <span className="text-sm text-[#F5F5F3] font-medium block">
              {project.substructure}
            </span>
          </div>
          <div>
            <span className="text-[10px] font-mono uppercase tracking-wide-arch text-[#737373] block mb-1">
              LOCATION SCOPE
            </span>
            <span className="text-sm text-[#F5F5F3] font-medium block">
              {project.locationScope}
            </span>
          </div>
        </div>
      </section>}

      {/* Design Concept Story */}
      <section className="section-padding max-w-content mx-auto mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <span className="text-[11px] font-mono uppercase tracking-wide-arch text-[#737373] block mb-3">
              ARCHITECTURAL NARRATIVE
            </span>
            <h3 className="text-2xl sm:text-3xl font-light text-[#F5F5F3]">
              Engineering the envelope.
            </h3>
          </div>
          <div className="lg:col-span-8">
            <p className="text-base sm:text-lg text-[#A3A3A3] leading-relaxed mb-6 font-light">
              {project.conceptStory}
            </p>
            <p className="text-sm text-[#737373] leading-relaxed">
              Project titles describe the photographed elevation.
            </p>
          </div>
        </div>
      </section>

      {/* Image Gallery */}
      {project.galleryImages.length > 1 && (
        <section className="section-padding max-w-content mx-auto mb-24">
          <div className="mb-8">
            <span className="text-[11px] font-mono uppercase tracking-wide-arch text-[#737373] block mb-2">
              SURFACE DETAILS &amp; ELEVATION PERSPECTIVES
            </span>
            <h3 className="text-xl font-light text-[#F5F5F3]">Project Gallery</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {project.galleryImages.map((img, idx) => (
              <div
                key={idx}
                className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-neutral-900 border border-[#262626]"
              >
                <img
                  src={img}
                  alt={`${project.title} detail perspective ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Related Studies */}
      <section className="section-padding max-w-content mx-auto border-t border-[#262626] pt-20">
        <div className="flex items-center justify-between mb-10">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wide-arch text-[#737373] block mb-1">
              CONTINUE EXPLORATION
            </span>
            <h3 className="text-2xl font-light text-[#F5F5F3]">Related Architectural Studies</h3>
          </div>
          <Link
            to="/projects"
            className="text-xs uppercase tracking-architectural text-[#A3A3A3] hover:text-white transition-colors inline-flex items-center gap-1.5"
          >
            <span>All Projects</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {relatedProjects.map((rp) => (
            <Link
              key={rp.id}
              to={`/projects/${rp.slug}`}
              className="group p-4 rounded-xl bg-[#080808] border border-[#262626] hover:border-white/30 transition-all flex flex-col justify-between"
            >
              <div className="aspect-[4/3] rounded-lg overflow-hidden bg-neutral-900 mb-4">
                <img
                  src={rp.image}
                  alt={rp.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div>
                <span className="text-[10px] font-mono text-[#737373] uppercase tracking-wider block mb-1">
                  {rp.studyNumber} // {rp.category}
                </span>
                <h4 className="text-base font-medium text-[#F5F5F3] group-hover:text-white flex items-center justify-between">
                  <span>{rp.title}</span>
                  <ArrowUpRight size={14} className="text-[#737373] group-hover:text-[#E9E6DE]" />
                </h4>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
