/**
 * Pricing tiers — starting points. Edit freely; rendered on / (preview) and /pricing.
 * No fake strike-through prices. Ever.
 */

export type Tier = {
  name: string;
  price: string;
  blurb: string;
  features: string[];
  popular?: boolean;
  cta: string;
};

export const tiers: Tier[] = [
  {
    name: 'Essential',
    price: 'from ₹25,000',
    blurb: 'A single high-impact page that makes your business look serious — live in days.',
    features: [
      'One high-impact custom page',
      'Mobile-perfect, fast-loading',
      'Contact & WhatsApp integration',
      'Launch in days, not months',
    ],
    cta: 'Start with Essential',
  },
  {
    name: 'Signature',
    price: 'from ₹75,000',
    blurb: 'A full custom site with subtle motion and an SEO foundation, built to convert.',
    features: [
      'Full multi-page custom website',
      'Subtle motion & micro-interactions',
      'SEO foundation & metadata',
      'Editable content structure',
      'Analytics & conversion tracking',
    ],
    popular: true,
    cta: 'Choose Signature',
  },
  {
    name: 'Flagship',
    price: 'from ₹2,50,000',
    blurb: 'A cinematic 3D experience with a complete brand system. The site competitors screenshot.',
    features: [
      'Full 3D interactive experience',
      'Cinematic scroll storytelling',
      'Complete brand system',
      'Performance-tuned WebGL',
      'Priority support',
    ],
    cta: 'Go Flagship',
  },
  {
    name: 'Bespoke',
    price: 'from ₹5,00,000+',
    blurb: 'Custom scope for ambitious builds — advanced 3D, integrations, and an ongoing partnership (up to ₹10,00,000).',
    features: [
      'Custom scope & roadmap',
      'Advanced 3D & interactions',
      'Platform & CRM integrations',
      'Dedicated ongoing partnership',
    ],
    cta: 'Talk to us',
  },
];

export const addOn = {
  name: 'Instagram Content System',
  price: 'from ₹15,000/mo',
  blurb:
    'Add a complete visual content engine to any tier — templates, strategy, and a premium aesthetic that keeps working between projects.',
};

export type Faq = { q: string; a: string };

export const faqs: Faq[] = [
  {
    q: 'How does payment work?',
    a: 'Typically 50% to begin and 50% at launch. Larger projects can be split into milestones. Retainers (Care & Growth, Instagram systems) are billed monthly in advance.',
  },
  {
    q: 'How long does a project take?',
    a: 'An Essential page ships in days. Signature sites usually take 2–4 weeks. Flagship 3D experiences run 4–8 weeks depending on scope. You watch progress live in your client portal.',
  },
  {
    q: 'How many revisions do I get?',
    a: 'Every project includes structured revision rounds at the design and review stages — we refine until it feels right, within the agreed scope. You review privately on a demo link before anything goes live.',
  },
  {
    q: 'Do you handle hosting and domains?',
    a: 'Yes. We deploy, connect your domain, and manage hosting under Care & Growth — SSL, monitoring, backups, and updates included. You always retain ownership of your domain and content.',
  },
  {
    q: 'What do you need from me to start?',
    a: 'A conversation. We start with a discovery call to learn your business and goals — then we handle photography direction, copy structure, and everything technical.',
  },
];
