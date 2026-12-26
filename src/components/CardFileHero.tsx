import ThemeToggle from './ThemeToggle';
import { useLayoutEffect, useRef, useState } from 'react';
import CurvedFacadeCarousel from './CurvedFacadeCarousel';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ArrowUpRight, ArrowLeft, ArrowRight, X } from 'lucide-react';

import { heroCards } from '../data/heroMaterials';
export { heroCards } from '../data/heroMaterials';

const mobileHeroCards = heroCards.map((card, index) => ({ ...card, slug: `material-${index}` }));

export default function CardFileHero() {
  const [compact, setCompact] = useState(false);
  useLayoutEffect(() => {
    const query = matchMedia('(max-width: 1023px)');
    const update = () => setCompact(query.matches);
    update(); query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const selectedRef = useRef<number | null>(null);
  const hoveredRef = useRef<number | null>(null);
  const setters = useRef<((value: number) => void)[]>([]);
  const reducedRef = useRef(false);
  const [selected, setSelected] = useState<number | null>(null);

  const wave = (index: number | null) => {
    hoveredRef.current = index;
    setters.current.forEach((move, i) => {
      const distance = index === null ? Infinity : Math.abs(i - index);
      const lift = selectedRef.current === i ? 230 : Math.exp(-distance * distance / 3.2) * 82;
      move(window.matchMedia('(max-width: 767px)').matches ? 0 : -lift);
    });
  };
  const choose = (index: number | null) => {
    selectedRef.current = index;
    setSelected(index);
    wave(hoveredRef.current);
  };

  useLayoutEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mobile = window.matchMedia('(max-width: 767px)');
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.file-card-motion', root.current);
      const configure = () => {
        reducedRef.current = query.matches;
        gsap.killTweensOf(cards);
        setters.current = cards.map(card => query.matches
          ? (value: number) => { gsap.set(card, { y: value }); }
          : gsap.quickTo(card, 'y', { duration: .65, ease: 'power3.out' }));
        wave(hoveredRef.current);
      };
      configure();
      query.addEventListener('change', configure);
      mobile.addEventListener('change', configure);
      if (!query.matches) gsap.from('.file-hero-heading, .file-hero-summary', { opacity: 0, y: 18, duration: .8, stagger: .1, ease: 'power2.out' });
      return () => { query.removeEventListener('change', configure); mobile.removeEventListener('change', configure); gsap.killTweensOf(cards); };
    }, root);
    return () => { ctx.revert(); setters.current = []; };
  }, []);

  const step = (direction: number) => {
    const next = ((selectedRef.current ?? -1) + direction + heroCards.length) % heroCards.length;
    choose(next);
    const target = stage.current?.querySelector<HTMLElement>(`[data-card-index="${next}"]`);
    if (target && viewport.current) viewport.current.scrollTo({ left: target.offsetLeft - 24, behavior: reducedRef.current ? 'instant' : 'smooth' });
  };

  return <section className="file-hero" ref={root} aria-labelledby="file-hero-title" onKeyDown={event => {
    if (event.key === 'Escape') choose(null);
  }}>
    <div className="file-hero-masthead">
      <Link to="/" aria-label="KHOMAY CLAD home"><img src="/khomay-clad-white.png" alt="KHOMAY CLAD" width="792" height="132" /></Link>
      <span>Architectural elevation studio</span>
      <div className="flex items-center gap-3 justify-self-end">
        <Link to="/contact" className="file-hero-contact">Start a project <ArrowUpRight size={14} /></Link>
        <ThemeToggle />
      </div>
    </div>
    <div className="file-hero-intro" data-lag="0.12">
      <h1 id="file-hero-title" className="file-hero-heading">Facades for<br /><span>every vision.</span></h1>
      <div className="file-hero-summary"><p>One studio for expressive metal facades,<br className="hidden sm:block" /> WPC systems and bespoke exterior surfaces.</p><span>Explore the material file below.</span></div>
    </div>
    {compact && <CurvedFacadeCarousel className="hero-material-orbit" items={mobileHeroCards} materialMode showNavigationHint={false} />}
    <div className="file-viewport" ref={viewport}>
      <div className="file-stage" ref={stage} onPointerMove={event => {
        if (event.pointerType !== 'mouse' || !stage.current) return;
        const bounds = stage.current.getBoundingClientRect();
        const cardWidth = window.innerWidth < 768 ? 190 : 250;
        const stride = (bounds.width - cardWidth) / (heroCards.length - 1);
        wave(Math.max(0, Math.min(heroCards.length - 1, Math.floor((event.clientX - bounds.left) / stride))));
      }} onPointerLeave={() => wave(null)}>
        {heroCards.map((card, index) => <div key={card.title} className={`file-slot ${selected === index ? 'is-selected' : ''}`} data-card-index={index} style={{ '--i': index, '--n': heroCards.length - 1 } as React.CSSProperties}>
          <div className="file-card-motion"><button type="button" className="on-media file-card" aria-label={`${card.title}: ${selected === index ? 'close' : 'view'} material`} aria-pressed={selected === index} aria-controls="file-selection" onClick={() => choose(selected === index ? null : index)} onFocus={() => wave(index)} onBlur={() => wave(null)} onKeyDown={event => {
            if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
              event.preventDefault();
              const next = (index + (event.key === 'ArrowRight' ? 1 : -1) + heroCards.length) % heroCards.length;
              stage.current?.querySelector<HTMLButtonElement>(`[data-card-index="${next}"] button`)?.focus();
            }
          }}>
            <img src={card.image} alt="" width="600" height="800" loading={index < 5 ? 'eager' : 'lazy'} draggable={false} />
            <div className="file-card-shade" />
            <div className="file-card-top"><span>{card.title}</span><span>{String(index + 1).padStart(2, '0')}</span></div>
            <div className="file-card-bottom"><span>{card.category}</span><ArrowUpRight size={18} /></div>
          </button></div>
        </div>)}
      </div>
    </div>
    <div className="file-hero-bottom">
      <div id="file-selection" className="file-selection" aria-live="polite">
        {selected === null ? <p>Explore the file. Swipe or select a material.</p> : <><div><span>{heroCards[selected].category}</span><strong>{heroCards[selected].title}</strong></div><Link className="fill-button" to={heroCards[selected].to}><span>Explore system</span><ArrowUpRight size={15} /></Link><button className="file-close" onClick={() => choose(null)} aria-label="Close selected material"><X size={16} /></button></>}
      </div>
      <div className="file-controls"><button onClick={() => step(-1)} aria-label="Previous material"><ArrowLeft size={16} /></button><span>{selected === null ? '01' : String(selected + 1).padStart(2, '0')} / {heroCards.length}</span><button onClick={() => step(1)} aria-label="Next material"><ArrowRight size={16} /></button></div>
    </div>
  </section>;
}
