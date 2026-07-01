-- Bolo English — Supabase schema for cloud sync of learner progress.
--
-- Run this once in the Supabase project's SQL editor. The app stores each
-- learner's six localStorage "stores" as JSONB columns in a single row, keyed
-- to the authenticated user. Row-level security guarantees each user can only
-- read/write their own row.

create table if not exists public.user_state (
  user_id     uuid primary key references auth.users (id) on delete cascade,
  skill       jsonb,   -- lib/skill.ts        (levels, accuracy, mastery)
  game        jsonb,   -- lib/gamification.ts (xp, streak, freezes, badges)
  learner     jsonb,   -- lib/learner.ts      (name, goal, daily minutes)
  daily       jsonb,   -- lib/daily.ts        (daily-challenge completion)
  vocab       jsonb,   -- lib/vocab.ts        (saved words + SRS boxes)
  corrections jsonb,   -- lib/corrections.ts  (coach error memory)
  updated_at  timestamptz not null default now()
);

alter table public.user_state enable row level security;

drop policy if exists "user_state select own" on public.user_state;
create policy "user_state select own" on public.user_state
  for select using (auth.uid() = user_id);

drop policy if exists "user_state insert own" on public.user_state;
create policy "user_state insert own" on public.user_state
  for insert with check (auth.uid() = user_id);

drop policy if exists "user_state update own" on public.user_state;
create policy "user_state update own" on public.user_state
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Keep updated_at fresh on every update (fires on the upsert conflict path).
create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists user_state_touch on public.user_state;
create trigger user_state_touch
  before update on public.user_state
  for each row execute function public.touch_updated_at();
