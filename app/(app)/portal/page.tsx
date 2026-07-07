import type { Metadata } from 'next';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import { requireRole } from '@/lib/platform';
import SetupNotice from '@/components/platform/SetupNotice';
import PlatformShell from '@/components/platform/PlatformShell';
import PortalProjectCard from '@/components/platform/PortalProjectCard';
import type { Deliverable, Project, ProjectUpdate } from '@/lib/types';

export const metadata: Metadata = {
  title: 'Client portal',
  robots: { index: false },
};

export const dynamic = 'force-dynamic';

export default async function PortalPage() {
  if (!isSupabaseConfigured) return <SetupNotice area="portal" />;

  const { supabase, user, profile } = await requireRole('client');

  const { data: projects } = await supabase
    .from('projects')
    .select('*')
    .eq('client_id', user.id)
    .order('created_at', { ascending: false })
    .returns<Project[]>();

  const ids = (projects ?? []).map((p) => p.id);

  const [{ data: deliverables }, { data: updates }] = await Promise.all([
    ids.length
      ? supabase.from('deliverables').select('*').in('project_id', ids).order('id').returns<Deliverable[]>()
      : Promise.resolve({ data: [] as Deliverable[] }),
    ids.length
      ? supabase
          .from('project_updates')
          .select('*')
          .in('project_id', ids)
          .order('created_at', { ascending: false })
          .returns<ProjectUpdate[]>()
      : Promise.resolve({ data: [] as ProjectUpdate[] }),
  ]);

  return (
    <PlatformShell area="portal" userName={profile.full_name}>
      <div className="mb-10">
        <p className="eyebrow">Your projects</p>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight md:text-4xl">
          Welcome back{profile.full_name ? `, ${profile.full_name.split(' ')[0]}` : ''}.
        </h1>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
          Everything about your project, live — status, demo links, deliverables, and updates
          from the studio.
        </p>
      </div>

      {(projects ?? []).length === 0 ? (
        <div className="glass max-w-xl p-10 text-center">
          <p className="font-display text-xl font-bold">No projects yet</p>
          <p className="mt-3 text-sm text-muted">
            When Forge starts your project it will appear here with a live status, demos, and
            deliverables.
          </p>
        </div>
      ) : (
        <div className="space-y-8">
          {(projects ?? []).map((p) => (
            <PortalProjectCard
              key={p.id}
              project={p}
              userId={user.id}
              deliverables={(deliverables ?? []).filter((d) => d.project_id === p.id)}
              updates={(updates ?? []).filter((u) => u.project_id === p.id)}
            />
          ))}
        </div>
      )}
    </PlatformShell>
  );
}
