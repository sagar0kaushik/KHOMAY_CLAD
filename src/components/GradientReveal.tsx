import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
gsap.registerPlugin(ScrollTrigger);

export default function GradientReveal() {
  const root = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top top', end: () => `+=${Math.round((root.current?.clientHeight || window.innerHeight) * 1.1)}`, pin: true, scrub: .3, invalidateOnRefresh: true } });
        tl.to('.gradient-opening', { autoAlpha: 0, y: -24, duration: .3 })
          .to('.gradient-ink', { yPercent: -110, duration: 1.2, ease: 'none' }, 0)
          .fromTo('.gradient-message', { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: .4 }, .65)
          .to('.gradient-message', { autoAlpha: 0, y: -30, duration: .3 }, 1.5)
          .to('.gradient-ink', { yPercent: 0, duration: 1.2, ease: 'none' }, 1.55)
          .fromTo('.gradient-ending', { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: .4 }, 2.2);
      }, root);
      return () => ctx.revert();
    });
    return () => media.revert();
  }, []);
  return <section className="gradient-reveal" ref={root} aria-label="Our approach to architectural facades">
    <div className="gradient-ink" aria-hidden="true" />
    <div className="gradient-opening"><span>01 / The idea</span><h2>Every elevation<br /><em>starts with a vision.</em></h2></div>
    <div className="gradient-message"><span>02 / The material</span><h2>Beyond the surface.<br /><em>Into the architecture.</em></h2><p>Metal, texture and light.<br />Engineered to work together.</p></div>
    <div className="gradient-ending"><div><span>03 / The expression</span><h2>Your vision.<br /><em>Made tangible.</em></h2></div><p>From a first drawing to a considered facade.<br />Let’s shape your next elevation.</p><Link to="/send-a-drawing" className="fill-button"><span>Share your drawing</span><ArrowUpRight size={16} /></Link></div>
  </section>;
}
