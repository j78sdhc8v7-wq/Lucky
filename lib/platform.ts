import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import type { Profile, Role } from '@/lib/types';

/**
 * Server-side gate for /portal and /admin. Redirects to /login when signed
 * out, and to the correct area when the role doesn't match.
 * Call only when Supabase is configured.
 */
export async function requireRole(role: Role) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single<Profile>();

  if (!profile) redirect('/login');
  if (profile.role !== role) {
    redirect(profile.role === 'admin' ? '/admin' : '/portal');
  }

  return { supabase, user, profile };
}
