/**
 * Work / portfolio items — rendered on /work and the home teaser.
 *
 * HONESTY RULE: no fabricated case studies. This array is seeded with our own
 * site (the flagship) and grows as real client projects launch. To add a
 * project, copy the shape below — `demoLink` / `liveLink` / `result` are
 * optional and only render when present.
 */

export type WorkItem = {
  slug: string;
  title: string;
  vertical: string;
  tags: string[];
  /** Short, honest outcome line. Omit until there is a real result to state. */
  result?: string;
  demoLink?: string;
  liveLink?: string;
  /** Accent used for the generative thumbnail until a real screenshot exists. */
  accent?: 'gold' | 'ember' | 'ice';
  thumbnail?: string;
  year: string;
};

export const work: WorkItem[] = [
  {
    slug: 'forge-studio',
    title: 'Forge Studio — this site',
    vertical: 'Digital Atelier',
    tags: ['Next.js', 'React Three Fiber', 'GSAP', 'Supabase'],
    result:
      'Our own flagship: a 3D hero, cinematic scroll, and a full client portal — built the way we build for clients.',
    liveLink: '/',
    accent: 'gold',
    year: '2026',
  },
  // Real client projects will be added here as they launch.
];
