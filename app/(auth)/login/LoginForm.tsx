'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';

type Mode = 'password' | 'magic';

export default function LoginForm() {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>('password');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    setNotice(null);

    const data = new FormData(e.currentTarget);
    const email = String(data.get('email') ?? '').trim();
    const password = String(data.get('password') ?? '');
    const supabase = createClient();

    try {
      if (mode === 'magic') {
        const { error } = await supabase.auth.signInWithOtp({
          email,
          options: { emailRedirectTo: `${window.location.origin}/portal` },
        });
        if (error) throw error;
        setNotice('Magic link sent — check your inbox and open it on this device.');
        return;
      }

      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;

      // Route by role: admin → /admin, client → /portal
      const {
        data: { user },
      } = await supabase.auth.getUser();
      let dest = '/portal';
      if (user) {
        const { data: profile } = await supabase
          .from('profiles')
          .select('role')
          .eq('id', user.id)
          .single();
        if (profile?.role === 'admin') dest = '/admin';
      }
      router.push(dest);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Sign-in failed. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="relative flex min-h-svh items-center justify-center overflow-hidden px-6">
      <div
        className="bg-gold-radial pointer-events-none absolute left-1/2 top-1/3 h-[80vh] w-[80vw] -translate-x-1/2 -translate-y-1/2 opacity-50"
        aria-hidden
      />
      <div className="relative w-full max-w-md">
        <Link
          href="/"
          className="mb-10 block text-center font-display text-lg font-extrabold tracking-[0.18em] text-gold"
        >
          FORGE STUDIO
        </Link>

        <div className="glass p-8 md:p-10">
          <h1 className="font-display text-2xl font-bold tracking-tight">Client login</h1>
          <p className="mt-2 text-sm text-muted">
            Your project, live — status, demos, deliverables, and updates.
          </p>

          <form onSubmit={onSubmit} className="mt-8 space-y-5">
            <div>
              <label className="label" htmlFor="login-email">
                Email
              </label>
              <input
                id="login-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                className="input"
                placeholder="you@business.com"
              />
            </div>

            {mode === 'password' && (
              <div>
                <label className="label" htmlFor="login-password">
                  Password
                </label>
                <input
                  id="login-password"
                  name="password"
                  type="password"
                  required
                  autoComplete="current-password"
                  className="input"
                  placeholder="••••••••"
                />
              </div>
            )}

            <button type="submit" disabled={busy} className="btn-gold w-full disabled:opacity-60">
              {busy ? 'Signing in…' : mode === 'password' ? 'Sign in' : 'Send magic link'}
            </button>
          </form>

          <button
            className="mt-5 w-full text-center text-xs text-muted underline-offset-4 hover:text-gold-soft hover:underline"
            onClick={() => {
              setMode(mode === 'password' ? 'magic' : 'password');
              setError(null);
              setNotice(null);
            }}
          >
            {mode === 'password' ? 'Email me a magic link instead' : 'Use a password instead'}
          </button>

          {notice && (
            <p className="mt-5 rounded-xl border border-hairline bg-glass-gold p-4 text-sm text-gold-soft" role="status">
              {notice}
            </p>
          )}
          {error && (
            <p className="mt-5 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300" role="alert">
              {error}
            </p>
          )}
        </div>

        <p className="mt-6 text-center text-xs text-muted/70">
          Accounts are created by Forge Studio when your project begins.
        </p>
      </div>
    </main>
  );
}
