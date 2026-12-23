import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

export default function ThemeToggle() {
  const [light, setLight] = useState(false);
  useEffect(() => setLight(document.documentElement.dataset.theme === 'light'), []);
  const toggle = () => {
    const next = light ? 'dark' : 'light';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch { /* storage can be blocked */ }
    setLight(!light);
  };
  return (
    <button type="button" onClick={toggle} aria-label={light ? 'Switch to dark mode' : 'Switch to light mode'}
      className="theme-toggle fixed left-4 bottom-4 z-[60] grid place-items-center w-12 h-12 rounded-full border border-white/20 bg-[#141414]/90 text-white shadow-lg backdrop-blur-md transition-transform hover:scale-105 active:scale-95">
      {light ? <Moon size={18} /> : <Sun size={18} />}
    </button>
  );
}
