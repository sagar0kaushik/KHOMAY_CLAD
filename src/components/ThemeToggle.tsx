import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

export default function ThemeToggle() {
  const [light, setLight] = useState(false);
  useEffect(() => {
    // The hero and the navbar each have a button, so both follow the attribute.
    const root = document.documentElement;
    const sync = () => setLight(root.dataset.theme === 'light');
    sync();
    const watch = new MutationObserver(sync);
    watch.observe(root, { attributes: true, attributeFilter: ['data-theme'] });
    return () => watch.disconnect();
  }, []);
  const toggle = (e: React.MouseEvent) => {
    const next = light ? 'dark' : 'light';
    const apply = () => { document.documentElement.dataset.theme = next; };
    const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } };
    if (!doc.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) apply();
    else {
      // Circular wipe that grows from the button to the farthest corner.
      const box = e.currentTarget.getBoundingClientRect(), x = box.x + box.width / 2, y = box.y + box.height / 2;
      const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      doc.startViewTransition(apply).ready.then(() => document.documentElement.animate(
        { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 650, easing: 'cubic-bezier(.65,0,.35,1)', pseudoElement: '::view-transition-new(root)' }
      )).catch(() => {});
    }
    try { localStorage.setItem('theme', next); } catch { /* storage can be blocked */ }
  };
  return (
    <button type="button" onClick={toggle} aria-label={light ? 'Switch to dark mode' : 'Switch to light mode'}
      className="theme-toggle shrink-0 grid place-items-center w-10 h-10 rounded-full border border-white/20 text-[#F5F5F3] transition-transform hover:bg-white/10 active:scale-90">
      {light ? <Moon size={16} /> : <Sun size={16} />}
    </button>
  );
}
