"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { categories, getCategory, type WordItem } from "@/lib/lessons";
import { useLessonItems } from "@/lib/useLessonItems";
import { ui } from "@/lib/i18n";
import { useLanguage } from "@/components/LanguageContext";
import { loadProfile, getProgress, getRecommendation, recordQuiz } from "@/lib/skill";
import { recordActivity, quizXp } from "@/lib/gamification";
import { isDailyDone, markDailyDone, DAILY_BONUS_XP } from "@/lib/daily";
import type { Level } from "@/lib/levels";
import SpeakButton from "@/components/SpeakButton";

type Question = { prompt: WordItem; options: WordItem[] };
const N = 5;

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function DailyPage() {
  const { lang } = useLanguage();
  const t = ui[lang];

  const [mounted, setMounted] = useState(false);
  const [done, setDone] = useState(false);
  const [slug, setSlug] = useState<string | null>(null);
  const [level, setLevel] = useState<Level>("conversational");

  const [questions, setQuestions] = useState<Question[]>([]);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [complete, setComplete] = useState(false);
  const [earned, setEarned] = useState(0);
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    const profile = loadProfile();
    const rec = getRecommendation(categories.map((c) => c.slug), profile);
    const chosen = rec?.slug ?? categories[0].slug;
    setSlug(chosen);
    setLevel(getProgress(chosen, profile).level);
    setDone(isDailyDone());
    setMounted(true);
  }, []);

  const cat = slug ? getCategory(slug) : undefined;
  const { items, loading } = useLessonItems(cat, level, 8);

  useEffect(() => {
    if (!items.length) return;
    const qs = shuffle(items)
      .slice(0, N)
      .map((prompt) => {
        const wrong = shuffle(items.filter((i) => i.en !== prompt.en)).slice(0, 3);
        return { prompt, options: shuffle([prompt, ...wrong]) };
      });
    setQuestions(qs);
  }, [items]);

  if (!mounted) return <div className="clay-card h-40 skeleton" aria-hidden="true" />;

  // Already completed today.
  if (done && !complete) {
    return (
      <div className="mx-auto max-w-md text-center">
        <div className="clay-card p-10 animate-fade-up">
          <p className="my-2 text-6xl float-slow">🔥</p>
          <p className="font-heading text-2xl font-bold text-cta-dark">{t.dailyDone}</p>
          <p className="mt-2 font-semibold text-ink/70">{t.dailyDoneBody}</p>
          <Link href="/" className="clay-btn mt-6 inline-flex bg-primary px-6 py-3 font-bold text-white hover:bg-primary/90">
            {t.backToHome}
          </Link>
        </div>
      </div>
    );
  }

  // Result screen.
  if (complete) {
    return (
      <div className="mx-auto max-w-md text-center">
        <div className="clay-card p-10 animate-fade-up">
          <p className="my-2 text-6xl float-slow">🎉</p>
          <p className="font-heading text-2xl font-bold text-cta-dark">{t.dailyDone}</p>
          <p className="mt-3 font-heading text-4xl font-bold text-primary">+{earned} {t.xp}</p>
          <p className="mt-2 font-semibold text-ink/70">🔥 {streak} {t.dayStreak}</p>
          <Link href="/" className="clay-btn mt-6 inline-flex bg-primary px-6 py-3 font-bold text-white hover:bg-primary/90">
            {t.backToHome}
          </Link>
        </div>
      </div>
    );
  }

  if (loading || !questions.length || !cat) {
    return (
      <div className="mx-auto max-w-2xl">
        <h1 className="mb-6 font-heading text-2xl font-bold text-primary animate-fade-up">{t.dailyTitle}</h1>
        <div className="clay-card flex flex-col items-center gap-4 p-12 text-center">
          <span className="h-10 w-10 animate-spin rounded-full border-4 border-primary-soft border-t-primary" />
          <p className="font-bold text-ink/60">{t.generating}</p>
        </div>
      </div>
    );
  }

  const q = questions[index];
  const promptText = lang === "gu" ? q.prompt.gu : q.prompt.hi;

  const pick = (en: string) => {
    if (picked) return;
    setPicked(en);
    if (en === q.prompt.en) setScore((s) => s + 1);
  };

  const next = () => {
    if (index + 1 >= questions.length) {
      const finalScore = score;
      recordQuiz(cat.slug, level, finalScore, questions.length);
      const xp = quizXp(finalScore, questions.length) + DAILY_BONUS_XP;
      const r = recordActivity(xp);
      markDailyDone();
      setEarned(xp);
      setStreak(r.state.streak);
      setComplete(true);
    } else {
      setIndex((i) => i + 1);
      setPicked(null);
    }
  };

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-2 flex items-center justify-between animate-fade-up">
        <h1 className="font-heading text-2xl font-bold text-primary text-gradient">{t.dailyTitle}</h1>
        <p className="font-bold text-ink/60">{index + 1} {t.of} {questions.length}</p>
      </div>
      <p className="mb-5 text-sm font-semibold text-ink/60 animate-fade-up" style={{ "--d": "0.05s" } as React.CSSProperties}>
        {t.todaysFocus}: {cat.title[lang]}
      </p>

      <div className="clay-card p-8 animate-fade-up" style={{ "--d": "0.1s" } as React.CSSProperties}>
        <p className="text-sm font-bold uppercase tracking-wide text-ink/50">{t.whichWordMeans}</p>
        <p className="mt-2 font-heading text-3xl font-bold sm:text-4xl">{promptText}</p>

        <div className="mt-6 grid gap-3 sm:grid-cols-2" role="group" aria-label={t.chooseAnswer}>
          {q.options.map((opt, i) => {
            const isCorrect = opt.en === q.prompt.en;
            const isPicked = picked === opt.en;
            let cls = "bg-card text-ink hover:bg-primary-soft/20";
            if (picked) {
              if (isCorrect) cls = "bg-cta text-white shadow-clay-green";
              else if (isPicked) cls = "bg-red-500 text-white";
              else cls = "bg-card text-ink/40";
            }
            return (
              <button
                key={opt.en}
                onClick={() => pick(opt.en)}
                disabled={!!picked}
                style={{ "--d": `${0.15 + i * 0.05}s` } as React.CSSProperties}
                className={`clay-btn animate-pop px-5 py-4 text-lg font-bold ${cls}`}
              >
                {opt.en}
              </button>
            );
          })}
        </div>

        {picked && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3" aria-live="polite">
            <p className="text-lg font-bold">
              {picked === q.prompt.en ? (
                <span className="text-cta-dark">{t.correct}</span>
              ) : (
                <span className="text-red-600">
                  {t.wrong} <span className="text-ink">{q.prompt.en}</span>
                </span>
              )}
            </p>
            <div className="flex gap-2">
              <SpeakButton text={q.prompt.en} label={t.listen} />
              <button onClick={next} className="group clay-btn bg-primary px-6 py-2 font-bold text-white hover:bg-primary/90">
                {t.next} <span className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
