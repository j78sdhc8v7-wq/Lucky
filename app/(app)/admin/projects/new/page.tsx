import type { Metadata } from 'next';
import Link from 'next/link';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import { requireRole } from '@/lib/platform';
import SetupNotice from '@/components/platform/SetupNotice';
import PlatformShell from '@/components/platform/PlatformShell';
import ProjectForm from '@/components/platform/ProjectForm';
import type { Profile } from '@/lib/types';

export const metadata: Metadata = { title: 'New project', robots: { index: false } };
export const dynamic = 'force-dynamic';

export default async function NewProjectPage() {
  if (!isSupabaseConfigured) return <SetupNotice area="admin" />;

  const { supabase, profile } = await requireRole('admin');

  const { data: clients } = await supabase
    .from('profiles')
    .select('id, full_name, company')
    .eq('role', 'client')
    .order('full_name')
    .returns<Pick<Profile, 'id' | 'full_name' | 'company'>[]>();

  return (
    <PlatformShell area="admin" userName={profile.full_name}>
      <div className="mb-8">
        <Link href="/admin" className="text-xs text-muted hover:text-gold-soft">
          ← All projects
        </Link>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight">New project</h1>
      </div>
      <div className="max-w-4xl">
        <ProjectForm clients={clients ?? []} />
      </div>
    </PlatformShell>
  );
}
