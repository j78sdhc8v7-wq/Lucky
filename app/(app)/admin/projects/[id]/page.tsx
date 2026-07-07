import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import { requireRole } from '@/lib/platform';
import SetupNotice from '@/components/platform/SetupNotice';
import PlatformShell from '@/components/platform/PlatformShell';
import ProjectForm from '@/components/platform/ProjectForm';
import ProjectPanels from '@/components/platform/ProjectPanels';
import StatusBar from '@/components/platform/StatusBar';
import type { Deliverable, Profile, Project, ProjectUpdate } from '@/lib/types';

export const metadata: Metadata = { title: 'Project', robots: { index: false } };
export const dynamic = 'force-dynamic';

export default async function AdminProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  if (!isSupabaseConfigured) return <SetupNotice area="admin" />;

  const { id } = await params;
  const { supabase, user, profile } = await requireRole('admin');

  const { data: project } = await supabase
    .from('projects')
    .select('*')
    .eq('id', id)
    .single<Project>();

  if (!project) notFound();

  const [{ data: clients }, { data: updates }, { data: deliverables }] = await Promise.all([
    supabase
      .from('profiles')
      .select('id, full_name, company')
      .eq('role', 'client')
      .order('full_name')
      .returns<Pick<Profile, 'id' | 'full_name' | 'company'>[]>(),
    supabase
      .from('project_updates')
      .select('*')
      .eq('project_id', id)
      .order('created_at', { ascending: false })
      .returns<ProjectUpdate[]>(),
    supabase
      .from('deliverables')
      .select('*')
      .eq('project_id', id)
      .order('id')
      .returns<Deliverable[]>(),
  ]);

  return (
    <PlatformShell area="admin" userName={profile.full_name}>
      <div className="mb-8">
        <Link href="/admin" className="text-xs text-muted hover:text-gold-soft">
          ← All projects
        </Link>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight">{project.title}</h1>
        <div className="mt-6 max-w-3xl">
          <StatusBar status={project.status} />
        </div>
      </div>

      <div className="space-y-8">
        <div className="max-w-4xl">
          <ProjectForm project={project} clients={clients ?? []} />
        </div>
        <ProjectPanels
          projectId={project.id}
          userId={user.id}
          updates={updates ?? []}
          deliverables={deliverables ?? []}
        />
      </div>
    </PlatformShell>
  );
}
