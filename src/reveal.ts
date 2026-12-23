// Fade-up on first view. IntersectionObserver also works inside the desktop smooth-scroll wrapper.
export function startReveal() {
  if (!('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    (entry.target as HTMLElement).dataset.reveal = 'in';
    io.unobserve(entry.target);
  }), { rootMargin: '0px 0px -5% 0px' });
  const scan = () => document.querySelectorAll<HTMLElement>('.reveal:not([data-reveal]), .stagger > *:not([data-reveal])').forEach(el => {
    el.dataset.reveal = 'pre';
    io.observe(el);
  });
  // Wait for hydration, then also pick up content added by page changes.
  window.setTimeout(() => {
    scan();
    new MutationObserver(scan).observe(document.body, { childList: true, subtree: true });
  }, 100);
}
