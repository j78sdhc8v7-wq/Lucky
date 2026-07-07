'use client';

import { useState } from 'react';
import { services } from '@/content/services';
import { site, whatsappHref, isWhatsappConfigured, isEmailConfigured } from '@/content/site';

const budgets = [
  'Under ₹25,000',
  '₹25,000 – ₹75,000',
  '₹75,000 – ₹2,50,000',
  '₹2,50,000 – ₹5,00,000',
  '₹5,00,000+',
  'Not sure yet',
];

type State = 'idle' | 'sending' | 'sent' | 'fallback' | 'error';

export default function ContactForm() {
  const [state, setState] = useState<State>('idle');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState('sending');
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (json.ok && json.stored) {
        setState('sent');
        form.reset();
      } else if (json.ok && !json.stored) {
        setState('fallback');
      } else {
        setState('error');
      }
    } catch {
      setState('error');
    }
  }

  if (state === 'sent') {
    return (
      <div className="glass-gold p-10 text-center">
        <p className="font-display text-2xl font-bold">Received. We’re on it.</p>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Your inquiry is in the forge — expect a reply within one working day. Faster answer?
          Message us on Instagram {site.instagram}.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="glass space-y-6 p-8 md:p-10" aria-label="Contact form">
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label className="label" htmlFor="cf-name">
            Your name *
          </label>
          <input id="cf-name" name="name" required maxLength={120} className="input" placeholder="Full name" />
        </div>
        <div>
          <label className="label" htmlFor="cf-company">
            Business / brand
          </label>
          <input id="cf-company" name="company" maxLength={120} className="input" placeholder="e.g. Sharma Dental Clinic" />
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label className="label" htmlFor="cf-service">
            What do you need?
          </label>
          <select id="cf-service" name="service" className="input" defaultValue="">
            <option value="" disabled>
              Choose a service
            </option>
            {services.map((s) => (
              <option key={s.slug} value={s.title}>
                {s.title}
              </option>
            ))}
            <option value="Something else">Something else</option>
          </select>
        </div>
        <div>
          <label className="label" htmlFor="cf-budget">
            Budget range
          </label>
          <select id="cf-budget" name="budget" className="input" defaultValue="">
            <option value="" disabled>
              Choose a range
            </option>
            {budgets.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="label" htmlFor="cf-message">
          Tell us about the project *
        </label>
        <textarea
          id="cf-message"
          name="message"
          required
          rows={5}
          maxLength={4000}
          className="input resize-y"
          placeholder="What does your business do, and what should this project achieve?"
        />
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={state === 'sending'} className="btn-gold disabled:opacity-60">
          {state === 'sending' ? 'Sending…' : 'Send inquiry'}
        </button>
        <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn-ghost">
          {isWhatsappConfigured ? 'Or WhatsApp us' : 'WhatsApp (coming soon)'}
        </a>
      </div>

      {state === 'fallback' && (
        <p className="rounded-xl border border-hairline bg-glass-gold p-4 text-sm text-gold-soft" role="status">
          Our inbox system is still coming online — reach us directly
          {isWhatsappConfigured && (
            <>
              {' '}on{' '}
              <a href={whatsappHref} className="underline" target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>
            </>
          )}
          {isEmailConfigured && <> or at {site.contactEmail}</>}
          {!isWhatsappConfigured && !isEmailConfigured && (
            <> via Instagram {site.instagram}</>
          )}
          . We reply fast.
        </p>
      )}
      {state === 'error' && (
        <p className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300" role="alert">
          Something went wrong sending that. Please try again, or message us on Instagram{' '}
          {site.instagram}.
        </p>
      )}
    </form>
  );
}
