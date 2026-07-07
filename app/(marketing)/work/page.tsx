import type { Metadata } from 'next';
import Link from 'next/link';
import Reveal from '@/components/motion/Reveal';
import SectionHeading from '@/components/SectionHeading';
import WorkCard from '@/components/WorkCard';
import CTABand from '@/components/CTABand';
import { work } from '@/content/work';

export const metadata: Metadata = {
  title: 'Work',
  description:
    'Selected projects by Forge Studio — hand-built websites and 3D experiences for Jaipur businesses. No fabricated case studies, ever.',
};

export default function WorkPage() {
  return (
    <>
      <section className="container-x pb-16 pt-36 md:pt-44">
        <SectionHeading
          eyebrow="Selected work"
          title="Every project here is real. That’s the whole point."
          intro="We’d rather show one honest flagship than ten invented case studies. As client projects launch, they take their place here — demo links, live links, and real results."
        />
      </section>

      <section className="container-x pb-24 md:pb-32">
        <Reveal stagger className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {work.map((item) => (
            <WorkCard key={item.slug} item={item} />
          ))}
          {work.length < 3 && (
            <div className="glass flex flex-col items-start justify-center p-8">
              <p className="eyebrow !text-[11px]">New projects launching soon</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                This is where our client work will live. We’re in the forge right now — and
                there’s room on this wall for your project.
              </p>
              <Link
                href="/contact"
                className="mt-6 text-sm font-semibold text-gold transition-colors hover:text-gold-soft"
              >
                Start yours →
              </Link>
            </div>
          )}
        </Reveal>
      </section>

      <CTABand
        title="Want to be our next case study?"
        sub="Early clients get flagship-level attention. Let’s make something worth putting on this page."
      />
    </>
  );
}
