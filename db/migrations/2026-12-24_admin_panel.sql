-- ============================================================
-- Admin panel: AI call log, daily student activity, money ledger.
-- Run once in the Supabase SQL editor. Safe to re-run.
-- Only adds things: no existing table, row or policy is changed.
-- All three tables are readable by the server (service role) only.
-- ============================================================

-- ── 1 ── every AI call the site makes (no prompt or answer text is stored)
create table if not exists public.ai_usage_log (
  id            bigint generated always as identity primary key,
  created_at    timestamptz not null default now(),
  user_id       uuid        references auth.users(id) on delete set null,
  feature       text        not null,
  provider      text        not null,
  model         text        not null,
  input_tokens  int         not null default 0,
  output_tokens int         not null default 0,
  cache_read_tokens  int    not null default 0,
  cache_write_tokens int    not null default 0,
  images        int         not null default 0,
  cost_usd      numeric(12,6) not null default 0,
  ok            boolean     not null default true,
  error         text,
  duration_ms   int
);
create index if not exists ai_usage_log_time on public.ai_usage_log (created_at desc);
create index if not exists ai_usage_log_user on public.ai_usage_log (user_id, created_at desc);

-- ── 2 ── one row per student, day and kind of learning activity
create table if not exists public.student_activity (
  user_id uuid not null references auth.users(id) on delete cascade,
  day     date not null,
  kind    text not null check (kind in ('lesson_done','lesson_test','exercise','vocab')),
  count   int  not null default 1,
  primary key (user_id, day, kind)
);
create index if not exists student_activity_day on public.student_activity (day);

-- ── 3 ── money in and out
create table if not exists public.finance_entries (
  id          uuid        primary key default gen_random_uuid(),
  kind        text        not null check (kind in ('income','expense')),
  title       text        not null check (length(title) between 1 and 200),
  category    text        not null check (length(category) between 1 and 60),
  amount      numeric(12,2) not null check (amount > 0),
  currency    text        not null default 'EUR' check (currency in ('EUR','USD','MAD')),
  rate_to_eur numeric(12,6) not null default 1 check (rate_to_eur > 0),
  entry_date  date        not null,
  repeat      text        not null default 'none' check (repeat in ('none','monthly','yearly')),
  ends_on     date,
  note        text        check (note is null or length(note) <= 1000),
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
create index if not exists finance_entries_date on public.finance_entries (entry_date desc);

-- ── 4 ── lock the tables: server only
alter table public.ai_usage_log     enable row level security;
alter table public.student_activity enable row level security;
alter table public.finance_entries  enable row level security;
revoke all on public.ai_usage_log, public.student_activity, public.finance_entries from anon, authenticated;
grant select, insert, update, delete on public.ai_usage_log, public.student_activity, public.finance_entries to service_role;

-- ── 5 ── record activity as it happens. If logging ever fails, the student's
--         own save still goes through.
create or replace function public.log_student_activity()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  begin
    insert into public.student_activity as a (user_id, day, kind, count)
    values (new.user_id, (now() at time zone 'utc')::date, tg_argv[0], 1)
    on conflict (user_id, day, kind) do update set count = a.count + 1;
  exception when others then
    null;
  end;
  return new;
end;
$$;
revoke all on function public.log_student_activity() from public, anon, authenticated;

drop trigger if exists log_activity_lesson_test on public.lesson_scores;
create trigger log_activity_lesson_test after insert or update on public.lesson_scores
  for each row execute function public.log_student_activity('lesson_test');

drop trigger if exists log_activity_lesson_done on public.user_progress;
create trigger log_activity_lesson_done after insert or update of completed_lessons on public.user_progress
  for each row execute function public.log_student_activity('lesson_done');

drop trigger if exists log_activity_exercise on public.assignment_submissions;
create trigger log_activity_exercise after insert or update of submitted_at on public.assignment_submissions
  for each row execute function public.log_student_activity('exercise');

drop trigger if exists log_activity_vocab on public.vocab_progress;
create trigger log_activity_vocab after insert or update on public.vocab_progress
  for each row execute function public.log_student_activity('vocab');

-- ── 6 ── start from what is already known (latest date of each item)
insert into public.student_activity (user_id, day, kind, count)
select user_id, (updated_at at time zone 'utc')::date, 'lesson_test', count(*) from public.lesson_scores group by 1, 2
union all
select user_id, (submitted_at at time zone 'utc')::date, 'exercise', count(*) from public.assignment_submissions group by 1, 2
union all
select user_id, (updated_at at time zone 'utc')::date, 'vocab', count(*) from public.vocab_progress group by 1, 2
union all
select user_id, (updated_at at time zone 'utc')::date, 'lesson_done', count(*) from public.user_progress
  where coalesce(array_length(completed_lessons, 1), 0) > 0 group by 1, 2
on conflict (user_id, day, kind) do nothing;

notify pgrst, 'reload schema';
