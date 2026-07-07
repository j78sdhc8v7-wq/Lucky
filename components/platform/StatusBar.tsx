import { PROJECT_STATUSES, STATUS_LABELS, type ProjectStatus } from '@/lib/types';

/** Progress bar across the six project stages. */
export default function StatusBar({ status }: { status: ProjectStatus }) {
  const current = PROJECT_STATUSES.indexOf(status);
  const pct = ((current + 1) / PROJECT_STATUSES.length) * 100;

  return (
    <div>
      <div
        className="h-1.5 w-full overflow-hidden rounded-full bg-white/5"
        role="progressbar"
        aria-valuemin={1}
        aria-valuemax={PROJECT_STATUSES.length}
        aria-valuenow={current + 1}
        aria-valuetext={STATUS_LABELS[status]}
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-gold to-gold-soft transition-all duration-700 ease-out-expo"
          style={{ width: `${pct}%` }}
        />
      </div>
      <ol className="mt-3 hidden justify-between md:flex">
        {PROJECT_STATUSES.map((s, i) => (
          <li
            key={s}
            className={`text-[11px] uppercase tracking-[0.1em] ${
              i < current ? 'text-muted' : i === current ? 'font-semibold text-gold' : 'text-muted/40'
            }`}
          >
            {STATUS_LABELS[s]}
          </li>
        ))}
      </ol>
      <p className="mt-3 text-xs uppercase tracking-[0.14em] text-gold md:hidden">
        {STATUS_LABELS[status]}
      </p>
    </div>
  );
}
