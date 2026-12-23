import { orbitDistance, dampOrbit } from '../lib/projectOrbit';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import { projects } from '../data/projectsData';
interface CarouselItem { title: string; image: string; category: string; slug: string; to?: string; }
interface CurvedFacadeCarouselProps { items?: CarouselItem[]; materialMode?: boolean; className?: string; onSelectProject?: (index: number) => void; showNavigationHint?: boolean; }
export default function CurvedFacadeCarousel({ className = '', onSelectProject, showNavigationHint = true, items = projects, materialMode = false }: CurvedFacadeCarouselProps) {
  const root = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLAnchorElement | null)[]>([]);
  const motion = useRef({ value: 0, target: 0, dragging: false, startX: 0, startY: 0, until: 0, nextSlide: 0, startValue: 0, moved: false, hovered: false, focused: false, paused: false, visible: true });
  const [animated, setAnimated] = useState(false);
  const [paused, setPaused] = useState(false);
  const [active, setActive] = useState(0);
  useEffect(() => {
    const query = matchMedia('(prefers-reduced-motion: no-preference)');
    const update = () => setAnimated(query.matches);
    update(); query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  useEffect(() => {
    if (!animated || !root.current) return;
    const element = root.current, state = motion.current;
    let width = element.clientWidth, frame = 0, last = performance.now(), activeIndex = -1;
    const resize = new ResizeObserver(() => { width = element.clientWidth; }); resize.observe(element);
    const visible = new IntersectionObserver(([entry]) => { state.visible = entry.isIntersecting; }); visible.observe(element);
    const count = items.length;
    state.nextSlide = performance.now() + 3200;
    const wheel = (event: WheelEvent) => {
      const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.shiftKey ? event.deltaY : 0;
      if (!delta || event.ctrlKey) return;
      event.preventDefault();
      const factor = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? width : 1;
      const spacing = width < 768 ? Math.min(width * .72, 300) * .9 : Math.min(265, width*.27);
      state.target += Math.max(-1, Math.min(1, delta * factor / spacing));
      state.until = performance.now() + 1800;
      state.nextSlide = state.until + 3000;
    };
    element.addEventListener('wheel', wheel, { passive: false });
    const tick = (now: number) => {
      const dt = Math.min((now-last)/1000, .05); last = now;
      if (state.visible && !document.hidden) {
        const compact = width < 1024;
        if (!state.dragging && !state.hovered && !state.focused && !state.paused && now > state.until) {
          if (compact) { if (now >= state.nextSlide) { state.target = Math.round(state.target)+1; state.nextSlide = now+3200; } }
          else state.target += dt * .22;
        } else if (compact) state.nextSlide = now+3200;
        state.value = dampOrbit(state.value, state.target, dt);
        // Rebase both values together: no discontinuity when crossing the last image.
        if (Math.abs(state.value) > count*2) { const shift = Math.trunc(state.value/count)*count; state.value -= shift; state.target -= shift; state.startValue -= shift; }
        const spacing = width < 768 ? Math.min(width*.72, 300)*.9 : Math.min(265, width*.27);
        cards.current.forEach((card,index) => {
          if (!card) return;
          const distance = orbitDistance(index, state.value, count);
          const shown = Math.abs(distance) < 3.4;
          card.style.visibility = shown ? 'visible' : 'hidden';
          card.tabIndex = shown ? 0 : -1;
          card.setAttribute('aria-hidden', String(!shown));
          if (!shown) return;
          card.style.opacity = String(Math.min(1, Math.max(0,(3.4-Math.abs(distance))*1.8)));
          card.style.zIndex = String(100-Math.round(Math.abs(distance)*10));
          card.style.transform = `translate(-50%, -50%) translate3d(${distance*spacing}px, ${Math.abs(distance)*12}px, ${-distance*distance*(width < 768 ? 105 : 62)}px) rotateY(${-distance*16}deg)`;
        });
        const next = ((Math.round(state.value)%count)+count)%count;
        if (next!==activeIndex) { activeIndex=next; setActive(next); }
      }
      frame=requestAnimationFrame(tick);
    };
    frame=requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(frame); element.removeEventListener('wheel', wheel); resize.disconnect(); visible.disconnect(); cards.current.forEach(card=>{ if(card) { card.removeAttribute('style'); card.removeAttribute('aria-hidden'); card.removeAttribute('tabindex'); } }); };
  }, [animated, items]);
  const step = (direction: number) => { motion.current.target = Math.round(motion.current.target)+direction; motion.current.until=performance.now()+1800; motion.current.nextSlide=performance.now()+3200; };
  return <section className={`project-orbit ${animated ? 'is-animated' : ''} ${className}`} aria-label={materialMode ? "Facade material carousel" : "Project photograph carousel"}>
    <div ref={root} className="project-orbit-track" onPointerEnter={event=>{if(event.pointerType==='mouse') motion.current.hovered=true;}} onPointerLeave={()=>{motion.current.hovered=false;}}
      onFocusCapture={event=>{motion.current.focused=(event.target as HTMLElement).matches(':focus-visible');}} onBlurCapture={event=>{if(!event.currentTarget.contains(event.relatedTarget)) motion.current.focused=false;}}
      onKeyDown={event=>{if(animated && (event.key==='ArrowLeft'||event.key==='ArrowRight')) {event.preventDefault();step(event.key==='ArrowRight'?1:-1);}}}
      onPointerDown={event=>{if(!animated || event.button!==0)return;const s=motion.current;s.dragging=true;s.startX=event.clientX;s.startY=event.clientY;s.startValue=s.target;s.moved=false;}}
      onPointerMove={event=>{const s=motion.current;if(!s.dragging)return;const delta=event.clientX-s.startX;const vertical=event.clientY-s.startY;if(!s.moved && Math.abs(vertical)>Math.abs(delta))return;if(Math.abs(delta)>6) {s.moved=true;event.currentTarget.setPointerCapture(event.pointerId);}const width=event.currentTarget.clientWidth;const spacing=width<768?Math.min(width*.72,300)*.9:265;s.target=s.startValue-delta/spacing;}}
      onPointerUp={event=>{const s=motion.current;s.dragging=false;s.until=performance.now()+1600;s.nextSlide=performance.now()+3200;if(s.moved && event.currentTarget.clientWidth<1024)s.target=Math.round(s.target);if(event.currentTarget.hasPointerCapture(event.pointerId))event.currentTarget.releasePointerCapture(event.pointerId);}}
      onPointerCancel={()=>{motion.current.dragging=false;motion.current.moved=true;}}
      onLostPointerCapture={event=>{if(event.target===event.currentTarget)motion.current.dragging=false;}}
      onClickCapture={event=>{if(motion.current.moved){event.preventDefault();event.stopPropagation();motion.current.moved=false;}}}>
      {items.map((project,index)=><Link ref={element=>{cards.current[index]=element;}} className="project-orbit-card" key={project.slug} to={project.to || `/projects/${project.slug}`} draggable={false}
        onDragStart={event=>event.preventDefault()} onClick={onSelectProject?event=>{event.preventDefault();onSelectProject(index);}:undefined}>
        <img src={project.image} alt={project.title} width="960" height="1200" draggable={false} loading={index<4?'eager':'lazy'} decoding="async" />
        <div><span>{project.category}</span><h2>{project.title}</h2><p>{materialMode ? "Explore system →" : "View project →"}</p></div>
      </Link>)}
    </div>
    {animated && <div className="project-orbit-controls"><p>{String(active+1).padStart(2,'0')} / {items.length}{showNavigationHint && <span> · Swipe, drag or use your touchpad</span>}</p><div>
      <button type="button" onClick={()=>step(-1)} aria-label={materialMode ? "Previous material" : "Previous project"}><ArrowLeft size={18}/></button>
      <button type="button" onClick={()=>{motion.current.paused=!paused;setPaused(!paused);}} aria-label={paused?'Resume rotation':'Pause rotation'}>{paused?<Play size={17}/>:<Pause size={17}/>}</button>
      <button type="button" onClick={()=>step(1)} aria-label={materialMode ? "Next material" : "Next project"}><ArrowRight size={18}/></button>
    </div></div>}
  </section>;
}
