export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? '';
export const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? '';

/**
 * The whole marketing site — and graceful fallbacks on /portal, /admin and
 * /login — must work when Supabase is not configured. Every Supabase touch
 * point checks this first.
 */
export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);
