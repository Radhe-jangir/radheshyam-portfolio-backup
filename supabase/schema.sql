-- =====================================================================
-- Radheshyam Suthar (Radhe) Portfolio — Supabase Schema
-- Run this SQL inside your Supabase SQL Editor when connecting Supabase.
-- =====================================================================

-- 1. Single-row JSONB site document for atomic full-site CMS updates,
--    backup/restore, appearance, SEO, navigation, and section ordering.
create table if not exists public.portfolio_site (
  id text primary key default 'primary',
  data jsonb not null,
  updated_at timestamptz not null default now()
);

-- 2. Contact form submissions (private — readable only by service role / admin)
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  subject text default '',
  message text not null,
  read boolean not null default false,
  created_at timestamptz not null default now()
);

-- 3. Privacy-friendly page visit analytics (daily aggregate)
create table if not exists public.visit_stats (
  visit_date date primary key,
  count integer not null default 0
);

-- 4. Enable Row Level Security (RLS)
alter table public.portfolio_site enable row level security;
alter table public.contact_messages enable row level security;
alter table public.visit_stats enable row level security;

-- Public read access to the published site config (server API strips private messages)
drop policy if exists "Allow service role full access on portfolio_site" on public.portfolio_site;
create policy "Allow service role full access on portfolio_site"
  on public.portfolio_site for all
  using (auth.role() = 'service_role')
  with check (auth.role() = 'service_role');

drop policy if exists "Allow service role full access on contact_messages" on public.contact_messages;
create policy "Allow service role full access on contact_messages"
  on public.contact_messages for all
  using (auth.role() = 'service_role')
  with check (auth.role() = 'service_role');

drop policy if exists "Allow service role full access on visit_stats" on public.visit_stats;
create policy "Allow service role full access on visit_stats"
  on public.visit_stats for all
  using (auth.role() = 'service_role')
  with check (auth.role() = 'service_role');

-- 5. Storage bucket for profile photos, project screenshots, resumes & certificates
insert into storage.buckets (id, name, public)
values ('portfolio-assets', 'portfolio-assets', true)
on conflict (id) do nothing;
