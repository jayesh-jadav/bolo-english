"use client";

import Link from "next/link";
import { use, useEffect, useState } from "react";
import { notFound } from "next/navigation";
import { getCategory, type WordItem } from "@/lib/lessons";
import { useLessonItems } from "@/lib/useLessonItems";
import { ui } from "@/lib/i18n";
import { useLanguage } from "@/components/LanguageContext";
import { useLevel } from "@/components/LevelContext";
import {
  loadProfile,
  getProgress,
  getPace,
  adaptiveCount,
  recordQuiz,
  type RecordResult,
} from "@/lib/skill";
import { recordActivity, quizXp, type Badge } from "@/lib/gamification";
import { levelLabel, levelEmoji, type Level } from "@/lib/levels";
import SpeakButton from "@/components/SpeakButton";

type Question = {
  prompt: WordItem;
  options: WordItem[];
};

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function QuizPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = use(params);
  const cat = getCategory(category);
  const { lang } = useLanguage();
  const { choice } = useLevel();
  const t = ui[lang];

  const [questions, setQuestions] = useState<Question[]>([]);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const [result, setResult] = useState<RecordResult | null>(null);
  const [earnedXp, setEarnedXp] = useState(0);
  const [newBadges, setNewBadges] = useState<Badge[]>([]);
  const [profile, setProfile] = useState(() => loadProfile());

  const level: Level = choice ?? (cat ? getProgress(cat.slug, profile).level : "conversational");
  const count = adaptiveCount(getPace(profile));
  const { items, loading, reload } = useLessonItems(cat, level, count);

  useEffect(() => {
    if (!items.length) return;
    const qs = shuffle(items).map((prompt) => {
      const wrong = shuffle(items.filter((i) => i.en !== prompt.en)).slice(0, 3);
      return { prompt, options: shuffle([prompt, ...wrong]) };
    });
    setQuestions(qs);
  }, [items]);

  if (!cat) notFound();

  if (loading || !questions.length) {
    return (
      <div className="mx-auto max-w-2xl">
        <h1 className="mb-6 font-heading text-2xl font-bold text-primary sm:text-3xl">
          {t.quiz}: {cat.title[lang]}
        </h1>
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
      const prev = Number(localStorage.getItem(`bolo-score-${cat.slug}`) ?? -1);
      if (finalScore > prev) {
        localStorage.setItem(`bolo-score-${cat.slug}`, String(finalScore));
      }
      // Feed the result into the adaptive engine — it decides level changes.
      setResult(recordQuiz(cat.slug, level, finalScore, questions.length));
      // Reward XP + advance the day streak; surface any unlocked badges.
      const xp = quizXp(finalScore, questions.length);
      const activity = recordActivity(xp);
      setEarnedXp(xp);
      setNewBadges(activity.newBadges);
      setDone(true);
    } else {
      setIndex((i) => i + 1);
      setPicked(null);
    }
  };

  const restart = () => {
    setIndex(0);
    setPicked(null);
    setScore(0);
    setDone(false);
    setResult(null);
    setEarnedXp(0);
    setNewBadges([]);
    // Adopt any level change the engine just made, then pull a brand-new set
    // so every attempt is different (and at the new level after a level-up).
    setProfile(loadProfile());
    reload();
  };

  if (done) {
    return (
      <div className="mx-auto max-w-md text-center">
        <div className="clay-card p-10 animate-fade-up">
          <p className="font-heading text-2xl font-bold text-primary">{t.yourScore}</p>
          <p className="my-4 font-heading text-6xl font-bold text-cta">
            {score}/{questions.length}
          </p>
          {result && (
            <p className="text-sm font-bold text-ink/60">
              {t.accuracy}: {result.accuracy}%
            </p>
          )}
          {earnedXp > 0 && (
            <p className="mt-2 font-heading text-xl font-bold text-cta-dark">+{earnedXp} {t.xp}</p>
          )}

          {/* Badge unlocks */}
          {newBadges.length > 0 && (
            <div className="mt-4 rounded-2xl bg-cta/10 p-4">
              <p className="text-sm font-bold uppercase tracking-wide text-cta-dark">{t.badgeEarned}</p>
              <div className="mt-2 flex flex-wrap justify-center gap-3">
                {newBadges.map((b) => (
                  <div key={b.id} className="flex flex-col items-center">
                    <span className="text-3xl" aria-hidden="true">{b.emoji}</span>
                    <span className="text-xs font-bold text-ink/70">{b.title[lang]}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Adaptive feedback — the engine moved the learner up or down. */}
          {result?.leveledUp && (
            <div className="mt-4 rounded-2xl bg-cta/10 p-4">
              <p className="font-heading text-lg font-bold text-cta-dark">
                {t.levelUpMsg}
              </p>
              <p className="mt-1 text-sm font-bold text-ink/70">
                {levelEmoji[result.level]} {levelLabel[result.level][lang]}
              </p>
            </div>
          )}
          {result?.leveledDown && (
            <div className="mt-4 rounded-2xl bg-primary-soft/20 p-4">
              <p className="font-bold text-primary">{t.levelDownMsg}</p>
              <p className="mt-1 text-sm font-bold text-ink/70">
                {levelEmoji[result.level]} {levelLabel[result.level][lang]}
              </p>
            </div>
          )}

          <div className="mt-6 flex flex-col gap-3">
            <button
              onClick={restart}
              className="clay-btn bg-primary px-6 py-3 font-bold text-white hover:bg-primary/90"
            >
              {result?.leveledUp ? t.nextLevelQuiz : t.tryAgain}
            </button>
            <Link
              href="/"
              className="clay-btn bg-card px-6 py-3 font-bold text-ink hover:bg-primary-soft/20"
            >
              {t.backToHome}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-6 flex items-center justify-between gap-2 animate-fade-up">
        <div className="flex items-center gap-2">
          <h1 className="text-gradient font-heading text-2xl font-bold text-primary sm:text-3xl">
            {t.quiz}: {cat.title[lang]}
          </h1>
          <span className="hidden items-center gap-1 rounded-full bg-primary-soft/20 px-2.5 py-1 text-xs font-bold text-primary sm:inline-flex">
            {levelEmoji[level]} {levelLabel[level][lang]}
          </span>
        </div>
        <p className="font-bold text-ink/60" aria-live="polite">
          {index + 1} {t.of} {questions.length}
        </p>
      </div>

      <div key={index} className="clay-card p-8 animate-fade-up">
        <p className="text-sm font-bold uppercase tracking-wide text-ink/50">
          {t.whichWordMeans}
        </p>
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
                style={{ "--d": `${i * 0.05}s` } as React.CSSProperties}
                className={`clay-btn animate-pop px-5 py-4 text-lg font-bold ${cls} ${picked ? "cursor-default" : ""}`}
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
              <button
                onClick={next}
                className="clay-btn group bg-primary px-6 py-2 font-bold text-white hover:bg-primary/90"
              >
                {t.next}{" "}
                <span className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
