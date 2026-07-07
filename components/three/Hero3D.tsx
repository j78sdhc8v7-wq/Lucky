'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';

/** Static poster fallback: a soft gradient orb, no WebGL. */
function PosterOrb() {
  return (
    <div className="relative h-full w-full" aria-hidden>
      <div className="poster-orb absolute left-1/2 top-1/2 h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full" />
    </div>
  );
}

/**
 * The <Canvas> must never be server-rendered — three breaks `next build`
 * otherwise. Loaded lazily, only on capable desktop devices.
 */
const HeroScene = dynamic(() => import('./HeroScene'), {
  ssr: false,
  loading: () => <PosterOrb />,
});

export default function Hero3D() {
  const [mode, setMode] = useState<'pending' | 'live' | 'poster'>('pending');

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const small = window.matchMedia('(max-width: 767px)').matches;
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    // Mobile & reduced-motion users get the static poster — by design.
    setMode(reduced || (small && coarse) ? 'poster' : 'live');
  }, []);

  if (mode === 'live') return <HeroScene />;
  return <PosterOrb />;
}
