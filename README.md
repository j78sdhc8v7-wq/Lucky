# FORGE STUDIO — flagship site & client platform

The website **is** the portfolio: a dark, cinematic, hand-built Next.js site with a
3D gold hero, scroll-driven motion, and a full Supabase-powered client platform
(admin console + client portal).

> Digital atelier · Jaipur · [@forgestudio.agency](https://instagram.com/forgestudio.agency)

---

## Stack

| Layer | Tech |
| --- | --- |
| Framework | Next.js 15 (App Router) + TypeScript |
| Styling | Tailwind CSS with custom design tokens (`tailwind.config.ts`) |
| 3D | React Three Fiber + drei (dynamically imported, `ssr: false`) |
| Scroll & motion | Lenis smooth scroll · GSAP ScrollTrigger · Framer Motion |
| Fonts | Syne (display) + Plus Jakarta Sans (body) via `next/font/google` |
| Platform | Supabase (auth, Postgres + RLS, storage) |
| Deploy | Vercel |

The marketing site runs **with zero configuration** — no Supabase, no env vars.
`/portal`, `/admin` and `/login` show a graceful "connect Supabase" screen until
configured. Reduced-motion users and phones get a static poster instead of WebGL.

---

## Local run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (passes with zero env vars)
npm start          # serve the production build
```

---

## Editing content (no component surgery required)

All copy that changes often lives in `content/*.ts`:

| File | What it controls |
| --- | --- |
| `content/site.ts` | Site name, description, Instagram, WhatsApp/email placeholders, `clientLogos` (empty until real logos exist) |
| `content/services.ts` | The 5 services: title, summary, price anchor, inclusions, who-it's-for |
| `content/pricing.ts` | Pricing tiers, the Instagram add-on, and the FAQ accordion |
| `content/work.ts` | Portfolio grid. Seeded with this site as the honest flagship — add real client projects as they launch (`demoLink`/`liveLink`/`result` optional) |
| `content/process.ts` | The 5 process steps |

**Honesty rules baked in:** no fake logos, testimonials, stats, or strike-through
prices. Empty states are designed to look intentional until real data exists.

Contact placeholders: set `NEXT_PUBLIC_WHATSAPP_NUMBER` (international format,
no `+`) and `NEXT_PUBLIC_CONTACT_EMAIL` — until then the UI shows honest
"coming soon" states instead of dead links.

---

## Supabase setup (activates /login, /portal, /admin)

1. Create a project at [supabase.com](https://supabase.com).
2. **Run the schema:** open *SQL Editor*, paste the whole of
   [`supabase/schema.sql`](supabase/schema.sql), run it. This creates:
   - `profiles`, `projects`, `project_updates`, `deliverables`, `inquiries`
   - the `project-assets` storage bucket
   - Row Level Security: admins read/write everything; clients see only their
     own projects/updates/deliverables; the contact form may insert `inquiries`
     anonymously
   - a trigger that auto-creates a `profiles` row for every new auth user
3. **Create your admin account:** *Authentication → Users → Add user*
   (email + password), then in SQL Editor:
   ```sql
   update public.profiles set role = 'admin' where id = '<your-user-uuid>';
   ```
4. **Set env vars** (see `.env.example` → copy to `.env.local`):
   - `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` — *Project Settings → API*
   - `SUPABASE_SERVICE_ROLE_KEY` — server-only; needed for the "invite client"
     button in `/admin`. Never expose it client-side.
   - `NEXT_PUBLIC_SITE_URL` — your canonical URL
5. Restart the dev server. `/login` now works; sign in and you land on `/admin`.

> **Security note:** never store hosting passwords/credentials in the database.
> The `hosting_notes` field is for reference only — keep secrets in a password
> manager.

### Running a project in /admin

1. **/admin → New project** — set title, vertical, status, description,
   demo link, live link, hosting provider/domain/notes, price, payment status,
   delivery date.
2. **Client** — pick an existing client or *"+ Invite a new client"*
   (sends a Supabase invite email; requires the service role key). The client
   signs in at `/login` and sees only their own projects.
3. **Timeline** — post updates; the client sees them instantly in `/portal`.
4. **Deliverables** — add label + URL, tick complete; clients get a checklist
   with view/download links.
5. **Assets** — upload screenshots/files to the `project-assets` bucket.
6. **Copy client portal link** — one click, send it on WhatsApp.

Clients in `/portal` get: status progress bar across the six stages, prominent
**View demo / View live site** buttons (render only when set), the deliverables
checklist, the update timeline, and one-click **Approve / Request changes**
(both write to the timeline).

---

## Deploying to Vercel

1. Push this repo to GitHub.
2. [vercel.com/new](https://vercel.com/new) → **Import** the repo. Framework
   auto-detects as Next.js — no build settings needed.
3. **Environment variables** (Project → Settings → Environment Variables):
   ```
   NEXT_PUBLIC_SUPABASE_URL=…
   NEXT_PUBLIC_SUPABASE_ANON_KEY=…
   SUPABASE_SERVICE_ROLE_KEY=…          (server only — fine on Vercel)
   NEXT_PUBLIC_SITE_URL=https://yourdomain.com
   NEXT_PUBLIC_WHATSAPP_NUMBER=9198XXXXXXXX
   NEXT_PUBLIC_CONTACT_EMAIL=hello@yourdomain.com
   ```
   (You can deploy with none of these — the marketing site works standalone.)
4. **Custom domain:** Project → Settings → Domains → add your domain and point
   DNS at Vercel.
5. Every `git push` to the production branch auto-deploys. Preview deploys are
   created for every branch — perfect as client **demo links**.
6. After going live, update Supabase *Authentication → URL Configuration* →
   Site URL to your domain so magic links/invites redirect correctly.

---

## Project map

```
app/
  (marketing)/        /  /services  /work  /about  /process  /pricing  /contact
  (auth)/login        Supabase auth (password or magic link), role-routed
  (app)/portal        Client portal (role: client)
  (app)/admin         Admin console (role: admin) + /admin/projects/* + /admin/inquiries
  api/contact         Contact form → inquiries table (graceful fallback without Supabase)
components/
  three/              Hero3D (dynamic, ssr:false) + HeroScene (R3F)
  motion/             SmoothScroll (Lenis), Reveal (GSAP), Cursor, Magnetic, TiltCard
  platform/           Portal & admin UI
content/              Editable copy (see table above)
lib/                  Supabase clients, types, auth gate
supabase/schema.sql   Full database schema + RLS + storage bucket
middleware.ts         Session refresh + /portal & /admin auth guard
```

## Accessibility & performance

- `prefers-reduced-motion` disables Lenis, GSAP reveals, the custom cursor,
  magnetic/tilt effects, and swaps the 3D hero for a static poster.
- The hero canvas never server-renders and never ships to phones — mobile gets
  a pure-CSS gradient orb.
- Semantic HTML, labelled forms, keyboard-visible focus rings, skip-friendly
  structure, capped device-pixel-ratio on the canvas, code-split three.js.
