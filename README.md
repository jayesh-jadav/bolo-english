# Bolo English 🇮🇳 → 🌐

**Professional English for working professionals and software engineers** — explained in **Gujarati** and **Hindi**.

For people who understand English but want to *speak fluently, write professionally and stop making grammar mistakes* — for meetings, interviews, client calls and daily office communication.

## Features

- **AI Interview Simulator** — role-specific mock interviews (Frontend/React, AI/ML, Backend, Behavioural). The AI interviews you one question at a time, then gives a scorecard (communication, structure, technical, confidence) and a model answer.
- **Role-play with feedback** — practise real situations (standup, client meeting, HR round, and more) end-to-end. Each finishes with a scorecard: fluency, grammar, relevance, tips and a rewrite of a weak sentence.
- **AI Coach** — paste any English sentence, get a structured correction (fix → why → new word → practice question). Every mistake is tagged, so an **error radar** shows your recurring weak spots.
- **Writing Assistant** — paste an email/Slack message and get a natural, professional rewrite in a chosen tone (concise / formal / friendly), with notes on what improved.
- **Lessons & quizzes** — professional topics (office comms, meetings, interviews, email, presentations, tech English), adaptive to your level.
- **Speaking practice** — read-aloud with pronunciation, fluency and confidence scores.
- **Vocabulary builder** — save words anywhere; Leitner spaced repetition moves them into long-term memory.
- **Gamification** — XP, ranks, day streak (with streak freezes), daily goal and badges.
- **Bilingual UI** — toggle ગુજરાતી / हिंदी; the whole interface switches. Light/dark themes.

## Proficiency ladder

Learners are placed on a CEFR-style professional ladder: **Foundation (A1) → Elementary (A2) → Conversational (B1) → Professional (B2) → Advanced (C1) → Fluent (C2)**. The adaptive engine moves you up/down automatically.

## Tech stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · [Google Gemini](https://ai.google.dev) (Flash models)

## Getting started

```bash
npm install
npm run dev
# open http://localhost:3000
```

Lessons, quizzes, speaking scores and audio work with no setup (static fallback content).

### Enable the AI features

The AI Coach, interview simulator, role-play, writing assistant and lesson generation use the Gemini API:

```bash
# in .env.local
GEMINI_API_KEY=your-key-here
```

Get a key at [ai.google.dev](https://ai.google.dev). Without a key, AI features show a friendly "not set up yet" message and lessons fall back to built-in content.

## Project structure

```
app/
  page.tsx                       # dashboard
  interview/[track]/page.tsx     # AI interview simulator
  scenarios/[category]/page.tsx  # role-play with scorecard
  coach/page.tsx                 # AI grammar coach + error radar
  write/page.tsx                 # writing assistant
  api/*/route.ts                 # Gemini route handlers
components/                      # NavBar, contexts, skill + UI components
lib/
  levels.ts        # professional CEFR ladder
  skill.ts         # adaptive engine
  gamification.ts  # XP, streak, freezes, badges
  interview.ts     # interview tracks
  scenarios.ts     # role-play scenarios
  corrections.ts   # coach error memory / radar
  vocab.ts         # spaced repetition
  i18n.ts          # Gujarati + Hindi UI strings
```

## License

MIT
