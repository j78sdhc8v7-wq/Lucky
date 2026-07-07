import Link from 'next/link';
import Reveal from '@/components/motion/Reveal';
import Magnetic from '@/components/motion/Magnetic';
import { whatsappHref, isWhatsappConfigured } from '@/content/site';

export default function CTABand({
  title = 'Ready to look like the best in the city?',
  sub = 'Tell us about your business. We’ll show you what it could become.',
}: {
  title?: string;
  sub?: string;
}) {
  return (
    <section className="container-x pb-24 pt-8 md:pb-32">
      <Reveal>
        <div className="glass-gold relative overflow-hidden px-8 py-16 text-center md:px-16 md:py-24">
          <div className="bg-gold-radial pointer-events-none absolute inset-0" aria-hidden />
          <h2 className="relative font-display text-section font-bold leading-[1.05] tracking-tight text-balance">
            {title}
          </h2>
          <p className="relative mx-auto mt-5 max-w-xl text-body text-muted">{sub}</p>
          <div className="relative mt-10 flex flex-wrap items-center justify-center gap-4">
            <Magnetic>
              <Link href="/contact" className="btn-gold">
                Start a project
              </Link>
            </Magnetic>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              {isWhatsappConfigured ? 'WhatsApp us' : 'WhatsApp (coming soon)'}
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
