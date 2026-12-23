import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <main className="min-h-screen bg-black text-[#F5F5F3] pt-40 pb-20 section-padding max-w-content mx-auto flex flex-col items-center justify-center text-center">
      <span className="text-[11px] font-mono uppercase tracking-wide-arch text-[#737373] block mb-4">
        ERROR // 404
      </span>
      <h1 className="text-6xl sm:text-8xl font-light tracking-tight text-[#F5F5F3] mb-4">
        Void
      </h1>
      <p className="text-base sm:text-lg text-[#A3A3A3] max-w-md leading-relaxed mb-8">
        The architectural page you are seeking does not exist in this elevation. Return to our material collections or explore project archives.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-4">
        <Link
          to="/"
          className="fill-button px-8 py-3.5 rounded-full text-xs uppercase tracking-architectural font-medium bg-[#E9E6DE] text-black hover:bg-white transition-all inline-flex items-center gap-2"
        >
          <span>Return Home</span>
          <ArrowRight size={14} />
        </Link>
        <Link
          to="/products"
          className="px-8 py-3.5 rounded-full text-xs uppercase tracking-architectural border border-white/20 text-[#F5F5F3] hover:bg-white/5 transition-all"
        >
          Explore Materials
        </Link>
      </div>
    </main>
  );
}
