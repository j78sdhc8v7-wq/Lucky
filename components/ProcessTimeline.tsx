'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { steps } from '@/content/process';

/**
 * Stepped scroll reveal: a gold spine grows down the timeline as you scroll,
 * each step lighting up as it arrives. Static under reduced motion.
 */
export default function ProcessTimeline() {
  const root = useRef<HTMLOListElement>(null);
  const line = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      if (line.current) {
        gsap.fromTo(
          line.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top 70%',
              end: 'bottom 55%',
              scrub: 0.6,
            },
          }
        );
      }

      gsap.utils.toArray<HTMLElement>('[data-step]').forEach((step) => {
        gsap.fromTo(
          step,
          { opacity: 0, y: 32 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: { trigger: step, start: 'top 78%', once: true },
          }
        );
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <ol ref={root} className="relative mx-auto max-w-3xl">
      {/* spine */}
      <div
        className="absolute bottom-8 left-[19px] top-8 w-px bg-[rgba(201,168,76,0.12)] md:left-1/2"
        aria-hidden
      />
      <div
        ref={line}
        className="absolute bottom-8 left-[19px] top-8 w-px origin-top bg-gold-line md:left-1/2"
        style={{ background: 'linear-gradient(180deg, #E4CE8A, #C9A84C)' }}
        aria-hidden
      />

      {steps.map((s, i) => (
        <li
          key={s.n}
          data-step
          className={`relative flex gap-8 py-10 md:w-1/2 md:py-14 ${
            i % 2 === 0
              ? 'md:mr-auto md:flex-row-reverse md:pr-16 md:text-right'
              : 'md:ml-auto md:pl-16'
          } pl-16 md:pl-0 ${i % 2 !== 0 ? 'md:pl-16' : ''}`}
        >
          <span
            className={`absolute left-0 top-10 flex h-10 w-10 items-center justify-center rounded-full border border-hairline bg-surface font-display text-xs font-bold text-gold md:top-14 ${
              i % 2 === 0 ? 'md:left-auto md:-right-5' : 'md:-left-5'
            }`}
            aria-hidden
          >
            {s.n}
          </span>
          <div>
            <h3 className="font-display text-2xl font-bold tracking-tight">{s.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">{s.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
