'use client';

import { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { site } from '@/content/site';
import type { Deliverable, ProjectUpdate } from '@/lib/types';

/** Admin panels for a single project: timeline updates, deliverables, asset uploads, portal link. */
export default function ProjectPanels({
  projectId,
  userId,
  updates,
  deliverables,
}: {
  projectId: string;
  userId: string;
  updates: ProjectUpdate[];
  deliverables: Deliverable[];
}) {
  const router = useRouter();
  const supabase = () => createClient();

  // ── Timeline ────────────────────────────────────────────────────────────
  const [updateMsg, setUpdateMsg] = useState('');
  const [postingUpdate, setPostingUpdate] = useState(false);

  async function postUpdate(e: React.FormEvent) {
    e.preventDefault();
    if (!updateMsg.trim()) return;
    setPostingUpdate(true);
    await supabase()
      .from('project_updates')
      .insert({ project_id: projectId, author_id: userId, message: updateMsg.trim() });
    setPostingUpdate(false);
    setUpdateMsg('');
    router.refresh();
  }

  // ── Deliverables ────────────────────────────────────────────────────────
  const [delLabel, setDelLabel] = useState('');
  const [delUrl, setDelUrl] = useState('');
  const [addingDel, setAddingDel] = useState(false);

  async function addDeliverable(e: React.FormEvent) {
    e.preventDefault();
    if (!delLabel.trim()) return;
    setAddingDel(true);
    await supabase()
      .from('deliverables')
      .insert({ project_id: projectId, label: delLabel.trim(), url: delUrl.trim() || null });
    setAddingDel(false);
    setDelLabel('');
    setDelUrl('');
    router.refresh();
  }

  async function toggleDeliverable(d: Deliverable) {
    await supabase().from('deliverables').update({ is_complete: !d.is_complete }).eq('id', d.id);
    router.refresh();
  }

  async function removeDeliverable(id: string) {
    await supabase().from('deliverables').delete().eq('id', id);
    router.refresh();
  }

  // ── Assets ──────────────────────────────────────────────────────────────
  const fileRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadMsg, setUploadMsg] = useState<string | null>(null);

  async function uploadAsset(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setUploadMsg(null);
    const path = `${projectId}/${Date.now()}-${file.name.replace(/[^\w.\-]+/g, '_')}`;
    const { error } = await supabase().storage.from('project-assets').upload(path, file);
    setUploading(false);
    if (fileRef.current) fileRef.current.value = '';
    setUploadMsg(
      error
        ? `Upload failed: ${error.message}`
        : `Uploaded to project-assets/${path} — add it as a deliverable URL if the client should see it.`
    );
  }

  // ── Portal link ─────────────────────────────────────────────────────────
  const [copied, setCopied] = useState(false);

  async function copyPortalLink() {
    await navigator.clipboard.writeText(`${site.url}/portal`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Timeline */}
      <section className="glass p-8">
        <div className="flex items-center justify-between">
          <h2 className="eyebrow !text-[11px]">Timeline updates</h2>
          <button onClick={copyPortalLink} className="btn-ghost !px-4 !py-1.5 !text-[11px]">
            {copied ? 'Copied!' : 'Copy client portal link'}
          </button>
        </div>
        <form onSubmit={postUpdate} className="mt-5 space-y-3">
          <textarea
            className="input resize-y"
            rows={3}
            maxLength={2000}
            placeholder="Post an update the client will see… e.g. ‘Homepage design is ready — check the demo link.’"
            value={updateMsg}
            onChange={(e) => setUpdateMsg(e.target.value)}
          />
          <button type="submit" disabled={postingUpdate || !updateMsg.trim()} className="btn-gold !px-5 !py-2 !text-xs disabled:opacity-60">
            {postingUpdate ? 'Posting…' : 'Post update'}
          </button>
        </form>
        <ol className="mt-6 max-h-80 space-y-4 overflow-y-auto pr-2">
          {updates.length === 0 && <p className="text-sm text-muted/70">No updates yet.</p>}
          {updates.map((u) => (
            <li key={u.id} className="border-l border-hairline pl-4">
              <p className="text-sm leading-relaxed text-text/90">{u.message}</p>
              <p className="mt-1 text-[11px] text-muted/60">
                {new Date(u.created_at).toLocaleString('en-IN', {
                  day: 'numeric',
                  month: 'short',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <div className="space-y-6">
        {/* Deliverables */}
        <section className="glass p-8">
          <h2 className="eyebrow !text-[11px]">Deliverables</h2>
          <form onSubmit={addDeliverable} className="mt-5 grid gap-3 sm:grid-cols-[1fr_1fr_auto]">
            <input
              className="input"
              placeholder="Label — e.g. Final homepage"
              value={delLabel}
              onChange={(e) => setDelLabel(e.target.value)}
              aria-label="Deliverable label"
            />
            <input
              className="input"
              placeholder="URL (optional)"
              value={delUrl}
              onChange={(e) => setDelUrl(e.target.value)}
              aria-label="Deliverable URL"
            />
            <button type="submit" disabled={addingDel || !delLabel.trim()} className="btn-gold !px-5 !py-2 !text-xs disabled:opacity-60">
              Add
            </button>
          </form>
          <ul className="mt-5 space-y-3">
            {deliverables.length === 0 && (
              <p className="text-sm text-muted/70">Nothing yet — add the first deliverable.</p>
            )}
            {deliverables.map((d) => (
              <li key={d.id} className="flex items-center justify-between gap-3 text-sm">
                <button
                  onClick={() => toggleDeliverable(d)}
                  className="flex items-center gap-3 text-left"
                  aria-pressed={d.is_complete}
                >
                  <span
                    className={`flex h-5 w-5 items-center justify-center rounded-full border text-[10px] transition-colors ${
                      d.is_complete ? 'border-gold bg-gold text-bg' : 'border-glass text-transparent hover:border-gold/50'
                    }`}
                    aria-hidden
                  >
                    ✓
                  </span>
                  <span className={d.is_complete ? 'text-text' : 'text-muted'}>{d.label}</span>
                </button>
                <span className="flex items-center gap-3">
                  {d.url && (
                    <a href={d.url} target="_blank" rel="noopener noreferrer" className="text-xs text-gold hover:text-gold-soft">
                      Open →
                    </a>
                  )}
                  <button
                    onClick={() => removeDeliverable(d.id)}
                    className="text-xs text-muted/50 hover:text-red-400"
                    aria-label={`Delete ${d.label}`}
                  >
                    ✕
                  </button>
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* Assets */}
        <section className="glass p-8">
          <h2 className="eyebrow !text-[11px]">Assets (screenshots, files)</h2>
          <p className="mt-3 text-xs leading-relaxed text-muted">
            Uploads go to the <code className="text-gold-soft">project-assets</code> bucket under
            this project’s folder.
          </p>
          <input
            ref={fileRef}
            type="file"
            onChange={uploadAsset}
            disabled={uploading}
            className="mt-4 block w-full text-xs text-muted file:mr-4 file:rounded-full file:border-0 file:bg-gold file:px-4 file:py-2 file:text-xs file:font-semibold file:text-bg hover:file:bg-gold-soft"
            aria-label="Upload asset"
          />
          {uploading && <p className="mt-3 text-xs text-gold-soft">Uploading…</p>}
          {uploadMsg && <p className="mt-3 text-xs text-muted">{uploadMsg}</p>}
        </section>
      </div>
    </div>
  );
}
