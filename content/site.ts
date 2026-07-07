/**
 * Global site configuration.
 * Edit this file (or set the NEXT_PUBLIC_* env vars) — components read from here.
 */

export const site = {
  name: 'Forge Studio',
  tagline: 'We forge digital experiences that turn attention into clients.',
  description:
    'Forge Studio is a Jaipur-based digital atelier designing and hand-building premium websites, 3D interactive experiences, and Instagram content systems for the city’s most ambitious businesses.',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  instagram: '@forgestudio.agency',
  instagramUrl: 'https://instagram.com/forgestudio.agency',
  // WhatsApp number in international format without "+", e.g. "9198XXXXXXXX".
  // Left as a placeholder on purpose — fill via env or replace the string.
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '{{WHATSAPP_NUMBER}}',
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || '{{CONTACT_EMAIL}}',
  city: 'Jaipur',
} as const;

export const isWhatsappConfigured = !site.whatsappNumber.includes('{{');
export const isEmailConfigured = !site.contactEmail.includes('{{');

export const whatsappHref = isWhatsappConfigured
  ? `https://wa.me/${site.whatsappNumber}`
  : 'https://wa.me/'; // honest dead-end until the number is configured

export const emailHref = isEmailConfigured ? `mailto:${site.contactEmail}` : '#contact';

/**
 * Client logos for the home-page trust strip.
 * Intentionally empty — we don't fake logos. Add entries as
 * { name: 'Client Name', src: '/logos/client.svg' } when real clients agree.
 */
export const clientLogos: { name: string; src: string }[] = [];
