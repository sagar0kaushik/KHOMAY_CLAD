// Material-style touch ripple for buttons and pill links.
export function startRipple() {
  document.addEventListener('pointerdown', e => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = (e.target as Element).closest<HTMLElement>('button, a[class*="rounded-full"]');
    if (!el || el.closest('.file-card')) return;
    const box = el.getBoundingClientRect(), size = Math.max(box.width, box.height) * 2;
    const wrap = document.createElement('span'), dot = document.createElement('span');
    wrap.setAttribute('aria-hidden', 'true');
    wrap.style.cssText = 'position:absolute;inset:0;overflow:hidden;border-radius:inherit;pointer-events:none';
    dot.style.cssText = `position:absolute;width:${size}px;height:${size}px;left:${e.clientX - box.left - size / 2}px;top:${e.clientY - box.top - size / 2}px;border-radius:50%;background:rgba(128,150,255,.35)`;
    if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
    wrap.appendChild(dot);
    el.appendChild(wrap);
    dot.animate([{ transform: 'scale(0)', opacity: 1 }, { transform: 'scale(1)', opacity: 0 }], { duration: 550, easing: 'ease-out' }).onfinish = () => wrap.remove();
  }, { passive: true });
}
