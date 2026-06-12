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
  getPace,
  getRecommendation,
  type Profile,
} from "@/lib/skill";

export default function HomePage() {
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

  // Effective level for a category: explicit tab choice, else adaptive level.
  const levelFor = (slug: string): Level =>
    choice ?? (profile ? getProgress(slug, profile).level : "beginner");

  const pace = profile ? getPace(profile) : "steady";
  const paceLabel =
    pace === "fast" ? t.paceFast : pace === "careful" ? t.paceCareful : t.paceSteady;
  const paceHint =
    pace === "fast"
      ? t.paceHintFast
      : pace === "careful"
        ? t.paceHintCareful
        : t.paceHintSteady;

  const rec =
    profile && profile.totalQuizzes > 0
      ? getRecommendation(categories.map((c) => c.slug), profile)
      : null;
  const recCat = rec ? categories.find((c) => c.slug === rec.slug) : undefined;

  return (
    <div>
      <section className="mb-6 text-center">
        <h1 className="font-heading text-4xl font-bold text-primary sm:text-5xl">
          Bolo<span className="text-cta">English</span>
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-lg font-semibold text-ink/80">
          {t.tagline}
        </p>
      </section>

      {/* Adaptive pace banner — appears once the learner has practised. */}
      {profile && profile.totalQuizzes > 0 && (
        <div className="clay-card mx-auto mb-5 max-w-xl px-5 py-3 text-center">
          <p className="font-heading font-bold text-primary">{paceLabel}</p>
          <p className="text-sm font-semibold text-ink/60">{paceHint}</p>
        </div>
      )}

      {/* Level tabs */}
      <section className="mb-3 text-center">
        <p className="mb-2 text-sm font-bold uppercase tracking-wide text-ink/50">
          {t.yourLevel}
        </p>
        <LevelTabs />
        {choice === null && (
          <p className="mt-2 text-sm font-semibold text-cta-dark">{t.autoHint}</p>
        )}
      </section>

      {/* Recommendation — nudge the learner to their weakest topic. */}
      {recCat && (
        <div className="clay-card mx-auto mb-8 mt-4 flex max-w-2xl flex-col gap-3 border-l-4 border-cta p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-heading text-lg font-bold text-cta-dark">
              💡 {t.recommendTitle}: {recCat.title[lang]}
            </p>
            <p className="text-sm font-semibold text-ink/70">{t.recommendBody}</p>
          </div>
          <Link
            href={`/learn/${recCat.slug}`}
            className="clay-btn shrink-0 bg-cta px-5 py-2.5 text-center font-bold text-white shadow-clay-green hover:bg-cta-dark"
          >
            {t.practiceNow} →
          </Link>
        </div>
      )}

      <section
        className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        aria-label={t.lessons}
      >
        {categories.map((c) => {
          const lv = levelFor(c.slug);
          const mastery = profile ? masteryPercent(c.slug, profile) : 0;
          return (
            <div key={c.slug} className="clay-card flex flex-col gap-4 p-6">
              <div className="flex items-center gap-3">
                <span className="clay-btn inline-flex rounded-2xl bg-primary-soft/20 p-3 text-primary">
                  <CategoryIcon icon={c.icon} />
                </span>
                <div className="min-w-0">
                  <h2 className="font-heading text-xl font-bold">{c.title[lang]}</h2>
                  <p className="text-sm font-semibold text-ink/60">{c.title.en}</p>
                </div>
              </div>

              {/* Level badge */}
              <span className="inline-flex w-fit items-center gap-1 rounded-full bg-primary-soft/20 px-3 py-1 text-xs font-bold text-primary">
                {levelEmoji[lv]} {levelLabel[lv][lang]}
              </span>

              {/* Mastery progress */}
              <div>
                <div className="mb-1 flex items-center justify-between text-xs font-bold text-ink/60">
                  <span>{t.mastery}</span>
                  <span>{mastery}%</span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-bg">
                  <div
                    className="h-full rounded-full bg-cta transition-all"
                    style={{ width: `${mastery}%` }}
                  />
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
