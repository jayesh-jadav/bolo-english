# Bolo English — Feature Catalogue

**Positioning:** AI-powered professional English for working professionals & software engineers (fluent speaking, professional writing, interview prep) — explained in Gujarati & Hindi.

## At a glance

| Metric | Count |
|---|---|
| User-facing modules | **13** |
| AI-powered endpoints | **8** (5 added in the professional pivot) |
| Interview tracks | **4** |
| Role-play scenarios | **8** |
| Lesson topics (professional) | **6** |
| Proficiency levels (CEFR ladder) | **6** |
| Achievement badges | **7** |
| Languages (UI + explanations) | **2** (ગુજરાતી / हिंदी) + English content |
| Themes | Light + Dark |

---

## 1. Practice modules

| # | Feature | Route | What it does | AI |
|---|---|---|---|---|
| 1 | **Dashboard** | `/` | Streak, daily-goal ring, XP/rank, weekly activity, weak/strong topics, badges, module launcher | — |
| 2 | **Daily Challenge** | `/daily` | One bite-sized quiz on your weakest topic — the streak driver | — |
| 3 | **Interview Simulator** ⭐ | `/interview` | Role-specific mock interviews → **scorecard + model answers** | ✅ |
| 4 | **AI Coach** | `/coach` | Fix a sentence → why → new word → practice, with **error radar** of recurring mistakes | ✅ |
| 5 | **Writing Assistant** ⭐ | `/write` | Rewrite email/Slack into professional English, pick tone, see what changed | ✅ |
| 6 | **Role-play Scenarios** | `/scenarios` | Real situations end-to-end → **scorecard + rewrite** at the end | ✅ |
| 7 | **Lessons** | `/learn` | Adaptive flashcards across 4 skills (read/listen/speak/write) per topic | ✅ |
| 8 | **Quizzes** | `/quiz/[topic]` | Multiple-choice, auto level up/down | ✅ |
| 9 | **Speaking Practice** | `/speaking` | Read-aloud with pronunciation / fluency / confidence scores | — |
| 10 | **Vocabulary Builder** | `/vocab` | Save words anywhere; Leitner spaced repetition | — |
| 11 | **Ask Tutor** | `/tutor` | Free-form Q&A in your language | ✅ |
| 12 | **Progress** | `/progress` | Accuracy, mastery, vocab growth, rank, badges | — |
| 13 | **Onboarding** | `/start` | Professional placement quiz + goal + daily time → starting stage | — |

⭐ = new hero feature in the professional pivot.

## 2. AI capabilities (8 endpoints)

| Endpoint | Purpose | New |
|---|---|---|
| `/api/tutor` | Streaming Q&A in Gujarati/Hindi | |
| `/api/coach` | Structured grammar correction + error tag | |
| `/api/lesson` | Generate level-appropriate lesson cards | |
| `/api/scenario` | Streaming in-character role-play | |
| `/api/scenario-review` | Role-play scorecard (fluency/grammar/relevance + rewrite) | ✅ |
| `/api/interview` | Streaming role-specific interviewer | ✅ |
| `/api/interview-review` | Interview scorecard (communication/structure/technical/confidence + model answer) | ✅ |
| `/api/write` | Professional message rewrite by tone | ✅ |

All use Google Gemini Flash with a **model-fallback chain** (retries next model on 429 / transient 5xx) and a static fallback where possible.

## 3. Learning engine

- **Adaptive CEFR ladder** (6 stages): Foundation A1 → Elementary A2 → Conversational B1 → Professional B2 → Advanced C1 → Fluent C2. Auto-promote at ≥80% / demote at ≤40% over the last 5 quizzes.
- **Pace-sized lessons** — fast learners get more cards, careful learners fewer with more repetition.
- **Correction memory + error radar** — every coach fix is tagged and stored; recurring weak spots surface as chips.
- **Spaced repetition** — Leitner boxes 1–5, intervals `[1,2,4,8,16]` days.

## 4. Gamification & retention

- **XP** per activity, **7-tier rank** ladder (Beginner → Master)
- **Day streak** with **streak freezes** (start 2, earn 1 per 7-day milestone, auto-spent to survive one missed day)
- **Daily goal** from onboarding time
- **7 badges** (first XP, streaks 3/7/30, XP 500/2000, 25 words)

## 5. Platform

- **Bilingual UI** (ગુજરાતી / हिंदी) — full interface + all AI explanations
- **Light / dark theme** (no-flash, system-aware)
- **Claymorphism design system** (Tailwind v4), reduced-motion aware, mobile-first
- **SEO baseline** — per-page metadata, sitemap, robots, OG images, JSON-LD (repositioned to professionals)
- **API rate limiting** — in-memory per-IP limiter on all AI routes
- **Zero-login** — instant start, all state in localStorage

---

## What's new in the professional pivot

Reworked from a child/beginner literacy app (ABC → Class-1 grades, greetings/numbers/colors) into a professional platform:

1. **Professional CEFR level ladder** (replaced the kindergarten grade ladder)
2. **Professional onboarding** (comfort speaking/writing work English → stage; dropped "child/teen/adult")
3. **Adult-professional AI prompts** (coach + tutor no longer treat users as beginners)
4. **Professional lesson content** — 6 workplace topics (office comms, meetings, interviews, email, presentations, tech English)
5. **Scenario scorecards** — role-play now gives real feedback, not just XP
6. **Interview Simulator** — 4 tracks (Frontend/React, AI/ML, Backend, Behavioural) + scorecard + model answers
7. **Writing Assistant** — email/Slack rewrite with tone control
8. **Coach correction memory + error radar**
9. **Streak freeze** retention mechanic
10. **API rate limiting** (quota-abuse protection)
11. **Repositioned SEO + README** (professionals + Gemini; was "beginners + Claude")

Plus a resilience fix: AI routes now retry the model fallback chain on transient `503` (was giving up → 502).

## Deferred (not yet built)

- Real phoneme-level **pronunciation** engine (current speaking scorer is Web-Speech word-match)
- **Accounts + cloud sync** (schema drafted in `docs/DATABASE.sql`, not wired up)
- Variable **daily task** rotation (speak/write/roleplay)
- Dedicated **professional theme** skin
- Shared-store rate limiter + auth for production scale
