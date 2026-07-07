import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { isSupabaseConfigured, supabaseAnonKey, supabaseUrl } from '@/lib/supabase/config';

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid payload' }, { status: 400 });
  }

  const name = String(body.name ?? '').trim();
  const message = String(body.message ?? '').trim();
  const company = String(body.company ?? '').trim() || null;
  const service = String(body.service ?? '').trim() || null;
  const budget = String(body.budget ?? '').trim() || null;

  if (!name || !message || name.length > 120 || message.length > 4000) {
    return NextResponse.json({ ok: false, error: 'Name and message are required.' }, { status: 400 });
  }

  // Graceful fallback: without Supabase the form still "succeeds" and the UI
  // points people to WhatsApp / email / Instagram instead.
  if (!isSupabaseConfigured) {
    return NextResponse.json({ ok: true, stored: false });
  }

  const supabase = createClient(supabaseUrl, supabaseAnonKey);
  const { error } = await supabase
    .from('inquiries')
    .insert({ name, company, service, budget, message });

  if (error) {
    console.error('inquiries insert failed:', error.message);
    return NextResponse.json({ ok: true, stored: false });
  }

  return NextResponse.json({ ok: true, stored: true });
}
