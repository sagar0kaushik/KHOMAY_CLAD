import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

const links = [['Products', '/products'], ['Projects', '/projects'], ['About', '/about'], ['Contact', '/contact'], ['Privacy', '/privacy']];
const contacts = [['+91 70621 63040', 'tel:+917062163040'], ['+91 76830 31828', 'tel:+917683031828'], ['khomayclad@gmail.com', 'mailto:khomayclad@gmail.com']];

export default function Footer() {
  const outer = useRef<HTMLElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  // Parallax reveal: the footer's content rises more slowly than the page uncovers it.
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const draw = () => {
      const box = outer.current, el = inner.current;
      if (box && el) {
        const r = box.getBoundingClientRect();
        const seen = Math.min(1, Math.max(0, (innerHeight - r.top) / Math.min(r.height, innerHeight)));
        el.style.transform = `translateY(${(seen - 1) * 45}%)`;
        el.style.opacity = String(0.25 + 0.75 * seen);
      }
      frame = requestAnimationFrame(draw);
    };
    const io = new IntersectionObserver(([e]) => { cancelAnimationFrame(frame); if (e.isIntersecting) draw(); });
    if (outer.current) io.observe(outer.current);
    return () => { io.disconnect(); cancelAnimationFrame(frame); };
  }, []);
  return (
    <footer ref={outer} className="site-footer overflow-hidden border-t border-[#262626] bg-[#000000] text-[#F5F5F3]">
      <div ref={inner} className="footer-inner">
      <div className="max-w-7xl mx-auto px-5 md:px-8 pt-12 pb-24 md:pb-10 text-center">
        <nav aria-label="Footer" className="flex flex-wrap justify-center gap-2">
          {links.map(([name, to]) => <Link key={to} to={to} className="rounded-full border border-white/15 px-5 py-3 text-sm active:scale-95 transition-transform">{name}</Link>)}
        </nav>
        <ul className="mt-8 flex flex-col md:flex-row justify-center md:gap-10 text-sm text-neutral-400">
          {contacts.map(([name, href]) => <li key={href}><a href={href} className="inline-block py-2.5 hover:text-white">{name}</a></li>)}
        </ul>
        <p className="mt-6 text-xs text-neutral-500">© {new Date().getFullYear()} KHOMAY CLAD</p>
      </div>
      <svg className="footer-wordmark" viewBox="0 0 1000 150" aria-hidden="true">
        <defs><linearGradient id="footer-fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e9dfcd" stopOpacity=".85" /><stop offset="1" stopColor="#e9dfcd" stopOpacity=".08" /></linearGradient></defs>
        <text x="500" y="122" textAnchor="middle" textLength="970" lengthAdjust="spacingAndGlyphs" fill="url(#footer-fade)">KHOMAY CLAD</text>
      </svg>
      </div>
    </footer>
  );
}
