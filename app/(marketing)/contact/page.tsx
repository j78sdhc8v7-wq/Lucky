import type { Metadata } from 'next';
import Reveal from '@/components/motion/Reveal';
import SectionHeading from '@/components/SectionHeading';
import ContactForm from '@/components/ContactForm';
import { site, whatsappHref, isWhatsappConfigured, isEmailConfigured } from '@/content/site';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Start a project with Forge Studio — tell us about your business and we’ll show you what it could become. WhatsApp, email, or the form below.',
};

export default function ContactPage() {
  return (
    <>
      <section className="container-x pb-16 pt-36 md:pt-44">
        <SectionHeading
          eyebrow="Start a project"
          title="Tell us where you want to be. We’ll forge the way there."
          intro="One honest conversation is all it takes to know if we’re the right fit. No pressure, no jargon, no 40-slide deck."
        />
      </section>

      <section className="container-x grid gap-10 pb-24 md:pb-32 lg:grid-cols-[1.5fr_1fr]">
        <Reveal>
          <ContactForm />
        </Reveal>

        <Reveal delay={0.15} className="space-y-6">
          <div className="glass p-8">
            <p className="eyebrow !text-[11px]">Direct lines</p>
            <ul className="mt-5 space-y-4 text-sm">
              <li>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4"
                >
                  <span className="text-muted group-hover:text-gold-soft">WhatsApp</span>
                  <span className="font-semibold text-text group-hover:text-gold-soft">
                    {isWhatsappConfigured ? 'Chat now →' : 'Coming soon'}
                  </span>
                </a>
              </li>
              <li className="flex items-center justify-between gap-4">
                <span className="text-muted">Email</span>
                {isEmailConfigured ? (
                  <a href={`mailto:${site.contactEmail}`} className="font-semibold hover:text-gold-soft">
                    {site.contactEmail}
                  </a>
                ) : (
                  <span className="text-muted/60">Coming soon</span>
                )}
              </li>
              <li className="flex items-center justify-between gap-4">
                <span className="text-muted">Instagram</span>
                <a
                  href={site.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold hover:text-gold-soft"
                >
                  {site.instagram}
                </a>
              </li>
              <li className="flex items-center justify-between gap-4">
                <span className="text-muted">Studio</span>
                <span className="font-semibold">{site.city}, Rajasthan</span>
              </li>
            </ul>
          </div>

          <div className="glass p-8">
            <p className="eyebrow !text-[11px]">Prefer a call?</p>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              A booking calendar is coming here soon. Until then, the fastest route is
              WhatsApp or the form — we reply within one working day.
            </p>
            <div
              className="mt-6 flex h-28 items-center justify-center rounded-xl border border-dashed border-hairline text-xs uppercase tracking-[0.14em] text-muted/50"
              aria-hidden
            >
              Calendar embed placeholder
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
