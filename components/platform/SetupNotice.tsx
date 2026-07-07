import Link from 'next/link';

/** Shown on /login, /portal and /admin when Supabase env vars are not set. */
export default function SetupNotice({ area }: { area: 'portal' | 'admin' | 'login' }) {
  const label =
    area === 'admin' ? 'Admin console' : area === 'portal' ? 'Client portal' : 'Client login';

  return (
    <main className="flex min-h-svh flex-col items-center justify-center px-6 text-center">
      <div className="glass-gold max-w-lg p-10 md:p-14">
        <p className="eyebrow">{label}</p>
        <h1 className="mt-4 font-display text-3xl font-bold tracking-tight">
          Client platform coming online
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-muted">
          Connect Supabase to activate this area. Set{' '}
          <code className="rounded bg-surface px-1.5 py-0.5 text-xs text-gold-soft">
            NEXT_PUBLIC_SUPABASE_URL
          </code>{' '}
          and{' '}
          <code className="rounded bg-surface px-1.5 py-0.5 text-xs text-gold-soft">
            NEXT_PUBLIC_SUPABASE_ANON_KEY
          </code>
          , run <code className="rounded bg-surface px-1.5 py-0.5 text-xs text-gold-soft">supabase/schema.sql</code>,
          and this becomes a live client platform — the README has the full guide.
        </p>
        <Link href="/" className="btn-gold mt-8">
          Back to the studio
        </Link>
      </div>
    </main>
  );
}
