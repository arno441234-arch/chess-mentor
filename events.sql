-- Журнал действий ученика. Выполнить один раз в Supabase → SQL Editor.
create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  at timestamptz not null default now(),
  type text not null check (char_length(type) <= 40),
  data jsonb not null default '{}'::jsonb check (pg_column_size(data) < 8000)
);
create index if not exists events_user_at on public.events (user_id, at desc);

alter table public.events enable row level security;
drop policy if exists "events_insert_own" on public.events;
drop policy if exists "events_select_own" on public.events;
create policy "events_insert_own" on public.events for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "events_select_own" on public.events for select to authenticated using ((select auth.uid()) = user_id);

revoke all on public.events from anon;
grant select, insert on public.events to authenticated;
