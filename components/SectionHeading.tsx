import Reveal from '@/components/motion/Reveal';

export default function SectionHeading({
  eyebrow,
  title,
  intro,
  align = 'left',
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  align?: 'left' | 'center';
}) {
  return (
    <Reveal className={align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-4 font-display text-section font-bold leading-[1.05] tracking-tight text-balance">
        {title}
      </h2>
      {intro && <p className="mt-5 text-body leading-relaxed text-muted">{intro}</p>}
    </Reveal>
  );
}
