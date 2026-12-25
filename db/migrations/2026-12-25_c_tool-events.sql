-- Tool use and partner clicks, stored next to the page views (no cookies, no
-- names, no entered values). Written only by /api/track with the service role.
--   tool_use       path = tool page                 first input on a tool page
--   next_step      path = tool page, term = target  link followed from a tool
--   partner_click  path = page,      term = host    click on a partner link
-- Safe to run twice.

alter table public.analytics_events drop constraint if exists analytics_events_type_check;
alter table public.analytics_events add constraint analytics_events_type_check
  check (type in ('pageview', 'search', 'tool_use', 'next_step', 'partner_click')) not valid;

-- One row per page and target. For tool pages also the page views, so that the
-- share of visitors who really use a tool can be shown.
create or replace function public.analytics_tools(p_days int default 30)
returns table(kind text, page text, target text, events bigint)
language sql stable set search_path = '' as $$
  select type, path, case when type = 'pageview' then null else term end, count(*)
  from public.analytics_events
  where created_at > now() - make_interval(days => p_days)
    and (type in ('tool_use', 'next_step', 'partner_click') or (type = 'pageview' and path like '/tools/%'))
  group by 1, 2, 3
  order by 4 desc
  limit 1000;
$$;
revoke all on function public.analytics_tools(int) from public, anon, authenticated;
grant execute on function public.analytics_tools(int) to service_role;
