import type { Metadata } from 'next';
import Link from 'next/link';
import Reveal from '@/components/motion/Reveal';
import SectionHeading from '@/components/SectionHeading';
import FaqAccordion from '@/components/Faq';
import CTABand from '@/components/CTABand';
import { tiers, addOn, faqs } from '@/content/pricing';

export const metadata: Metadata = {
  title: 'Pricing',
  description:
    'Honest starting points from ₹25,000 to ₹10,00,000 — Essential, Signature, Flagship, and Bespoke. No fake discounts, no strike-through theatre.',
};

export default function PricingPage() {
  return (
    <>
      <section className="container-x pb-16 pt-36 md:pt-44">
        <SectionHeading
          eyebrow="Investment"
          title="Honest numbers. The kind you can plan around."
          intro="Every price below is a real starting point, not a marketing anchor. Scope moves the number and we’ll always show you why — no fake ‘was ₹X’ theatre."
          align="center"
        />
      </section>

      <section className="container-x pb-20">
        <Reveal stagger className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {tiers.map((t) => (
            <article
              key={t.name}
              className={`${t.popular ? 'glass-gold' : 'glass'} relative flex flex-col p-8 transition-all duration-500 ease-out-expo hover:-translate-y-1.5 hover:shadow-gold-glow`}
            >
              {t.popular && (
                <span className="absolute -top-3 left-8 rounded-full bg-gold px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-bg">
                  Most popular
                </span>
              )}
              <h2 className="font-display text-lg font-bold">{t.name}</h2>
              <p className="mt-2 font-display text-[1.7rem] font-extrabold leading-tight text-gold">
                {t.price}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted">{t.blurb}</p>
              <ul className="mt-6 flex-1 space-y-3">
                {t.features.map((f) => (
                  <li key={f} className="flex gap-3 text-sm text-text/90">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden />
                    {f}
                  </li>
                ))}
              </ul>
              <Link href="/contact" className={`${t.popular ? 'btn-gold' : 'btn-ghost'} mt-8 w-full`}>
                {t.cta}
              </Link>
            </article>
          ))}
        </Reveal>

        <Reveal className="mt-8">
          <div className="glass flex flex-col items-start gap-6 p-8 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="eyebrow !text-[11px]">Add-on · any tier</p>
              <h2 className="mt-2 font-display text-xl font-bold">{addOn.name}</h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">{addOn.blurb}</p>
            </div>
            <div className="shrink-0 text-left md:text-right">
              <p className="font-display text-xl font-extrabold text-gold">{addOn.price}</p>
              <Link href="/contact" className="mt-3 inline-block text-sm font-semibold text-gold-soft hover:text-gold">
                Add to my project →
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="container-x pb-24 md:pb-32">
        <SectionHeading eyebrow="Questions" title="The things everyone asks." align="center" />
        <Reveal className="mt-12">
          <FaqAccordion items={faqs} />
        </Reveal>
      </section>

      <CTABand
        title="Not sure which tier you need?"
        sub="Tell us your goals and budget — we’ll recommend the smallest project that gets you there, honestly."
      />
    </>
  );
}
