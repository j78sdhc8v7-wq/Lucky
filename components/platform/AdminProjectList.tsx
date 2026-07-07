'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { PROJECT_STATUSES, STATUS_LABELS, type ProjectWithClient } from '@/lib/types';

const formatPrice = (n: number | null) =>
  n == null ? '—' : `₹${n.toLocaleString('en-IN')}`;

export default function AdminProjectList({ projects }: { projects: ProjectWithClient[] }) {
  const [status, setStatus] = useState<string>('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      if (status !== 'all' && p.status !== status) return false;
      if (!q) return true;
      return [p.title, p.vertical, p.client?.full_name, p.client?.company]
        .filter(Boolean)
        .some((v) => String(v).toLowerCase().includes(q));
    });
  }, [projects, status, query]);

  return (
    <section>
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by status">
          <button
            className={`rounded-full px-4 py-1.5 text-xs transition-colors ${
              status === 'all' ? 'bg-gold text-bg font-semibold' : 'border border-glass text-muted hover:text-text'
            }`}
            onClick={() => setStatus('all')}
          >
            All
          </button>
          {PROJECT_STATUSES.map((s) => (
            <button
              key={s}
              className={`rounded-full px-4 py-1.5 text-xs transition-colors ${
                status === s ? 'bg-gold text-bg font-semibold' : 'border border-glass text-muted hover:text-text'
              }`}
              onClick={() => setStatus(s)}
            >
              {STATUS_LABELS[s]}
            </button>
          ))}
        </div>
        <input
          className="input ml-auto max-w-xs !py-2 text-xs"
          placeholder="Search title, client, vertical…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search projects"
        />
      </div>

      {filtered.length === 0 ? (
        <div className="glass p-10 text-center text-sm text-muted">
          {projects.length === 0
            ? 'No projects yet — create the first one.'
            : 'Nothing matches that filter.'}
        </div>
      ) : (
        <div className="glass overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead>
              <tr className="border-b border-hairline text-[11px] uppercase tracking-[0.12em] text-muted">
                <th className="px-6 py-4 font-medium">Project</th>
                <th className="px-6 py-4 font-medium">Client</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium">Payment</th>
                <th className="px-6 py-4 font-medium">Price</th>
                <th className="px-6 py-4 font-medium">Delivery</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p.id} className="border-b border-white/5 transition-colors hover:bg-white/[0.02]">
                  <td className="px-6 py-4">
                    <Link href={`/admin/projects/${p.id}`} className="font-semibold text-text hover:text-gold-soft">
                      {p.title}
                    </Link>
                    {p.vertical && <p className="mt-0.5 text-xs text-muted">{p.vertical}</p>}
                  </td>
                  <td className="px-6 py-4 text-muted">
                    {p.client ? (
                      <>
                        {p.client.full_name}
                        {p.client.company && (
                          <span className="block text-xs text-muted/60">{p.client.company}</span>
                        )}
                      </>
                    ) : (
                      <span className="text-muted/50">Unassigned</span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <span className="rounded-full border border-hairline px-3 py-1 text-[11px] uppercase tracking-[0.1em] text-gold">
                      {STATUS_LABELS[p.status]}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`text-xs uppercase tracking-[0.1em] ${
                        p.payment_status === 'paid'
                          ? 'text-emerald-400'
                          : p.payment_status === 'partial'
                            ? 'text-gold-soft'
                            : 'text-muted'
                      }`}
                    >
                      {p.payment_status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-muted">{formatPrice(p.price)}</td>
                  <td className="px-6 py-4 text-muted">
                    {p.delivery_date
                      ? new Date(p.delivery_date).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'short',
                        })
                      : '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
