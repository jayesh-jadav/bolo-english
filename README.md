# Bolo English 🇬🇧 → 🇮🇳

Learn English from zero — explained in **Gujarati** and **Hindi**. Built for absolute beginners whose native language is Gujarati or Hindi.

Lessons, quizzes, audio pronunciation, and an AI tutor that explains everything in your own language.

## Features

- **Lessons** — 6 categories (Greetings, Numbers, Colors, Family, Food, Daily Phrases), ~50 flashcards. Each card shows the English word, its meaning in Gujarati/Hindi script, how to pronounce it written in your script (e.g. `Thank you` → થેંક યુ / थैंक यू), and an example sentence.
- **Quizzes** — multiple-choice per category, instant feedback, best score saved per category.
- **Audio** — every English word is spoken aloud via the browser's Web Speech API (no server, free).
- **AI tutor** — chat in Gujarati or Hindi; ask about any English word, sentence, or grammar point. Streaming answers powered by the Claude API.
- **Bilingual UI** — toggle ગુજરાતી / हिंदी; the whole interface switches script. Choice is remembered.
- **Design** — claymorphism, mobile-first, accessible touch targets, reduced-motion aware.

## Tech stack

Next.js (App Router) · TypeScript · Tailwind CSS v4 · [Anthropic Claude API](https://platform.claude.com)

## Getting started

```bash
npm install
npm run dev
# open http://localhost:3000
```

Lessons, quizzes, and audio work with no setup.

### Enable the AI tutor

The tutor needs a Claude API key:

```bash
cp .env.local.example .env.local
# edit .env.local and set ANTHROPIC_API_KEY=sk-ant-...
```

Get a key at [platform.claude.com](https://platform.claude.com). Without a key, the tutor shows a friendly "not set up yet" message in Gujarati/Hindi; everything else still works.

## Project structure

```
app/
  page.tsx                  # home — category grid
  learn/[category]/page.tsx # flashcard lessons
  quiz/[category]/page.tsx  # multiple-choice quiz
  tutor/page.tsx            # AI tutor chat UI
  api/tutor/route.ts        # streaming Claude endpoint
components/                 # NavBar, SpeakButton, CategoryIcon, LanguageContext
lib/
  lessons.ts                # lesson/word data
  i18n.ts                   # Gujarati + Hindi UI strings
```

## License

MIT
