import type { Metadata } from 'next';
import Link from 'next/link';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import { requireRole } from '@/lib/platform';
import SetupNotice from '@/components/platform/SetupNotice';
import PlatformShell from '@/components/platform/PlatformShell';
import type { Inquiry } from '@/lib/types';

export const metadata: Metadata = { title: 'Inquiries', robots: { index: false } };
export const dynamic = 'force-dynamic';

export default async function InquiriesPage() {
  if (!isSupabaseConfigured) return <SetupNotice area="admin" />;

  const { supabase, profile } = await requireRole('admin');

  const { data: inquiries } = await supabase
    .from('inquiries')
    .select('*')
    .order('created_at', { ascending: false })
    .returns<Inquiry[]>();

  return (
    <PlatformShell area="admin" userName={profile.full_name}>
      <div className="mb-10">
        <Link href="/admin" className="text-xs text-muted hover:text-gold-soft">
          ← All projects
        </Link>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight">
          Contact inquiries
        </h1>
        <p className="mt-2 text-sm text-muted">
          Straight from the website contact form — newest first.
        </p>
      </div>

      {(inquiries ?? []).length === 0 ? (
        <div className="glass max-w-xl p-10 text-center text-sm text-muted">
          No inquiries yet. When someone submits the contact form, it lands here.
        </div>
      ) : (
        <div className="space-y-4">
          {(inquiries ?? []).map((q) => (
            <article key={q.id} className="glass p-6 md:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h2 className="font-display text-lg font-bold">
                  {q.name}
                  {q.company && <span className="ml-2 text-sm font-normal text-muted">· {q.company}</span>}
                </h2>
                <time className="text-xs text-muted/60" dateTime={q.created_at}>
                  {new Date(q.created_at).toLocaleString('en-IN', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </time>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {q.service && (
                  <span className="rounded-full border border-hairline px-3 py-1 text-[11px] text-gold">
                    {q.service}
                  </span>
                )}
                {q.budget && (
                  <span className="rounded-full border border-glass px-3 py-1 text-[11px] text-muted">
                    {q.budget}
                  </span>
                )}
              </div>
              <p className="mt-4 whitespace-pre-wrap text-sm leading-relaxed text-text/90">
                {q.message}
              </p>
            </article>
          ))}
        </div>
      )}
    </PlatformShell>
  );
}
