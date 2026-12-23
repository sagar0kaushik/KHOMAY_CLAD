import { useLayoutEffect } from 'react';
let locks = 0;
export function useBodyScrollLock(locked: boolean) {
  useLayoutEffect(() => {
    if (!locked) return;
    locks += 1;
    document.body.classList.add('menu-open');
    return () => { locks = Math.max(0, locks - 1); if (!locks) document.body.classList.remove('menu-open'); };
  }, [locked]);
}
