import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center px-6 text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-4 font-display text-section font-bold tracking-tight">
        This page hasn’t been forged yet.
      </h1>
      <p className="mt-4 max-w-md text-body text-muted">
        The link may be old, or the page may still be in the fire. Either way, the good stuff
        is one click away.
      </p>
      <Link href="/" className="btn-gold mt-10">
        Back to the studio
      </Link>
    </main>
  );
}
