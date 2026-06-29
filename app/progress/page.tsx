"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { categories } from "@/lib/lessons";
import { ui } from "@/lib/i18n";
import { useLanguage } from "@/components/LanguageContext";
import {
  loadProfile,
  masteryPercent,
  getRecommendation,
  type Profile,
} from "@/lib/skill";
import { loadGame, rankFor, BADGES, type GameState } from "@/lib/gamification";
import { vocabCount, masteredCount } from "@/lib/vocab";
import { levelLabel, levelEmoji } from "@/lib/levels";

export default function ProgressPage() {
  const { lang } = useLanguage();
  const t = ui[lang];

  const [profile, setProfile] = useState<Profile | null>(null);
  const [game, setGame] = useState<GameState | null>(null);
  const [vocab, setVocab] = useState(0);
  const [mastered, setMastered] = useState(0);

  useEffect(() => {
    setProfile(loadProfile());
    setGame(loadGame());
    setVocab(vocabCount());
    setMastered(masteredCount());
  }, []);

  if (!profile || !game) return <div className="clay-card h-40 skeleton" aria-hidden="true" />;

  const rank = rankFor(game.xp);
  const accuracy =
    profile.totalQuestions > 0
      ? Math.round((profile.totalCorrect / profile.totalQuestions) * 100)
      : 0;
  const rec =
    profile.totalQuizzes > 0
      ? getRecommendation(categories.map((c) => c.slug), profile)
      : null;
  const recCat = rec ? categories.find((c) => c.slug === rec.slug) : undefined;

  return (
    <div className="space-y-6">
      <h1 className="font-heading text-2xl font-bold text-primary sm:text-3xl text-gradient animate-fade-up">{t.yourProgress}</h1>

      {/* Headline stats */}
      <section className="grid grid-cols-2 gap-3 sm:grid-cols-4 animate-fade-up" style={{ "--d": "0.05s" } as React.CSSProperties}>
        <Tile emoji="⚡" value={`${game.xp}`} label={t.xp} />
        <Tile emoji="🔥" value={`${game.streak}`} label={t.dayStreak} />
        <Tile emoji="🎯" value={`${accuracy}%`} label={t.overallAccuracy} />
        <Tile emoji="📖" value={`${vocab}`} label={t.words} />
      </section>

      {/* Rank progress */}
      <section className="clay-card p-5 animate-fade-up" style={{ "--d": "0.1s" } as React.CSSProperties}>
        <div className="mb-2 flex items-center justify-between">
          <p className="font-heading text-lg font-bold text-primary">
            🏅 {rank.title[lang]} · {t.rank} {rank.level}
          </p>
          {rank.span !== Infinity && (
            <p className="text-sm font-bold text-ink/50">
              {rank.into}/{rank.span} {t.xp}
            </p>
          )}
        </div>
        <div className="h-3 w-full overflow-hidden rounded-full bg-bg">
          <div className="h-full rounded-full bg-cta transition-all" style={{ width: `${rank.progress * 100}%` }} />
        </div>
      </section>

      {/* Per-category mastery */}
      <section className="clay-card p-5 animate-fade-up" style={{ "--d": "0.15s" } as React.CSSProperties}>
        <h2 className="mb-3 font-heading text-lg font-bold text-ink">{t.mastery}</h2>
        <div className="space-y-3">
          {categories.map((c, i) => {
            const m = masteryPercent(c.slug, profile);
            const lv = profile.cats[c.slug]?.level ?? profile.startStage;
            return (
              <div key={c.slug} className="animate-fade-up" style={{ "--d": `${0.2 + i * 0.05}s` } as React.CSSProperties}>
                <div className="mb-1 flex items-center justify-between text-sm font-bold text-ink/70">
                  <span>
                    {c.title[lang]}{" "}
                    <span className="text-xs text-ink/40">{levelEmoji[lv]} {levelLabel[lv][lang]}</span>
                  </span>
                  <span>{m}%</span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-bg">
                  <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${m}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Vocab growth */}
      <section className="grid grid-cols-2 gap-3 animate-fade-up" style={{ "--d": "0.2s" } as React.CSSProperties}>
        <Tile emoji="📚" value={`${vocab}`} label={t.vocabGrowth} />
        <Tile emoji="🌟" value={`${mastered}`} label={t.masteredWords} />
      </section>

      {/* Recommendation */}
      {recCat && (
        <section className="clay-card flex flex-col gap-3 border-l-4 border-cta p-5 sm:flex-row sm:items-center sm:justify-between animate-fade-up" style={{ "--d": "0.25s" } as React.CSSProperties}>
          <div>
            <p className="font-heading text-lg font-bold text-cta-dark">💡 {t.recommendationsTitle}: {recCat.title[lang]}</p>
            <p className="text-sm font-semibold text-ink/70">{t.recommendBody}</p>
          </div>
          <Link
            href={`/learn/${recCat.slug}`}
            className="clay-btn group shrink-0 bg-cta px-5 py-2.5 text-center font-bold text-white shadow-clay-green hover:bg-cta-dark"
          >
            {t.practiceNow} <span className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">→</span>
          </Link>
        </section>
      )}

      {/* All badges */}
      <section className="clay-card p-5 animate-fade-up" style={{ "--d": "0.3s" } as React.CSSProperties}>
        <h2 className="mb-3 font-heading text-lg font-bold text-ink">{t.badgesTitle}</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {BADGES.map((b, i) => {
            const earned = game.badges.includes(b.id);
            return (
              <div
                key={b.id}
                className={`animate-pop flex items-center gap-3 rounded-2xl p-3 ${earned ? "bg-cta/10" : "bg-bg opacity-60"}`}
                style={{ "--d": `${i * 0.05}s` } as React.CSSProperties}
              >
                <span className={`text-3xl ${earned ? "" : "grayscale"}`} aria-hidden="true">{b.emoji}</span>
                <div className="min-w-0">
                  <p className="truncate font-heading font-bold text-ink">{b.title[lang]}</p>
                  <p className="truncate text-xs font-semibold text-ink/55">{b.desc[lang]}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

function Tile({ emoji, value, label }: { emoji: string; value: string; label: string }) {
  return (
    <div className="clay-card flex flex-col items-center p-4 text-center">
      <span className="text-2xl" aria-hidden="true">{emoji}</span>
      <span className="font-heading text-2xl font-bold text-ink">{value}</span>
      <span className="text-xs font-bold text-ink/50">{label}</span>
    </div>
  );
}
