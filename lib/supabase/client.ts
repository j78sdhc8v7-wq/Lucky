'use client';

import { createBrowserClient } from '@supabase/ssr';
import { supabaseAnonKey, supabaseUrl, isSupabaseConfigured } from './config';

/**
 * Browser client (cookie-based via @supabase/ssr, shared with the server).
 * Only call after checking `isSupabaseConfigured`.
 */
export function createClient() {
  if (!isSupabaseConfigured) {
    throw new Error('Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.');
  }
  return createBrowserClient(supabaseUrl, supabaseAnonKey);
}
