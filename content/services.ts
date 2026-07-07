/**
 * Services — edit freely. Rendered on / (overview) and /services (full).
 */

export type Service = {
  slug: string;
  title: string;
  summary: string;
  price: string;
  featured?: boolean;
  included: string[];
  forWho: string;
};

export const services: Service[] = [
  {
    slug: 'bespoke-websites',
    title: 'Bespoke Websites',
    summary:
      'Custom-designed, hand-built sites engineered for conversion. No templates — every pixel serves your brand and your bottom line.',
    price: 'from ₹25,000',
    featured: true,
    included: [
      'Custom design — no themes, no templates',
      'Hand-coded, performance-tuned build',
      'Mobile-perfect responsive layouts',
      'Conversion-focused copy structure & CTAs',
      'Contact / WhatsApp / booking integration',
      'SEO foundation & analytics',
    ],
    forWho:
      'Clinics, interior designers, CA firms, schools, gyms, cafés — any business whose website should win the client before the first call.',
  },
  {
    slug: '3d-interactive',
    title: '3D & Interactive Experiences',
    summary:
      'Cinematic, scroll-driven 3D websites that make visitors stop and stare — and position you above every competitor.',
    price: 'from ₹2,50,000',
    featured: true,
    included: [
      'Signature 3D scenes built in WebGL',
      'Cinematic scroll-driven storytelling',
      'Product / space visualisation',
      '60fps performance budget, graceful mobile fallbacks',
      'Art direction & motion design',
    ],
    forWho:
      'Jewellers, real-estate developers, cosmetic surgeons, luxury boutiques — brands where the experience is the pitch.',
  },
  {
    slug: 'instagram-content-systems',
    title: 'Instagram Content Systems',
    summary:
      'A complete visual content engine — templates, strategy, and a consistent premium aesthetic that turns your feed into a client machine.',
    price: 'from ₹15,000/mo',
    included: [
      'Brand-matched template system',
      'Monthly content calendar & strategy',
      'Reels covers, carousels, story frames',
      'Consistent grid aesthetic',
      'Caption & hook frameworks',
    ],
    forWho:
      'Spas, restaurants, boutiques, gyms — businesses that live on Instagram and need to look premium every single day.',
  },
  {
    slug: 'brand-identity',
    title: 'Brand & Identity',
    summary:
      'Logo, visual language, and a cohesive system that makes your business look like the market leader.',
    price: 'on request',
    included: [
      'Logo & wordmark design',
      'Colour, type & visual language',
      'Usage guidelines',
      'Stationery & social kit',
    ],
    forWho:
      'New ventures and rebrands that want to enter the market looking established from day one.',
  },
  {
    slug: 'care-growth',
    title: 'Care & Growth',
    summary:
      'Ongoing updates, hosting, monitoring, and iterative improvement. Fast, secure, always ahead.',
    price: 'retainer',
    included: [
      'Managed hosting & SSL',
      'Uptime & performance monitoring',
      'Content updates & new sections',
      'Monthly improvement sprints',
      'Priority support',
    ],
    forWho:
      'Every Forge client who wants their site to keep getting better after launch — we stay in your corner.',
  },
];
