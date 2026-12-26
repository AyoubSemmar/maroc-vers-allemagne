-- ============================================================
-- Admin panel: affiliate accounts, and earnings per affiliate.
-- Run once in the Supabase SQL editor. Safe to re-run.
-- Only adds one table and one empty column on finance_entries.
-- Readable by the server (service role) only. The password column
-- holds encrypted text (lib/admin/affiliates.ts), never the password.
-- ============================================================

create table if not exists public.affiliate_accounts (
  id          uuid        primary key default gen_random_uuid(),
  name        text        not null check (length(name) between 1 and 120),
  network     text        check (network is null or length(network) <= 120),
  website     text        check (website is null or length(website) <= 500),
  status      text        not null default 'todo' check (status in ('todo','applied','active','refused','closed')),
  login       text        check (login is null or length(login) <= 300),
  secret      text        check (secret is null or length(secret) <= 2000),
  pays        text        check (pays is null or length(pays) <= 300),
  note        text        check (note is null or length(note) <= 1000),
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
create unique index if not exists affiliate_accounts_name on public.affiliate_accounts (lower(name), lower(coalesce(network, '')));

alter table public.affiliate_accounts enable row level security;
revoke all on public.affiliate_accounts from anon, authenticated;
grant select, insert, update, delete on public.affiliate_accounts to service_role;

-- A payment keeps its place in "Expenses and gains" when its affiliate is deleted.
alter table public.finance_entries
  add column if not exists affiliate_id uuid references public.affiliate_accounts(id) on delete set null;
create index if not exists finance_entries_affiliate on public.finance_entries (affiliate_id) where affiliate_id is not null;

notify pgrst, 'reload schema';
