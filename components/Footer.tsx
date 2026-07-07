import Link from 'next/link';
import { services } from '@/content/services';
import { site, whatsappHref, isWhatsappConfigured, isEmailConfigured } from '@/content/site';

export default function Footer() {
  return (
    <footer className="border-t border-hairline bg-surface/40">
      <div className="container-x grid gap-12 py-16 md:grid-cols-4 md:py-20">
        <div className="md:col-span-2">
          <p className="font-display text-lg font-extrabold tracking-[0.18em] text-gold">
            FORGE STUDIO
          </p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
            A digital atelier in {site.city}. Premium websites, 3D experiences, and content
            systems for businesses that refuse to look ordinary.
          </p>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold mt-8 !px-6 !py-2.5"
          >
            {isWhatsappConfigured ? 'Chat on WhatsApp' : 'WhatsApp (coming soon)'}
          </a>
        </div>

        <nav aria-label="Services">
          <p className="eyebrow">Services</p>
          <ul className="mt-5 space-y-3">
            {services.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services#${s.slug}`}
                  className="text-sm text-muted transition-colors hover:text-gold-soft"
                >
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="eyebrow">Contact</p>
          <ul className="mt-5 space-y-3 text-sm text-muted">
            <li>
              <a
                href={site.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-gold-soft"
              >
                Instagram — {site.instagram}
              </a>
            </li>
            <li>
              {isEmailConfigured ? (
                <a href={`mailto:${site.contactEmail}`} className="transition-colors hover:text-gold-soft">
                  {site.contactEmail}
                </a>
              ) : (
                <span className="text-muted/60">Email coming soon</span>
              )}
            </li>
            <li>
              <Link href="/contact" className="transition-colors hover:text-gold-soft">
                Start a project →
              </Link>
            </li>
            <li>
              <Link href="/login" className="transition-colors hover:text-gold-soft">
                Client login
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-hairline">
        <div className="container-x flex flex-col gap-2 py-6 text-xs text-muted/70 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Forge Studio, {site.city}. All rights reserved.</p>
          <p>Designed &amp; hand-built by Forge Studio — no templates were harmed.</p>
        </div>
      </div>
    </footer>
  );
}
