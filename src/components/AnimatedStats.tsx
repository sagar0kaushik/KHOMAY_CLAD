import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
const stats = [
  { value: 8, suffix: '+', label: 'Years of facade excellence' },
  { value: 1200, suffix: '+', label: 'Landmark elevations delivered' },
  { value: 4, suffix: '', label: 'Engineered material lineups' },
  { value: 100, suffix: '%', label: 'Direct owner supervision' },
];
const format = (value: number) => Math.round(value).toLocaleString('en-IN');
export function AnimatedStats() {
  const root = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const values = gsap.utils.toArray<HTMLElement>('[data-stat-value]', root.current);
        values.forEach((element, index) => {
          const count = { value: 0 };
          const target = stats[index].value;
          element.textContent = '0';
          gsap.to(count, { value: target, duration: 1.25, delay: index * .07, ease: 'power2.out',
            scrollTrigger: { trigger: root.current, start: 'top 88%', once: true },
            onUpdate: () => { element.textContent = format(count.value); },
            onComplete: () => { element.textContent = format(target); }
          });
        });
        return () => values.forEach((element, index) => { element.textContent = format(stats[index].value); });
      }, root);
      return () => ctx.revert();
    });
    return () => media.revert();
  }, []);
  return <section className="studio-stats" ref={root} aria-label="KHOMAY CLAD studio statistics">
    <div className="stats-grid max-w-content mx-auto section-padding">
      {stats.map(stat => <div className="stat-item" key={stat.label}>
        <div className="stat-number" aria-label={`${format(stat.value)}${stat.suffix}`}>
          <span className="stat-width" aria-hidden="true">{format(stat.value)}{stat.suffix}</span>
          <span className="stat-display" aria-hidden="true"><span data-stat-value>{format(stat.value)}</span><span className="stat-suffix">{stat.suffix}</span></span>
        </div>
        <p>{stat.label}</p>
      </div>)}
    </div>
  </section>;
}
export default AnimatedStats;
