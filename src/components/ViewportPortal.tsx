import { createPortal } from 'react-dom';
import { useEffect, useState, type ReactNode } from 'react';
export default function ViewportPortal({ children }: { children: ReactNode }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted ? createPortal(children, document.body) : null;
}
