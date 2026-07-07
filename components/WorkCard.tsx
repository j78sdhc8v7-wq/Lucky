import TiltCard from '@/components/motion/TiltCard';
import type { WorkItem } from '@/content/work';

const ACCENTS = {
  gold: 'from-[rgba(201,168,76,0.35)] via-[rgba(201,168,76,0.1)]',
  ember: 'from-[rgba(196,110,60,0.3)] via-[rgba(196,110,60,0.08)]',
  ice: 'from-[rgba(140,170,200,0.28)] via-[rgba(140,170,200,0.08)]',
} as const;

export default function WorkCard({ item }: { item: WorkItem }) {
  return (
    <TiltCard className="h-full">
      <article className="glass group flex h-full flex-col overflow-hidden transition-shadow duration-500 hover:shadow-gold-glow">
        {/* Thumbnail — generative gradient until a real screenshot exists */}
        <div className="relative aspect-[16/10] overflow-hidden">
          {item.thumbnail ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={item.thumbnail}
              alt={`${item.title} — project thumbnail`}
              className="h-full w-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]"
            />
          ) : (
            <div
              className={`h-full w-full bg-gradient-to-br to-transparent ${ACCENTS[item.accent ?? 'gold']} bg-surface transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]`}
              role="img"
              aria-label={`${item.title} — abstract project artwork`}
            >
              <span className="absolute bottom-4 left-5 font-display text-5xl font-extrabold text-text/5">
                {item.title.charAt(0)}
              </span>
            </div>
          )}
          <span className="absolute right-4 top-4 rounded-full border border-glass bg-bg/60 px-3 py-1 text-[11px] uppercase tracking-[0.14em] text-muted backdrop-blur-md">
            {item.year}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-6 md:p-7">
          <p className="eyebrow !text-[11px]">{item.vertical}</p>
          <h3 className="mt-2 font-display text-xl font-bold tracking-tight">{item.title}</h3>
          {item.result && (
            <p className="mt-3 text-sm leading-relaxed text-muted">{item.result}</p>
          )}
          <ul className="mt-4 flex flex-wrap gap-2">
            {item.tags.map((t) => (
              <li
                key={t}
                className="rounded-full border border-glass px-2.5 py-1 text-[11px] text-muted"
              >
                {t}
              </li>
            ))}
          </ul>
          {(item.demoLink || item.liveLink) && (
            <div className="mt-auto flex gap-3 pt-6">
              {item.demoLink && (
                <a
                  href={item.demoLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost !px-5 !py-2 !text-xs"
                >
                  Demo
                </a>
              )}
              {item.liveLink && (
                <a
                  href={item.liveLink}
                  {...(item.liveLink.startsWith('/')
                    ? {}
                    : { target: '_blank', rel: 'noopener noreferrer' })}
                  className="btn-gold !px-5 !py-2 !text-xs"
                >
                  Live site
                </a>
              )}
            </div>
          )}
        </div>
      </article>
    </TiltCard>
  );
}
