-- Waiting times at German embassies, reported by visitors of
-- /tools/visa-waiting-times. Only numbers and list values are stored: no
-- names, no e-mail, no IP address and no exact dates.
-- Read and written only by the server (service role). Safe to run twice.

create table if not exists public.visa_wait_reports (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  country text not null check (country ~ '^[A-Z]{2}$'),
  mission text not null check (char_length(mission) between 2 and 40),
  visa text not null check (visa in ('work', 'ausbildung', 'study', 'family', 'chancenkarte', 'other')),
  -- First day of the month in which the appointment took place.
  month date not null,
  weeks_appointment smallint not null check (weeks_appointment between 0 and 260),
  weeks_decision smallint check (weeks_decision between 0 and 260),
  hidden boolean not null default false
);
create index if not exists visa_wait_reports_month on public.visa_wait_reports (month desc) where not hidden;

alter table public.visa_wait_reports enable row level security;
revoke all on public.visa_wait_reports from public, anon, authenticated;
grant select, insert, update, delete on public.visa_wait_reports to service_role;
