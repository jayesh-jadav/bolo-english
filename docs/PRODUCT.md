# Bolo English — Product & Architecture

An AI-powered **professional English** system for working professionals and
software engineers who speak Gujarati / Hindi. The goal is daily engagement and
real improvement in speaking, professional writing, grammar and interview
confidence — not a one-off grammar chatbot. Everything is explained in the
learner's native language; English content stays in English.

## 1. Product architecture (modules & why they exist)

| Module | Route | Why it exists |
|---|---|---|
| **Dashboard** | `/` | One glance at streak, daily goal, XP/rank and what to do next. The home that pulls users back daily. |
| **Daily Challenge** | `/daily` | A single bite-sized task → the main streak driver and reason to open the app. |
| **Interview Simulator** | `/interview` | Role-specific mock interviews (Frontend/React, AI/ML, Backend, Behavioural) → scorecard + model answers. The hero feature for interview prep. |
| **AI Coach** | `/coach` | Structured grammar correction (fix → explain → new word → practice) + an **error radar** of your recurring mistakes. |
| **Writing Assistant** | `/write` | Rewrite work emails / Slack into professional English by tone, with notes on what changed. |
| **Role-play Scenarios** | `/scenarios` | Practise whole real situations end-to-end, then get a **scorecard** (fluency/grammar/relevance) + a rewrite. |
| **Lessons** | `/learn` | Adaptive flashcards in 4 skills (read/listen/speak/write) + quizzes, per topic. |
| **Speaking Practice** | `/speaking` | Read-aloud with pronunciation / fluency / confidence scoring. |
| **Vocabulary Builder** | `/vocab` | Save words anywhere; Leitner spaced repetition moves them into long-term memory. |
| **Ask Tutor** | `/tutor` | Free-form Q&A in the native language for anything else. |
| **Progress** | `/progress` | Accuracy, per-topic mastery, vocab growth, rank, badges, recommendations. |
| **Achievements** | within dashboard / progress | Badges for streaks, XP and words — visible reward for habit. |
| **Onboarding** | `/start` | Placement quiz + name/goal/time → a personalised starting stage and daily goal. |

## 2. Onboarding → personalised roadmap (`/start`, `lib/placement.ts`, `lib/learner.ts`)
Collects **age band, reading ability, speaking ability** (→ starting *stage*),
then **name, goal, daily minutes**. The placement maps to one of six stages
(`prekg → fluent`); daily minutes set the daily XP goal (`minutes × 6`); the goal
personalises which modules the dashboard highlights.

## 3. Dashboard (`app/page.tsx`)
Greeting by name · daily-goal ring (XP today / goal) · streak · XP + rank ·
weekly activity bars · module launcher · weak/strong topics · earned badges.

## 4. Adaptive engine (`lib/skill.ts`)
Per-category level auto-promotes at ≥80% avg accuracy and demotes at ≤40%, over
a rolling window of the last 5 quizzes. Overall **pace** (careful/steady/fast)
sizes each lesson (`adaptiveCount`). `getRecommendation` surfaces the weakest
topic. This is what makes every learner progress on their own track.

## 5. Gamification (`lib/gamification.ts`)
- **XP**: quiz = 4×correct (+10 perfect); coach check = 6; speaking = 4-12 by score; vocab review = 3; daily = quiz XP + 20 bonus.
- **Rank**: XP tiers Beginner → Master, with progress to next.
- **Streak**: consecutive active days (local calendar), continues if yesterday, resets if a day is missed; longest tracked.
- **Daily goal**: XP target per day from onboarding time.
- **Badges**: first XP, streak 3/7/30, XP 500/2000, 25 words. Unlocks surface immediately for celebration.

## 6. Speaking scoring (`lib/speaking.ts`)
All client-side off the browser recognition transcript (zero AI cost):
```
pronunciation = recognised target words / target words × 100
fluency       = 100 − |wordsPerSecond − 2| × 45        (clamped 0-100)
confidence    = coverage × 60 + (pronunciation/100) × 40
overall       = 0.5·pronunciation + 0.25·fluency + 0.25·confidence
```

## 7. Vocabulary — spaced repetition (`lib/vocab.ts`)
Leitner boxes 1-5; correct review promotes a box, wrong resets to 1. Review
intervals (days): `[1, 2, 4, 8, 16]`. Due cards resurface weakest-first.

## 8. Technical architecture
- **Frontend**: Next.js 16 (App Router) · React 19 · TypeScript · Tailwind v4 (claymorphism design system in `globals.css`).
- **State**: React Context for language/stage; per-feature localStorage modules in `lib/*` (single source of truth each). No global store needed.
- **AI**: Gemini Flash via route handlers (`app/api/*`) — streaming for chat (tutor, scenario), JSON `responseSchema` for structured output (lesson, coach). Model fallback chain on rate-limit.
- **Persistence today**: localStorage (anonymous, zero-login, instant). **Tomorrow**: Supabase/Postgres per `docs/DATABASE.sql` (every key maps to a table) + auth for cross-device sync and leaderboards.
- **Folder structure**:
  ```
  app/            routes (pages + api route handlers)
  components/     UI + skill cards + contexts
  lib/            domain logic: skill, gamification, learner, vocab,
                  scenarios, daily, speaking, placement, levels, i18n, tts
  docs/           schema, prompt library, this document
  ```

## 9. MVP roadmap
**Phase 1 — professional platform** ✅ shipped here
Professional CEFR ladder + onboarding, dashboard, daily challenge, gamification
(XP/rank/streak + streak-freeze/goal/badges), AI coach with error radar,
interview simulator (+ scorecard & model answers), writing assistant, role-play
scenarios with scorecards, vocabulary builder, speaking scores, progress,
professional lesson content, API rate limiting.

**Phase 2 (60 days) — accounts & depth**
Supabase auth + sync (migrate localStorage → Postgres), coach "remembers past
mistakes" (`corrections` table), grammar mini-lessons per weak tag, interview
question bank, weekly leaderboard.

**Phase 3 (90 days) — scale & retention**
Push/streak reminders (PWA), cloud speaking evaluation for richer feedback,
social/friends leaderboard, native mobile shell, content authoring for more
topics and stages, paid tier (unlimited AI, certificates).
