import Link from 'next/link';
import Hero3D from '@/components/three/Hero3D';
import Reveal from '@/components/motion/Reveal';
import Magnetic from '@/components/motion/Magnetic';
import SectionHeading from '@/components/SectionHeading';
import WorkCard from '@/components/WorkCard';
import CTABand from '@/components/CTABand';
import { services } from '@/content/services';
import { tiers } from '@/content/pricing';
import { work } from '@/content/work';
import { steps } from '@/content/process';
import { clientLogos } from '@/content/site';

const pillars = [
  {
    title: 'Craft',
    body: 'No templates, no page builders. Every project is designed from a blank canvas and hand-coded to feel inevitable.',
  },
  {
    title: 'Speed',
    body: 'Hand-optimized builds that load fast on any connection — because a beautiful site that loads slowly loses the client.',
  },
  {
    title: '3D Edge',
    body: 'Cinematic WebGL experiences your competitors simply cannot match. When they screenshot you, we’ve done our job.',
  },
  {
    title: 'Partnership',
    body: 'We stay after launch — hosting, updates, improvements. Your site keeps getting better, and you always know who to call.',
  },
];

export default function HomePage() {
  return (
    <>
      {/* ── 1 · Hero ─────────────────────────────────────────────────── */}
      <section className="relative flex min-h-svh items-center overflow-hidden">
        <div className="absolute inset-0 -z-0 md:left-auto md:w-[62%]" aria-hidden>
          <Hero3D />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-bg via-bg/40 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-bg to-transparent" />
        </div>

        <div className="container-x relative z-10 pb-24 pt-36 md:pb-32 md:pt-40">
          <Reveal>
            <p className="eyebrow">Digital Atelier · Jaipur</p>
            <h1 className="mt-6 max-w-5xl font-display text-[clamp(2.25rem,5.2vw,5rem)] font-extrabold leading-[1.02] tracking-[-0.02em] text-balance">
              We forge digital experiences that turn{' '}
              <span className="gold-gradient-text">attention</span> into clients.
            </h1>
            <p className="mt-7 max-w-xl text-body leading-relaxed text-muted">
              Premium, hand-built websites and content systems for Jaipur’s most ambitious
              businesses.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Magnetic>
                <Link href="/contact" className="btn-gold">
                  Start a project
                </Link>
              </Magnetic>
              <Magnetic>
                <Link href="/work" className="btn-ghost">
                  View our work
                </Link>
              </Magnetic>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── 2 · Trust strip ──────────────────────────────────────────── */}
      <section className="border-y border-hairline">
        <div className="container-x py-8">
          {clientLogos.length > 0 ? (
            <ul className="flex flex-wrap items-center justify-center gap-10 opacity-70">
              {clientLogos.map((logo) => (
                <li key={logo.name}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={logo.src} alt={logo.name} className="h-8 w-auto" />
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-center text-sm tracking-wide text-muted">
              Bespoke work for clinics, designers, jewellers, and studios across Jaipur.
            </p>
          )}
        </div>
      </section>

      {/* ── 3 · Services overview ────────────────────────────────────── */}
      <section className="container-x py-24 md:py-32">
        <SectionHeading
          eyebrow="What we forge"
          title="Five disciplines. One obsession: making you the obvious choice."
        />
        <Reveal stagger className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <Link
              key={s.slug}
              href={`/services#${s.slug}`}
              className={`${s.featured ? 'glass-gold' : 'glass'} group flex flex-col p-7 transition-all duration-500 ease-out-expo hover:-translate-y-1.5 hover:shadow-gold-glow md:p-8`}
            >
              <h3 className="font-display text-xl font-bold tracking-tight group-hover:text-gold-soft">
                {s.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{s.summary}</p>
              <p className="mt-6 text-sm font-semibold text-gold">{s.price}</p>
            </Link>
          ))}
        </Reveal>
      </section>

      {/* ── 4 · Selected work ────────────────────────────────────────── */}
      <section className="container-x pb-24 md:pb-32">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="Selected work" title="Built by hand. Judged by results." />
          <Reveal>
            <Link href="/work" className="btn-ghost">
              All work →
            </Link>
          </Reveal>
        </div>
        <Reveal stagger className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {work.slice(0, 3).map((item) => (
            <WorkCard key={item.slug} item={item} />
          ))}
          {work.length < 3 && (
            <div className="glass flex flex-col items-start justify-center p-8 text-left">
              <p className="eyebrow !text-[11px]">Launching soon</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                New projects are in the forge right now — this is where our client work will
                live. Want yours here?
              </p>
              <Link href="/contact" className="mt-6 text-sm font-semibold text-gold hover:text-gold-soft">
                Claim a spot →
              </Link>
            </div>
          )}
        </Reveal>
      </section>

      {/* ── 5 · Why Forge ────────────────────────────────────────────── */}
      <section className="border-y border-hairline bg-surface/30">
        <div className="container-x py-24 md:py-32">
          <SectionHeading
            eyebrow="Why Forge"
            title="Most agency sites are templates wearing a suit. Ours are tailored."
          />
          <Reveal stagger className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((p, i) => (
              <div key={p.title}>
                <p className="font-display text-4xl font-extrabold text-gold/25">
                  {String(i + 1).padStart(2, '0')}
                </p>
                <h3 className="mt-4 font-display text-lg font-bold tracking-tight">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{p.body}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ── 6 · Process preview ──────────────────────────────────────── */}
      <section className="container-x py-24 md:py-32">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="The process"
            title="Five steps from first call to launch day."
          />
          <Reveal>
            <Link href="/process" className="btn-ghost">
              How we work →
            </Link>
          </Reveal>
        </div>
        <Reveal stagger className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-hairline bg-[rgba(201,168,76,0.15)] md:grid-cols-5">
          {steps.map((s) => (
            <div key={s.n} className="bg-bg p-6 md:p-7">
              <p className="text-xs font-semibold tracking-eyebrow text-gold">{s.n}</p>
              <h3 className="mt-3 font-display text-base font-bold">{s.title}</h3>
            </div>
          ))}
        </Reveal>
      </section>

      {/* ── 7 · Pricing preview ──────────────────────────────────────── */}
      <section className="container-x pb-24 md:pb-32">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Investment"
            title="Honest starting points. No fake discounts."
          />
          <Reveal>
            <Link href="/pricing" className="btn-ghost">
              Full pricing →
            </Link>
          </Reveal>
        </div>
        <Reveal stagger className="mt-14 grid gap-6 md:grid-cols-3">
          {tiers.slice(0, 3).map((t) => (
            <Link
              key={t.name}
              href="/pricing"
              className={`${t.popular ? 'glass-gold' : 'glass'} relative flex flex-col p-8 transition-all duration-500 ease-out-expo hover:-translate-y-1.5 hover:shadow-gold-glow`}
            >
              {t.popular && (
                <span className="absolute -top-3 left-8 rounded-full bg-gold px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-bg">
                  Most popular
                </span>
              )}
              <h3 className="font-display text-lg font-bold">{t.name}</h3>
              <p className="mt-2 font-display text-2xl font-extrabold text-gold">{t.price}</p>
              <p className="mt-4 text-sm leading-relaxed text-muted">{t.blurb}</p>
            </Link>
          ))}
        </Reveal>
      </section>

      {/* ── 8 · Big CTA ──────────────────────────────────────────────── */}
      <CTABand />
    </>
  );
}
