import type { Metadata } from 'next';
import Link from 'next/link';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import { requireRole } from '@/lib/platform';
import SetupNotice from '@/components/platform/SetupNotice';
import PlatformShell from '@/components/platform/PlatformShell';
import AdminProjectList from '@/components/platform/AdminProjectList';
import { PROJECT_STATUSES, STATUS_LABELS, type ProjectWithClient } from '@/lib/types';

export const metadata: Metadata = {
  title: 'Admin',
  robots: { index: false },
};

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  if (!isSupabaseConfigured) return <SetupNotice area="admin" />;

  const { supabase, profile } = await requireRole('admin');

  const [{ data: projects }, { count: inquiryCount }] = await Promise.all([
    supabase
      .from('projects')
      .select('*, client:profiles!projects_client_id_fkey(id, full_name, company)')
      .order('updated_at', { ascending: false })
      .returns<ProjectWithClient[]>(),
    supabase.from('inquiries').select('*', { count: 'exact', head: true }),
  ]);

  const all = projects ?? [];
  const counts = PROJECT_STATUSES.map((s) => ({
    status: s,
    label: STATUS_LABELS[s],
    count: all.filter((p) => p.status === s).length,
  }));

  return (
    <PlatformShell area="admin" userName={profile.full_name}>
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="eyebrow">Admin</p>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight md:text-4xl">
            The forge floor.
          </h1>
        </div>
        <div className="flex gap-3">
          <Link href="/admin/inquiries" className="btn-ghost !px-5 !py-2.5 !text-xs">
            Inquiries {typeof inquiryCount === 'number' ? `(${inquiryCount})` : ''}
          </Link>
          <Link href="/admin/projects/new" className="btn-gold !px-5 !py-2.5 !text-xs">
            + New project
          </Link>
        </div>
      </div>

      <div className="mb-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {counts.map((c) => (
          <div key={c.status} className="glass p-4 text-center">
            <p className="font-display text-2xl font-extrabold text-gold">{c.count}</p>
            <p className="mt-1 text-[11px] uppercase tracking-[0.12em] text-muted">{c.label}</p>
          </div>
        ))}
      </div>

      <AdminProjectList projects={all} />
    </PlatformShell>
  );
}
