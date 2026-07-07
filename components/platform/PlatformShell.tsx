import Link from 'next/link';
import SignOutButton from './SignOutButton';

export default function PlatformShell({
  area,
  userName,
  children,
}: {
  area: 'portal' | 'admin';
  userName?: string | null;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-svh">
      <header className="sticky top-0 z-40 border-b border-hairline bg-bg/85 backdrop-blur-xl">
        <div className="container-x flex h-16 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/" className="font-display text-sm font-extrabold tracking-[0.18em] text-gold">
              FORGE&nbsp;STUDIO
            </Link>
            <span className="rounded-full border border-hairline px-3 py-1 text-[11px] uppercase tracking-[0.14em] text-muted">
              {area === 'admin' ? 'Admin' : 'Client portal'}
            </span>
          </div>
          <div className="flex items-center gap-5">
            {area === 'admin' && (
              <nav className="hidden items-center gap-5 sm:flex" aria-label="Admin">
                <Link href="/admin" className="text-sm text-muted hover:text-gold-soft">
                  Projects
                </Link>
                <Link href="/admin/inquiries" className="text-sm text-muted hover:text-gold-soft">
                  Inquiries
                </Link>
                <Link href="/admin/projects/new" className="btn-gold !px-4 !py-2 !text-xs">
                  New project
                </Link>
              </nav>
            )}
            {userName && <span className="hidden text-sm text-muted md:inline">{userName}</span>}
            <SignOutButton />
          </div>
        </div>
      </header>
      <main className="container-x py-10 md:py-14">{children}</main>
    </div>
  );
}
