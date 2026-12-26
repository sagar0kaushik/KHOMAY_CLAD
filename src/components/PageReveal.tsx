import { useLayoutEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

// A curtain covers the old page and clips away to reveal the new one.
export default function PageReveal() {
  const { pathname } = useLocation();
  const ref = useRef<HTMLDivElement>(null);
  const previous = useRef(pathname);
  useLayoutEffect(() => {
    if (previous.current === pathname) return;
    previous.current = pathname;
    const el = ref.current;
    if (!el?.animate || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    el.style.display = 'grid';
    const run = el.animate(
      [{ clipPath: 'inset(0 0 0 0)' }, { clipPath: 'inset(0 0 0 0)', offset: 0.25 }, { clipPath: 'inset(0 0 100% 0)' }],
      { duration: 800, easing: 'cubic-bezier(.76,0,.24,1)' }
    );
    run.onfinish = () => { el.style.display = 'none'; };
    return () => run.cancel();
  }, [pathname]);
  return (
    <div ref={ref} aria-hidden="true" className="on-media pointer-events-none fixed inset-0 z-[100] place-items-center bg-[#111114] text-2xl font-light tracking-[.3em] text-white" style={{ display: 'none' }}>
      KHOMAY CLAD
    </div>
  );
}
