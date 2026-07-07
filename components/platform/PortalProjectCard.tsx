'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import StatusBar from './StatusBar';
import { whatsappHref, isWhatsappConfigured, site, isEmailConfigured } from '@/content/site';
import type { Deliverable, Project, ProjectUpdate } from '@/lib/types';

export default function PortalProjectCard({
  project,
  deliverables,
  updates,
  userId,
}: {
  project: Project;
  deliverables: Deliverable[];
  updates: ProjectUpdate[];
  userId: string;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [changeMode, setChangeMode] = useState(false);
  const [changeMsg, setChangeMsg] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);

  async function postUpdate(message: string) {
    setBusy(true);
    setFeedback(null);
    const supabase = createClient();
    const { error } = await supabase
      .from('project_updates')
      .insert({ project_id: project.id, author_id: userId, message });
    setBusy(false);
    if (error) {
      setFeedback('Could not send that — please try again.');
      return;
    }
    setChangeMode(false);
    setChangeMsg('');
    setFeedback('Sent to Forge. It’s on the timeline below.');
    router.refresh();
  }

  return (
    <article className="glass-gold overflow-hidden">
      <div className="p-8 md:p-10">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            {project.vertical && <p className="eyebrow !text-[11px]">{project.vertical}</p>}
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight md:text-3xl">
              {project.title}
            </h2>
          </div>
          <div className="flex gap-3">
            {project.demo_link && (
              <a
                href={project.demo_link}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold !px-5 !py-2.5 !text-xs"
              >
                View demo
              </a>
            )}
            {project.live_link && (
              <a
                href={project.live_link}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost !px-5 !py-2.5 !text-xs"
              >
                View live site
              </a>
            )}
          </div>
        </div>

        {project.description && (
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">{project.description}</p>
        )}

        <div className="mt-8">
          <StatusBar status={project.status} />
        </div>

        {/* Approve / request changes */}
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <button
            className="btn-gold !px-5 !py-2.5 !text-xs disabled:opacity-60"
            disabled={busy}
            onClick={() => postUpdate('✅ Client approved the current version.')}
          >
            Approve
          </button>
          <button
            className="btn-ghost !px-5 !py-2.5 !text-xs"
            onClick={() => setChangeMode((v) => !v)}
          >
            Request changes
          </button>
          <a
            href={isWhatsappConfigured ? whatsappHref : site.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-semibold text-muted transition-colors hover:text-gold-soft"
          >
            Message Forge {isWhatsappConfigured ? 'on WhatsApp' : isEmailConfigured ? `· ${site.contactEmail}` : 'on Instagram'} →
          </a>
        </div>

        {changeMode && (
          <form
            className="mt-5 space-y-3"
            onSubmit={(e) => {
              e.preventDefault();
              if (changeMsg.trim()) postUpdate(`✏️ Change request: ${changeMsg.trim()}`);
            }}
          >
            <textarea
              className="input resize-y"
              rows={3}
              maxLength={2000}
              value={changeMsg}
              onChange={(e) => setChangeMsg(e.target.value)}
              placeholder="Tell us what you’d like changed…"
              required
            />
            <button type="submit" disabled={busy} className="btn-gold !px-5 !py-2.5 !text-xs disabled:opacity-60">
              {busy ? 'Sending…' : 'Send request'}
            </button>
          </form>
        )}

        {feedback && (
          <p className="mt-4 text-xs text-gold-soft" role="status">
            {feedback}
          </p>
        )}
      </div>

      <div className="grid gap-px border-t border-hairline bg-[rgba(201,168,76,0.1)] md:grid-cols-2">
        {/* Deliverables */}
        <section className="bg-bg/60 p-8">
          <h3 className="eyebrow !text-[11px]">Deliverables</h3>
          {deliverables.length === 0 ? (
            <p className="mt-4 text-sm text-muted/70">
              Deliverables will appear here as they’re ready.
            </p>
          ) : (
            <ul className="mt-4 space-y-3">
              {deliverables.map((d) => (
                <li key={d.id} className="flex items-center justify-between gap-4 text-sm">
                  <span className="flex items-center gap-3">
                    <span
                      className={`flex h-5 w-5 items-center justify-center rounded-full border text-[10px] ${
                        d.is_complete
                          ? 'border-gold bg-gold text-bg'
                          : 'border-glass text-transparent'
                      }`}
                      aria-hidden
                    >
                      ✓
                    </span>
                    <span className={d.is_complete ? 'text-text' : 'text-muted'}>{d.label}</span>
                  </span>
                  {d.url && (
                    <a
                      href={d.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-gold hover:text-gold-soft"
                    >
                      View →
                    </a>
                  )}
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Timeline */}
        <section className="bg-bg/60 p-8">
          <h3 className="eyebrow !text-[11px]">Timeline</h3>
          {updates.length === 0 ? (
            <p className="mt-4 text-sm text-muted/70">Updates from Forge will appear here.</p>
          ) : (
            <ol className="mt-4 max-h-72 space-y-4 overflow-y-auto pr-2">
              {updates.map((u) => (
                <li key={u.id} className="border-l border-hairline pl-4">
                  <p className="text-sm leading-relaxed text-text/90">{u.message}</p>
                  <p className="mt-1 text-[11px] text-muted/60">
                    {new Date(u.created_at).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </p>
                </li>
              ))}
            </ol>
          )}
        </section>
      </div>
    </article>
  );
}
