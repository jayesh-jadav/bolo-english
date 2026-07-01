"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { categories } from "@/lib/lessons";
import { ui } from "@/lib/i18n";
import { useLanguage } from "@/components/LanguageContext";
import { useLevel } from "@/components/LevelContext";
import CategoryIcon from "@/components/CategoryIcon";
import LevelTabs from "@/components/LevelTabs";
import { levelLabel, levelEmoji, type Level } from "@/lib/levels";
import {
  loadProfile,
  getProgress,
  masteryPercent,
  getRecommendation,
  isOnboarded,
  type Profile,
} from "@/lib/skill";

/** Lessons hub: stage picker + the category grid with per-topic mastery. */
export default function LearnHubPage() {
  const { lang } = useLanguage();
  const { choice } = useLevel();
  const t = ui[lang];

  const [scores, setScores] = useState<Record<string, number>>({});
  const [profile, setProfile] = useState<Profile | null>(null);

  useEffect(() => {
    const saved: Record<string, number> = {};
    for (const c of categories) {
      const v = localStorage.getItem(`bolo-score-${c.slug}`);
      if (v) saved[c.slug] = Number(v);
    }
    setScores(saved);
    setProfile(loadProfile());
  }, []);

  const levelFor = (slug: string): Level =>
    choice ?? (profile ? getProgress(slug, profile).level : "conversational");

  const onboarded = profile ? isOnboarded(profile) : true;

  const rec =
    profile && profile.totalQuizzes > 0
      ? getRecommendation(categories.map((c) => c.slug), profile)
      : null;
  const recCat = rec ? categories.find((c) => c.slug === rec.slug) : undefined;

  return (
    <div>
      <h1 className="mb-1 font-heading text-3xl font-bold text-primary text-gradient animate-fade-up">{t.lessons}</h1>
      <p
        className="mb-5 font-semibold text-ink/60 animate-fade-up"
        style={{ "--d": "0.05s" } as React.CSSProperties}
      >
        {t.autoHint}
      </p>

      {/* Onboarding CTA */}
      {profile && !onboarded && (
        <div
          className="clay-card mb-5 flex flex-col gap-3 border-l-4 border-cta p-5 sm:flex-row sm:items-center sm:justify-between animate-fade-up"
          style={{ "--d": "0.1s" } as React.CSSProperties}
        >
          <div>
            <p className="font-heading text-lg font-bold text-cta-dark">👋 {t.placementTitle}</p>
            <p className="text-sm font-semibold text-ink/70">{t.placementIntro}</p>
          </div>
          <Link
            href="/start"
            className="clay-btn group shrink-0 bg-cta px-5 py-2.5 text-center font-bold text-white shadow-clay-green hover:bg-cta-dark"
          >
            {t.getStarted}{" "}
            <span className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">→</span>
          </Link>
        </div>
      )}

      {/* Stage tabs */}
      <section
        className="mb-4 text-center animate-fade-up"
        style={{ "--d": "0.15s" } as React.CSSProperties}
      >
        <p className="mb-2 text-sm font-bold uppercase tracking-wide text-ink/50">{t.chooseStage}</p>
        <LevelTabs />
        <div className="mt-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-sm font-semibold">
          {choice === null && <span className="text-cta-dark">{t.autoHint}</span>}
          {onboarded && (
            <Link href="/start" className="text-primary underline-offset-2 hover:underline">
              {t.notSure}
            </Link>
          )}
        </div>
      </section>

      {/* Recommendation */}
      {recCat && (
        <div
          className="clay-card mb-6 mt-2 flex flex-col gap-3 border-l-4 border-cta p-5 sm:flex-row sm:items-center sm:justify-between animate-fade-up"
          style={{ "--d": "0.2s" } as React.CSSProperties}
        >
          <div>
            <p className="font-heading text-lg font-bold text-cta-dark">
              💡 {t.recommendTitle}: {recCat.title[lang]}
            </p>
            <p className="text-sm font-semibold text-ink/70">{t.recommendBody}</p>
          </div>
          <Link
            href={`/learn/${recCat.slug}`}
            className="clay-btn group shrink-0 bg-cta px-5 py-2.5 text-center font-bold text-white shadow-clay-green hover:bg-cta-dark"
          >
            {t.practiceNow}{" "}
            <span className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">→</span>
          </Link>
        </div>
      )}

      <section
        className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        aria-label={t.lessons}
      >
        {categories.map((c, i) => {
          const lv = levelFor(c.slug);
          const mastery = profile ? masteryPercent(c.slug, profile) : 0;
          return (
            <div
              key={c.slug}
              className="clay-card flex flex-col gap-4 p-6 animate-pop"
              style={{ "--d": `${0.05 + i * 0.05}s` } as React.CSSProperties}
            >
              <div className="flex items-center gap-3">
                <span className="clay-btn inline-flex rounded-2xl bg-primary-soft/20 p-3 text-primary">
                  <CategoryIcon icon={c.icon} />
                </span>
                <div className="min-w-0">
                  <h2 className="font-heading text-xl font-bold">{c.title[lang]}</h2>
                  <p className="text-sm font-semibold text-ink/60">{c.title.en}</p>
                </div>
              </div>

              <span className="inline-flex w-fit items-center gap-1 rounded-full bg-primary-soft/20 px-3 py-1 text-xs font-bold text-primary">
                {levelEmoji[lv]} {levelLabel[lv][lang]}
              </span>

              <div>
                <div className="mb-1 flex items-center justify-between text-xs font-bold text-ink/60">
                  <span>{t.mastery}</span>
                  <span>{mastery}%</span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-bg">
                  <div className="h-full rounded-full bg-cta transition-all" style={{ width: `${mastery}%` }} />
                </div>
              </div>

              {scores[c.slug] !== undefined && (
                <p className="text-sm font-bold text-cta-dark">
                  {t.bestScore}: {scores[c.slug]}
                </p>
              )}

              <div className="mt-auto flex gap-2">
                <Link
                  href={`/learn/${c.slug}`}
                  className="clay-btn flex-1 bg-primary px-4 py-2.5 text-center font-bold text-white hover:bg-primary/90"
                >
                  {t.startLearning}
                </Link>
                <Link
                  href={`/quiz/${c.slug}`}
                  className="clay-btn flex-1 bg-cta px-4 py-2.5 text-center font-bold text-white shadow-clay-green hover:bg-cta-dark"
                >
                  {t.takeQuiz}
                </Link>
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}
