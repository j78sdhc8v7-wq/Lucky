/**
 * The Forge process — rendered on /process and the home preview.
 */

export type Step = {
  n: string;
  title: string;
  body: string;
};

export const steps: Step[] = [
  {
    n: '01',
    title: 'Discovery',
    body: 'We learn your business, goals, and audience — what makes you the best at what you do, and who needs to believe it.',
  },
  {
    n: '02',
    title: 'Strategy & Design',
    body: 'Direction, wireframes, and a visual prototype you approve. Nothing gets built until the design earns your yes.',
  },
  {
    n: '03',
    title: 'Build',
    body: 'Hand-coded, performance-tuned, 3D where it elevates. No page builders, no plugins, no bloat.',
  },
  {
    n: '04',
    title: 'Review',
    body: 'You review privately via a demo link in your client portal; we refine to perfect. Approve or request changes with one click.',
  },
  {
    n: '05',
    title: 'Launch & Grow',
    body: 'We deploy, host, and keep improving. Launch is the start of the partnership, not the end of the project.',
  },
];
