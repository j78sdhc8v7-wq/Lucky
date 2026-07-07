-- ═══════════════════════════════════════════════════════════════════════════
-- FORGE STUDIO — client platform schema
-- Run this whole file in Supabase → SQL Editor (one shot, idempotent-ish).
-- Then create nothing else by hand: the storage bucket is created below too.
-- ═══════════════════════════════════════════════════════════════════════════

-- ── Types ────────────────────────────────────────────────────────────────────
do $$ begin
  create type public.user_role as enum ('admin', 'client');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.project_status as enum
    ('discovery', 'design', 'development', 'review', 'delivered', 'maintenance');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.payment_status as enum ('pending', 'partial', 'paid');
exception when duplicate_object then null; end $$;

-- ── Tables ───────────────────────────────────────────────────────────────────
create table if not exists public.profiles (
  id         uuid primary key references auth.users (id) on delete cascade,
  full_name  text,
  role       public.user_role not null default 'client',
  company    text,
  created_at timestamptz not null default now()
);

create table if not exists public.projects (
  id               uuid primary key default gen_random_uuid(),
  client_id        uuid references public.profiles (id) on delete set null,
  title            text not null,
  vertical         text,
  status           public.project_status not null default 'discovery',
  description      text,
  demo_link        text,
  live_link        text,
  hosting_provider text,
  hosting_domain   text,
  -- Reference notes ONLY. Never store passwords/credentials here —
  -- keep secrets in a password manager.
  hosting_notes    text,
  price            numeric(12, 2),
  payment_status   public.payment_status not null default 'pending',
  delivery_date    date,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);

create table if not exists public.project_updates (
  id         uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects (id) on delete cascade,
  author_id  uuid references public.profiles (id) on delete set null,
  message    text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.deliverables (
  id          uuid primary key default gen_random_uuid(),
  project_id  uuid not null references public.projects (id) on delete cascade,
  label       text not null,
  url         text,
  is_complete boolean not null default false
);

create table if not exists public.inquiries (
  id         uuid primary key default gen_random_uuid(),
  name       text not null,
  company    text,
  service    text,
  budget     text,
  message    text not null,
  created_at timestamptz not null default now()
);

create index if not exists projects_client_id_idx on public.projects (client_id);
create index if not exists project_updates_project_id_idx on public.project_updates (project_id);
create index if not exists deliverables_project_id_idx on public.deliverables (project_id);

-- ── Profile auto-creation on signup/invite ──────────────────────────────────
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, company, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    new.raw_user_meta_data ->> 'company',
    coalesce((new.raw_user_meta_data ->> 'role')::public.user_role, 'client')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ── Helper: is the current user an admin? (security definer avoids RLS
--    recursion when policies on profiles reference profiles) ─────────────────
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

-- ── Row Level Security ───────────────────────────────────────────────────────
alter table public.profiles        enable row level security;
alter table public.projects        enable row level security;
alter table public.project_updates enable row level security;
alter table public.deliverables    enable row level security;
alter table public.inquiries       enable row level security;

-- profiles: users read their own row; admins read/write everything
drop policy if exists "profiles_select_own"  on public.profiles;
drop policy if exists "profiles_admin_all"   on public.profiles;
create policy "profiles_select_own" on public.profiles
  for select using (id = auth.uid());
create policy "profiles_admin_all" on public.profiles
  for all using (public.is_admin()) with check (public.is_admin());

-- projects: admins everything; clients read only their own projects
drop policy if exists "projects_admin_all"    on public.projects;
drop policy if exists "projects_client_read"  on public.projects;
create policy "projects_admin_all" on public.projects
  for all using (public.is_admin()) with check (public.is_admin());
create policy "projects_client_read" on public.projects
  for select using (client_id = auth.uid());

-- project_updates: admins everything; clients read updates on their projects
-- and may insert their own messages (approve / request changes)
drop policy if exists "updates_admin_all"     on public.project_updates;
drop policy if exists "updates_client_read"   on public.project_updates;
drop policy if exists "updates_client_insert" on public.project_updates;
create policy "updates_admin_all" on public.project_updates
  for all using (public.is_admin()) with check (public.is_admin());
create policy "updates_client_read" on public.project_updates
  for select using (
    exists (
      select 1 from public.projects p
      where p.id = project_id and p.client_id = auth.uid()
    )
  );
create policy "updates_client_insert" on public.project_updates
  for insert with check (
    author_id = auth.uid()
    and exists (
      select 1 from public.projects p
      where p.id = project_id and p.client_id = auth.uid()
    )
  );

-- deliverables: admins everything; clients read deliverables on their projects
drop policy if exists "deliverables_admin_all"   on public.deliverables;
drop policy if exists "deliverables_client_read" on public.deliverables;
create policy "deliverables_admin_all" on public.deliverables
  for all using (public.is_admin()) with check (public.is_admin());
create policy "deliverables_client_read" on public.deliverables
  for select using (
    exists (
      select 1 from public.projects p
      where p.id = project_id and p.client_id = auth.uid()
    )
  );

-- inquiries: anyone (anon) may insert from the contact form; only admins read
drop policy if exists "inquiries_anon_insert" on public.inquiries;
drop policy if exists "inquiries_admin_read"  on public.inquiries;
drop policy if exists "inquiries_admin_all"   on public.inquiries;
create policy "inquiries_anon_insert" on public.inquiries
  for insert to anon, authenticated with check (true);
create policy "inquiries_admin_all" on public.inquiries
  for all using (public.is_admin()) with check (public.is_admin());

-- ── Storage: project-assets bucket ──────────────────────────────────────────
insert into storage.buckets (id, name, public)
values ('project-assets', 'project-assets', false)
on conflict (id) do nothing;

-- admins manage assets; any signed-in user can read (clients need their files)
drop policy if exists "assets_admin_write"  on storage.objects;
drop policy if exists "assets_admin_update" on storage.objects;
drop policy if exists "assets_admin_delete" on storage.objects;
drop policy if exists "assets_auth_read"    on storage.objects;
create policy "assets_admin_write" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'project-assets' and public.is_admin());
create policy "assets_admin_update" on storage.objects
  for update to authenticated
  using (bucket_id = 'project-assets' and public.is_admin());
create policy "assets_admin_delete" on storage.objects
  for delete to authenticated
  using (bucket_id = 'project-assets' and public.is_admin());
create policy "assets_auth_read" on storage.objects
  for select to authenticated
  using (bucket_id = 'project-assets');

-- ═══════════════════════════════════════════════════════════════════════════
-- AFTER RUNNING THIS FILE:
-- 1. Create your own account: Authentication → Users → Add user (email+pass).
-- 2. Promote yourself to admin:
--      update public.profiles set role = 'admin' where id = '<your-user-uuid>';
-- 3. Invite clients from /admin (requires SUPABASE_SERVICE_ROLE_KEY) or from
--    the Supabase dashboard.
-- ═══════════════════════════════════════════════════════════════════════════
