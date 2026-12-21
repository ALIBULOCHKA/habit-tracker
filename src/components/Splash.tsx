import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useReducedMotion } from 'framer-motion';

export function Splash() {
  const { pathname } = useLocation();
  const reduced = useReducedMotion();
  const [open, setOpen] = useState(pathname === '/' && !reduced);

  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    if (pathname !== '/' || reduced) { close(); return; }
    const timer = window.setTimeout(close, 1350);
    window.addEventListener('keydown', close);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', close);
    };
  }, [open, pathname, reduced]);

  if (!open) return null;
  return (
    <div id="splash" aria-hidden="true" onClick={() => setOpen(false)}>
      <div>Трекер привычек<small /></div>
    </div>
  );
}
