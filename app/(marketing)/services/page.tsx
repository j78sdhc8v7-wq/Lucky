import type { Metadata } from 'next';
import Reveal from '@/components/motion/Reveal';
import SectionHeading from '@/components/SectionHeading';
import CTABand from '@/components/CTABand';
import { services } from '@/content/services';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Bespoke websites, 3D interactive experiences, Instagram content systems, brand identity, and ongoing care — hand-built in Jaipur by Forge Studio.',
};

export default function ServicesPage() {
  return (
    <>
      <section className="container-x pb-16 pt-36 md:pt-44">
        <SectionHeading
          eyebrow="Services"
          title="Everything your business needs to look — and convert — like the market leader."
          intro="Each engagement is scoped to your goals and built by hand. Prices are honest starting points; the final number depends on scope, and we’ll tell you exactly why."
        />
      </section>

      <section className="container-x space-y-8 pb-24 md:pb-32">
        {services.map((s, i) => (
          <Reveal key={s.slug}>
            <article
              id={s.slug}
              className={`${s.featured ? 'glass-gold' : 'glass'} grid gap-10 p-8 scroll-mt-28 md:grid-cols-[1.2fr_1fr] md:p-12`}
            >
              <div>
                <p className="font-display text-5xl font-extrabold text-gold/20">
                  {String(i + 1).padStart(2, '0')}
                </p>
                <h2 className="mt-4 font-display text-2xl font-bold tracking-tight md:text-3xl">
                  {s.title}
                </h2>
                <p className="mt-4 max-w-xl text-body leading-relaxed text-muted">{s.summary}</p>
                <p className="mt-6 inline-block rounded-full border border-hairline px-4 py-1.5 text-sm font-semibold text-gold">
                  {s.price}
                </p>
                <div className="mt-8">
                  <p className="eyebrow !text-[11px]">Who it’s for</p>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">{s.forWho}</p>
                </div>
              </div>
              <div className="md:border-l md:border-hairline md:pl-10">
                <p className="eyebrow !text-[11px]">What’s included</p>
                <ul className="mt-5 space-y-3.5">
                  {s.included.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-relaxed text-text/90">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>
        ))}
      </section>

      <CTABand
        title="Not sure which service fits?"
        sub="Tell us what you’re trying to achieve — we’ll recommend the smallest project that gets you there."
      />
    </>
  );
}
