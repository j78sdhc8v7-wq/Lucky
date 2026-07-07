'use server';

import { createClient as createAdminClient } from '@supabase/supabase-js';
import { isSupabaseConfigured, supabaseUrl } from '@/lib/supabase/config';
import { createClient } from '@/lib/supabase/server';

/**
 * Create a client account and email them an invite (magic link to set up
 * access). Requires SUPABASE_SERVICE_ROLE_KEY — server only.
 */
export async function inviteClient(formData: {
  email: string;
  fullName: string;
  company: string;
}): Promise<{ ok: boolean; message: string; clientId?: string }> {
  if (!isSupabaseConfigured) {
    return { ok: false, message: 'Supabase is not configured.' };
  }

  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!serviceKey) {
    return {
      ok: false,
      message:
        'SUPABASE_SERVICE_ROLE_KEY is not set on the server — add it to enable client invites, or create the user in the Supabase dashboard and link them here.',
    };
  }

  // Verify the caller is an authenticated admin before using the service key.
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false, message: 'Not signed in.' };
  const { data: me } = await supabase.from('profiles').select('role').eq('id', user.id).single();
  if (me?.role !== 'admin') return { ok: false, message: 'Admins only.' };

  const email = formData.email.trim().toLowerCase();
  const fullName = formData.fullName.trim();
  const company = formData.company.trim();
  if (!email || !fullName) return { ok: false, message: 'Name and email are required.' };

  const admin = createAdminClient(supabaseUrl, serviceKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  const { data, error } = await admin.auth.admin.inviteUserByEmail(email, {
    data: { full_name: fullName, company, role: 'client' },
    redirectTo: `${siteUrl}/portal`,
  });

  if (error) {
    return { ok: false, message: `Invite failed: ${error.message}` };
  }

  // The handle_new_user trigger creates the profile; make sure the metadata
  // landed even if the trigger ran with defaults.
  await admin
    .from('profiles')
    .upsert({ id: data.user.id, full_name: fullName, company, role: 'client' });

  return { ok: true, message: `Invite sent to ${email}.`, clientId: data.user.id };
}
