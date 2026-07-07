'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Custom cursor — a small gold ring that eases after the pointer and grows
 * over interactive elements. Renders nothing on touch devices or when the
 * user prefers reduced motion. The native cursor stays visible.
 */
export default function Cursor() {
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return;
    setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    let x = -100;
    let y = -100;
    let rx = -100;
    let ry = -100;
    let raf = 0;
    let grown = false;

    const onMove = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      const target = e.target as HTMLElement | null;
      grown = Boolean(
        target?.closest('a, button, [role="button"], input, textarea, select, [data-cursor-grow]')
      );
    };

    const tick = () => {
      rx += (x - rx) * 0.16;
      ry += (y - ry) * 0.16;
      if (ring.current) {
        const s = grown ? 2.2 : 1;
        ring.current.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%) scale(${s})`;
        ring.current.style.borderColor = grown ? 'rgba(201,168,76,0.9)' : 'rgba(201,168,76,0.5)';
      }
      if (dot.current) {
        dot.current.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
        dot.current.style.opacity = grown ? '0' : '1';
      }
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={ring}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[100] h-8 w-8 rounded-full border transition-[border-color] duration-300"
        style={{ borderColor: 'rgba(201,168,76,0.5)', transition: 'transform 60ms linear, border-color 300ms' }}
      />
      <div
        ref={dot}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[100] h-1 w-1 rounded-full bg-gold"
      />
    </>
  );
}
