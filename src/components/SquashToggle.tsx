import { useLayoutEffect, useRef, useState } from 'react';

// The white pill stretches and squashes as it travels to the chosen option.
export default function SquashToggle<T extends string>({ options, value, onChange, label }: { options: T[]; value: T; onChange: (v: T) => void; label: string }) {
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const inner = useRef<HTMLSpanElement>(null);
  const first = useRef(true);
  const [pill, setPill] = useState({ x: 0, w: 0 });
  useLayoutEffect(() => {
    const el = buttons.current[options.indexOf(value)];
    if (el) setPill({ x: el.offsetLeft, w: el.offsetWidth });
    if (first.current) { first.current = false; return; }
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) inner.current?.animate(
      { transform: ['scale(1,1)', 'scale(1.3,.7)', 'scale(.9,1.12)', 'scale(1.04,.96)', 'scale(1,1)'] },
      { duration: 550, easing: 'ease-out' });
  }, [value, options]);
  return (
    <div role="group" aria-label={label} className="relative flex gap-1 rounded-full border border-white/15 p-1">
      <span aria-hidden="true" className="absolute left-0 top-1 bottom-1 transition-[translate,width] duration-[450ms] ease-[cubic-bezier(.34,1.3,.5,1)] motion-reduce:transition-none" style={{ translate: `${pill.x}px 0`, width: pill.w }}>
        <span ref={inner} className="block w-full h-full rounded-full bg-white" />
      </span>
      {options.map((o, i) => (
        <button key={o} ref={el => { buttons.current[i] = el; }} type="button" aria-pressed={o === value} onClick={() => onChange(o)}
          className={`relative rounded-full px-4 py-2 text-sm ${o === value ? 'text-black' : 'text-neutral-400'}`}>{o}</button>
      ))}
    </div>
  );
}
