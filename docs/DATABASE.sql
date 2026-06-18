-- ============================================================================
-- Bolo English — production PostgreSQL schema (Supabase-ready)
-- ============================================================================
-- The shipping app persists everything in the browser (localStorage) so it
-- works with zero backend and zero login. This schema is the migration target
-- for accounts + cross-device sync. Each localStorage key maps to a table:
--
--   bolo-learner-v1  -> learners
--   bolo-skill-v2    -> category_progress
--   bolo-game-v1     -> game_state + xp_days + user_badges
--   bolo-vocab-v1    -> vocab_cards
--   bolo-daily-v1    -> daily_completions
--   bolo-score-*     -> quiz_attempts (best score is max(score))
--
-- Conventions: UUID PKs, created_at/updated_at on every row, soft references
-- to auth.users (Supabase). Enable Row Level Security so a user only sees
-- their own rows.
-- ============================================================================

create extension if not exists "pgcrypto";

-- ── Identity & intent ───────────────────────────────────────────────────────
create type goal_t       as enum ('speak', 'work', 'travel', 'school', 'exam');
create type native_lang_t as enum ('gu', 'hi');
create type stage_t      as enum ('prekg', 'jrkg', 'srkg', 'class1', 'everyday', 'fluent');
create type pace_t       as enum ('careful', 'steady', 'fast');

create table learners (
  id            uuid primary key default gen_random_uuid(),
  auth_user_id  uuid unique references auth.users (id) on delete cascade,
  name          text         not null default '',
  native_lang   native_lang_t not null default 'gu',
  goal          goal_t,
  daily_minutes smallint     not null default 10 check (daily_minutes between 1 and 240),
  start_stage   stage_t      not null default 'prekg',
  onboarded     boolean      not null default false,
  created_at    timestamptz  not null default now(),
  updated_at    timestamptz  not null default now()
);

-- ── Content (mirrors lib/lessons + AI-generated sets) ───────────────────────
create table categories (
  slug   text primary key,
  icon   text not null,
  title  jsonb not null               -- { en, gu, hi }
);

create table lesson_cards (
  id          uuid primary key default gen_random_uuid(),
  category    text not null references categories (slug) on delete cascade,
  stage       stage_t not null,
  en          text not null,
  gu          text not null,
  hi          text not null,
  say_gu      text not null default '',
  say_hi      text not null default '',
  example     text,
  source      text not null default 'ai',  -- 'static' | 'ai'
  created_at  timestamptz not null default now()
);
create index on lesson_cards (category, stage);

-- ── Adaptive skill model (lib/skill.ts) ─────────────────────────────────────
create table category_progress (
  learner_id  uuid not null references learners (id) on delete cascade,
  category    text not null references categories (slug) on delete cascade,
  level       stage_t not null default 'prekg',
  attempts    int  not null default 0,
  recent      int[] not null default '{}',   -- last accuracies, capped at 5
  mastered    stage_t[] not null default '{}',
  updated_at  timestamptz not null default now(),
  primary key (learner_id, category)
);

create table quiz_attempts (
  id          uuid primary key default gen_random_uuid(),
  learner_id  uuid not null references learners (id) on delete cascade,
  category    text not null references categories (slug) on delete cascade,
  stage       stage_t not null,
  correct     int not null,
  total       int not null,
  accuracy    int generated always as (case when total > 0 then round(100.0 * correct / total) else 0 end) stored,
  taken_at    timestamptz not null default now()
);
create index on quiz_attempts (learner_id, category, taken_at desc);

-- ── Gamification (lib/gamification.ts) ──────────────────────────────────────
create table game_state (
  learner_id     uuid primary key references learners (id) on delete cascade,
  xp             int  not null default 0,
  streak         int  not null default 0,
  longest_streak int  not null default 0,
  last_day       date,
  updated_at     timestamptz not null default now()
);

-- one row per active day → drives the weekly chart + daily goal
create table xp_days (
  learner_id  uuid not null references learners (id) on delete cascade,
  day         date not null,
  xp          int  not null default 0,
  primary key (learner_id, day)
);

create table badges (
  id     text primary key,           -- 'streak-7', 'xp-500', …
  emoji  text not null,
  title  jsonb not null,             -- { en, gu, hi }
  descr  jsonb not null
);

create table user_badges (
  learner_id  uuid not null references learners (id) on delete cascade,
  badge_id    text not null references badges (id) on delete cascade,
  earned_at   timestamptz not null default now(),
  primary key (learner_id, badge_id)
);

-- ── Vocabulary builder, Leitner spaced repetition (lib/vocab.ts) ────────────
create table vocab_cards (
  id          uuid primary key default gen_random_uuid(),
  learner_id  uuid not null references learners (id) on delete cascade,
  en          text not null,
  gu          text not null,
  hi          text not null,
  say_gu      text not null default '',
  say_hi      text not null default '',
  box         smallint not null default 1 check (box between 1 and 5),
  due         date not null default current_date,
  added       date not null default current_date,
  unique (learner_id, en)
);
create index on vocab_cards (learner_id, due);

-- ── Daily challenge (lib/daily.ts) ──────────────────────────────────────────
create table daily_completions (
  learner_id  uuid not null references learners (id) on delete cascade,
  day         date not null,
  xp_awarded  int  not null default 0,
  primary key (learner_id, day)
);

-- ── AI conversations (tutor + coach + scenario role-play) ───────────────────
create type convo_kind_t as enum ('tutor', 'coach', 'scenario');

create table conversations (
  id           uuid primary key default gen_random_uuid(),
  learner_id   uuid not null references learners (id) on delete cascade,
  kind         convo_kind_t not null,
  scenario_id  text,                    -- set when kind = 'scenario'
  created_at   timestamptz not null default now()
);

create table messages (
  id              uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references conversations (id) on delete cascade,
  role            text not null check (role in ('user', 'assistant')),
  content         text not null,
  created_at      timestamptz not null default now()
);
create index on messages (conversation_id, created_at);

-- mistakes the coach corrects — powers "remembers previous mistakes" + analytics
create table corrections (
  id           uuid primary key default gen_random_uuid(),
  learner_id   uuid not null references learners (id) on delete cascade,
  original     text not null,
  corrected    text not null,
  explanation  text not null,
  tag          text,                    -- e.g. 'past-tense', 'articles'
  created_at   timestamptz not null default now()
);
create index on corrections (learner_id, created_at desc);

-- ── Speaking reports (lib/speaking.ts) ──────────────────────────────────────
create table speaking_reports (
  id            uuid primary key default gen_random_uuid(),
  learner_id    uuid not null references learners (id) on delete cascade,
  target        text not null,
  heard         text not null,
  pronunciation smallint not null,
  fluency       smallint not null,
  confidence    smallint not null,
  overall       smallint not null,
  created_at    timestamptz not null default now()
);
create index on speaking_reports (learner_id, created_at desc);

-- ── Leaderboard (weekly XP) ─────────────────────────────────────────────────
-- A materialised view refreshed hourly keeps reads cheap.
create materialized view leaderboard_weekly as
select
  d.learner_id,
  l.name,
  sum(d.xp) as week_xp,
  rank() over (order by sum(d.xp) desc) as position
from xp_days d
join learners l on l.id = d.learner_id
where d.day >= current_date - interval '7 days'
group by d.learner_id, l.name;

-- ── Row Level Security (Supabase) ───────────────────────────────────────────
-- Apply to every per-learner table; example for game_state:
-- alter table game_state enable row level security;
-- create policy "own row" on game_state
--   using   (learner_id in (select id from learners where auth_user_id = auth.uid()))
--   with check (learner_id in (select id from learners where auth_user_id = auth.uid()));
