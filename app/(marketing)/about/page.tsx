import type { Metadata } from 'next';
import Reveal from '@/components/motion/Reveal';
import SectionHeading from '@/components/SectionHeading';
import CTABand from '@/components/CTABand';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Forge Studio is a Jaipur-based digital atelier building premium websites and content systems for businesses that refuse to look ordinary.',
};

const values = [
  {
    title: 'Craft',
    body: 'Every pixel placed on purpose. We design from a blank canvas and build by hand — templates are where good brands go to look like everyone else.',
  },
  {
    title: 'Speed',
    body: 'Fast to load, fast to ship. Performance is a design decision, not an afterthought — a slow site quietly loses clients every day.',
  },
  {
    title: 'Results',
    body: 'Beautiful is the entry fee. The real brief is always the same: turn attention into enquiries, and enquiries into clients.',
  },
  {
    title: 'Partnership',
    body: 'We stay after launch. Hosting, updates, improvements — your site is a living asset, and we keep it sharp.',
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div
          className="bg-gold-radial pointer-events-none absolute left-1/2 top-0 h-[60vh] w-[80vw] -translate-x-1/2 opacity-60"
          aria-hidden
        />
        <div className="container-x relative pb-20 pt-36 md:pt-44">
          <SectionHeading eyebrow="About" title="A digital atelier, not a web agency." />
          <Reveal delay={0.1} className="mt-10 max-w-3xl">
            <p className="text-xl leading-relaxed text-text/90 md:text-2xl md:leading-relaxed">
              Forge Studio is a Jaipur-based digital atelier building premium websites and
              content systems for businesses that refuse to look ordinary. We exist for the
              clinic that wants to look like the best in the city, the designer whose site
              should feel as considered as their work, the jeweller whose craft deserves a
              digital home to match.
            </p>
            <p className="mt-6 text-xl leading-relaxed text-muted md:text-2xl md:leading-relaxed">
              We don’t do templates — every project is designed and hand-built to convert
              attention into clients.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-hairline bg-surface/30">
        <div className="container-x py-24 md:py-32">
          <SectionHeading eyebrow="What we hold ourselves to" title="Four values, zero compromises." />
          <Reveal stagger className="mt-14 grid gap-6 sm:grid-cols-2">
            {values.map((v) => (
              <div key={v.title} className="glass p-8">
                <h3 className="font-display text-xl font-bold tracking-tight text-gold-soft">
                  {v.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-muted">{v.body}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="container-x py-24 md:py-32">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">A note from the forge</p>
          <blockquote className="mt-8 font-display text-2xl font-bold leading-snug tracking-tight md:text-3xl">
            “Jaipur’s best businesses are world-class at what they do. Their websites should
            stop apologising for them. That’s the gap we exist to close — one hand-built
            project at a time.”
          </blockquote>
          <p className="mt-8 text-sm tracking-[0.14em] text-gold">— Forge Studio</p>
        </Reveal>
      </section>

      <CTABand />
    </>
  );
}
