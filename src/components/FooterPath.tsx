import { useId, useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
export default function FooterPath() {
  const root = useRef<HTMLDivElement>(null);
  const id = `facade-path-${useId().replace(/:/g, '')}`;
  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from('.footer-path-mobile text', { opacity: 0, y: 24, stagger: .15, duration: .9, scrollTrigger: { trigger: root.current, start: 'top 85%', once: true } });
        gsap.fromTo('.footer-path-desktop textPath', { attr: { startOffset: '-85%' } }, { attr: { startOffset: '0%' }, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'top 60%', scrub: .15, once: true, invalidateOnRefresh: true } });
      }, root);
      return () => ctx.revert();
    });
    return () => media.revert();
  }, []);
  return <div className="footer-path" ref={root}>
    <span className="footer-path-label">KHOMAY CLAD / Shaping the exterior</span>
    <svg className="footer-path-desktop" viewBox="0 0 1440 460" role="img" aria-label="Every line has purpose. Every surface, a new possibility. KHOMAY CLAD.">
      <defs><path id={id} d="M 60 335 C 180 330 190 115 360 125 S 650 350 810 255 S 1130 70 1380 155" /></defs>
      <text textLength="1250" lengthAdjust="spacingAndGlyphs"><textPath href={`#${id}`} startOffset="0%">Every line has purpose. Every surface, a new possibility. KHOMAY CLAD.</textPath></text>
    </svg>
    <svg className="footer-path-mobile" viewBox="0 0 400 300" role="img" aria-label="Every line has purpose. Every surface, a new possibility. KHOMAY CLAD.">
      {/* Every curve runs left to right, so no word is ever upside down. */}
      <defs>
        <path id={`${id}-m1`} d="M 16 80 Q 200 20 384 80" />
        <path id={`${id}-m2`} d="M 16 140 Q 200 190 384 140" />
        <path id={`${id}-m3`} d="M 16 250 Q 200 220 384 250" />
      </defs>
      {['Every line has purpose.', 'Every surface, a new possibility.', 'KHOMAY CLAD'].map((line, i) => (
        <text key={line} textAnchor="middle" className={i === 2 ? 'footer-brand' : undefined}><textPath href={`#${id}-m${i + 1}`} startOffset="50%">{line}</textPath></text>
      ))}
    </svg>
    <div className="footer-path-bottom"><span>Designed with intent.</span><span>Built around your vision.</span></div>
  </div>;
}
