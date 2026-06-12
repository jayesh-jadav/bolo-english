"use client";

import Link from "next/link";
import { use, useState } from "react";
import { notFound } from "next/navigation";
import { getCategory } from "@/lib/lessons";
import { useLessonItems } from "@/lib/useLessonItems";
import { ui } from "@/lib/i18n";
import { useLanguage } from "@/components/LanguageContext";
import { useLevel } from "@/components/LevelContext";
import { loadProfile, getProgress, getPace, adaptiveCount } from "@/lib/skill";
import { levelLabel, levelEmoji, type Level } from "@/lib/levels";
import SpeakButton from "@/components/SpeakButton";

export default function LearnPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = use(params);
  const cat = getCategory(category);
  const { lang } = useLanguage();
  const { choice } = useLevel();
  const t = ui[lang];
  const [index, setIndex] = useState(0);
  const [profile] = useState(() => loadProfile());

  const level: Level = choice ?? (cat ? getProgress(cat.slug, profile).level : "beginner");
  const count = adaptiveCount(getPace(profile));
  const { items, loading, reload } = useLessonItems(cat, level, count);

  if (!cat) notFound();

  if (loading || !items.length) {
    return (
      <div className="mx-auto max-w-2xl">
        <h1 className="mb-6 font-heading text-2xl font-bold text-primary sm:text-3xl">
          {cat.title[lang]}
        </h1>
        <div className="clay-card flex flex-col items-center gap-4 p-12 text-center">
          <span className="h-10 w-10 animate-spin rounded-full border-4 border-primary-soft border-t-primary" />
          <p className="font-bold text-ink/60">{t.generating}</p>
        </div>
      </div>
    );
  }

  const safeIndex = Math.min(index, items.length - 1);
  const item = items[safeIndex];
  const say = lang === "gu" ? item.sayGu : item.sayHi;
  const meaning = lang === "gu" ? item.gu : item.hi;

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h1 className="font-heading text-2xl font-bold text-primary sm:text-3xl">
            {cat.title[lang]}
          </h1>
          <span className="inline-flex items-center gap-1 rounded-full bg-primary-soft/20 px-2.5 py-1 text-xs font-bold text-primary">
            {levelEmoji[level]} {levelLabel[level][lang]}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <p className="font-bold text-ink/60" aria-live="polite">
            {t.card} {safeIndex + 1} {t.of} {items.length}
          </p>
          <button
            onClick={() => {
              setIndex(0);
              reload();
            }}
            className="clay-btn bg-white px-3 py-1.5 text-sm font-bold text-primary hover:bg-primary-soft/20"
          >
            ↻ {t.newSet}
          </button>
        </div>
      </div>

      <div className="clay-card p-8 text-center">
        <p className="font-heading text-4xl font-bold text-primary sm:text-5xl">
          {item.en}
        </p>

        <div className="mt-6 grid gap-4 text-left sm:grid-cols-2">
          <div className="rounded-2xl bg-bg p-4">
            <p className="text-sm font-bold uppercase tracking-wide text-ink/50">
              {t.meaning}
            </p>
            <p className="mt-1 text-2xl font-bold">{meaning}</p>
          </div>
          <div className="rounded-2xl bg-bg p-4">
            <p className="text-sm font-bold uppercase tracking-wide text-ink/50">
              {t.howToSay}
            </p>
            <p className="mt-1 text-2xl font-bold">{say}</p>
          </div>
        </div>

        {item.example && (
          <div className="mt-4 rounded-2xl bg-cta/10 p-4 text-left">
            <p className="text-sm font-bold uppercase tracking-wide text-cta-dark">
              {t.example}
            </p>
            <p className="mt-1 text-lg font-semibold">{item.example}</p>
          </div>
        )}

        <div className="mt-6 flex justify-center">
          <SpeakButton text={item.en} label={t.listen} />
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between gap-3">
        <button
          onClick={() => setIndex((i) => Math.max(0, i - 1))}
          disabled={safeIndex === 0}
          className="clay-btn bg-white px-6 py-3 font-bold text-ink disabled:cursor-not-allowed disabled:opacity-40"
        >
          ← {t.previous}
        </button>

        {safeIndex < items.length - 1 ? (
          <button
            onClick={() => setIndex((i) => Math.min(items.length - 1, i + 1))}
            className="clay-btn bg-primary px-6 py-3 font-bold text-white hover:bg-primary/90"
          >
            {t.next} →
          </button>
        ) : (
          <Link
            href={`/quiz/${cat.slug}`}
            className="clay-btn bg-cta px-6 py-3 font-bold text-white shadow-clay-green hover:bg-cta-dark"
          >
            {t.takeQuiz} →
          </Link>
        )}
      </div>
    </div>
  );
}
