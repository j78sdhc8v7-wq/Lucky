'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { inviteClient } from '@/app/(app)/admin/actions';
import {
  PAYMENT_STATUSES,
  PROJECT_STATUSES,
  STATUS_LABELS,
  type Profile,
  type Project,
} from '@/lib/types';

const VERTICALS = [
  'Clinic',
  'Cosmetic Surgeon',
  'Interior Designer',
  'Jeweller',
  'Real Estate',
  'Gym',
  'Boutique',
  'Café',
  'Restaurant',
  'CA Firm',
  'School',
  'Spa',
  'Other',
];

export default function ProjectForm({
  project,
  clients,
}: {
  project?: Project;
  clients: Pick<Profile, 'id' | 'full_name' | 'company'>[];
}) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  // Inline "invite a new client" mini-form
  const [showInvite, setShowInvite] = useState(false);
  const [inviteMsg, setInviteMsg] = useState<string | null>(null);
  const [inviting, setInviting] = useState(false);
  const [inv, setInv] = useState({ name: '', email: '', company: '' });

  async function onInvite() {
    if (!inv.name.trim() || !inv.email.trim()) {
      setInviteMsg('Name and email are required.');
      return;
    }
    setInviting(true);
    setInviteMsg(null);
    const res = await inviteClient({
      email: inv.email,
      fullName: inv.name,
      company: inv.company,
    });
    setInviting(false);
    setInviteMsg(res.message);
    if (res.ok) {
      setShowInvite(false);
      setInv({ name: '', email: '', company: '' });
      router.refresh();
    }
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    setSaved(false);

    const data = new FormData(e.currentTarget);
    const str = (k: string) => {
      const v = String(data.get(k) ?? '').trim();
      return v || null;
    };

    const payload = {
      title: String(data.get('title') ?? '').trim(),
      vertical: str('vertical'),
      status: String(data.get('status') ?? 'discovery'),
      description: str('description'),
      demo_link: str('demo_link'),
      live_link: str('live_link'),
      hosting_provider: str('hosting_provider'),
      hosting_domain: str('hosting_domain'),
      hosting_notes: str('hosting_notes'),
      price: data.get('price') ? Number(data.get('price')) : null,
      payment_status: String(data.get('payment_status') ?? 'pending'),
      delivery_date: str('delivery_date'),
      client_id: str('client_id'),
      updated_at: new Date().toISOString(),
    };

    if (!payload.title) {
      setError('Title is required.');
      setBusy(false);
      return;
    }

    const supabase = createClient();
    if (project) {
      const { error } = await supabase.from('projects').update(payload).eq('id', project.id);
      setBusy(false);
      if (error) return setError(error.message);
      setSaved(true);
      router.refresh();
    } else {
      const { data: created, error } = await supabase
        .from('projects')
        .insert(payload)
        .select('id')
        .single();
      setBusy(false);
      if (error) return setError(error.message);
      router.push(`/admin/projects/${created.id}`);
    }
  }

  return (
    <form onSubmit={onSubmit} className="glass space-y-6 p-8">
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label className="label" htmlFor="pf-title">Title *</label>
          <input id="pf-title" name="title" required defaultValue={project?.title ?? ''} className="input" placeholder="e.g. Sharma Dental — website" />
        </div>
        <div>
          <label className="label" htmlFor="pf-vertical">Vertical</label>
          <select id="pf-vertical" name="vertical" defaultValue={project?.vertical ?? ''} className="input">
            <option value="">—</option>
            {VERTICALS.map((v) => (
              <option key={v} value={v}>{v}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label className="label" htmlFor="pf-client">Client</label>
          <select id="pf-client" name="client_id" defaultValue={project?.client_id ?? ''} className="input">
            <option value="">Unassigned</option>
            {clients.map((c) => (
              <option key={c.id} value={c.id}>
                {c.full_name ?? c.id}{c.company ? ` — ${c.company}` : ''}
              </option>
            ))}
          </select>
          <button
            type="button"
            className="mt-2 text-xs text-gold underline-offset-4 hover:underline"
            onClick={() => setShowInvite((v) => !v)}
          >
            {showInvite ? 'Cancel invite' : '+ Invite a new client'}
          </button>
        </div>
        <div>
          <label className="label" htmlFor="pf-status">Status</label>
          <select id="pf-status" name="status" defaultValue={project?.status ?? 'discovery'} className="input">
            {PROJECT_STATUSES.map((s) => (
              <option key={s} value={s}>{STATUS_LABELS[s]}</option>
            ))}
          </select>
        </div>
      </div>

      {showInvite && (
        <div className="rounded-xl border border-hairline bg-glass-gold p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gold">Invite client</p>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            <input aria-label="Client full name" className="input" placeholder="Full name *" value={inv.name} onChange={(e) => setInv({ ...inv, name: e.target.value })} />
            <input aria-label="Client email" type="email" className="input" placeholder="Email *" value={inv.email} onChange={(e) => setInv({ ...inv, email: e.target.value })} />
            <input aria-label="Client company" className="input" placeholder="Company" value={inv.company} onChange={(e) => setInv({ ...inv, company: e.target.value })} />
          </div>
          <button type="button" onClick={onInvite} disabled={inviting} className="btn-gold mt-4 !px-5 !py-2 !text-xs disabled:opacity-60">
            {inviting ? 'Sending…' : 'Send invite'}
          </button>
        </div>
      )}
      {inviteMsg && <p className="text-xs text-gold-soft" role="status">{inviteMsg}</p>}

      <div>
        <label className="label" htmlFor="pf-description">Description</label>
        <textarea id="pf-description" name="description" rows={3} defaultValue={project?.description ?? ''} className="input resize-y" placeholder="Scope, goals, notes the client will see…" />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label className="label" htmlFor="pf-demo">Demo link</label>
          <input id="pf-demo" name="demo_link" type="url" defaultValue={project?.demo_link ?? ''} className="input" placeholder="https://preview.vercel.app/…" />
        </div>
        <div>
          <label className="label" htmlFor="pf-live">Live link</label>
          <input id="pf-live" name="live_link" type="url" defaultValue={project?.live_link ?? ''} className="input" placeholder="https://clientdomain.com" />
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div>
          <label className="label" htmlFor="pf-hprov">Hosting provider</label>
          <input id="pf-hprov" name="hosting_provider" defaultValue={project?.hosting_provider ?? ''} className="input" placeholder="Vercel / Hostinger…" />
        </div>
        <div>
          <label className="label" htmlFor="pf-hdom">Hosting domain</label>
          <input id="pf-hdom" name="hosting_domain" defaultValue={project?.hosting_domain ?? ''} className="input" placeholder="clientdomain.com" />
        </div>
        <div>
          <label className="label" htmlFor="pf-hnotes">Hosting notes</label>
          <input id="pf-hnotes" name="hosting_notes" defaultValue={project?.hosting_notes ?? ''} className="input" placeholder="Reference only — never passwords" />
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div>
          <label className="label" htmlFor="pf-price">Price (₹)</label>
          <input id="pf-price" name="price" type="number" min="0" step="1" defaultValue={project?.price ?? ''} className="input" placeholder="75000" />
        </div>
        <div>
          <label className="label" htmlFor="pf-pay">Payment status</label>
          <select id="pf-pay" name="payment_status" defaultValue={project?.payment_status ?? 'pending'} className="input">
            {PAYMENT_STATUSES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="label" htmlFor="pf-date">Delivery date</label>
          <input id="pf-date" name="delivery_date" type="date" defaultValue={project?.delivery_date ?? ''} className="input" />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button type="submit" disabled={busy} className="btn-gold disabled:opacity-60">
          {busy ? 'Saving…' : project ? 'Save changes' : 'Create project'}
        </button>
        {saved && <p className="text-xs text-emerald-400" role="status">Saved.</p>}
        {error && <p className="text-xs text-red-400" role="alert">{error}</p>}
      </div>
    </form>
  );
}
