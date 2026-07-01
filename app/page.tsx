"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { categories } from "@/lib/lessons";
import { ui } from "@/lib/i18n";
import { useLanguage } from "@/components/LanguageContext";
import RingProgress from "@/components/RingProgress";
import {
  loadProfile,
  masteryPercent,
  getRecommendation,
  isOnboarded,
  type Profile,
} from "@/lib/skill";
import {
  loadGame,
  rankFor,
  xpToday,
  recentDays,
  earnedBadges,
  type GameState,
} from "@/lib/gamification";
import { loadLearner, greeting, dailyGoalXp, type Learner } from "@/lib/learner";
import { isDailyDone } from "@/lib/daily";

type T = { en: string; gu: string; hi: string };
type Module = { href: string; emoji: string; title: T; blurb: T; accent?: boolean };

const MODULES: Module[] = [
  {
    href: "/daily",
    emoji: "🔥",
    title: { en: "Daily Challenge", gu: "આજનો પડકાર", hi: "आज की चुनौती" },
    blurb: { en: "One task a day", gu: "રોજ એક કાર્ય", hi: "रोज़ एक काम" },
    accent: true,
  },
  {
    href: "/interview",
    emoji: "🎤",
    title: { en: "Interview Prep", gu: "ઇન્ટરવ્યૂ તૈયારી", hi: "इंटरव्यू तैयारी" },
    blurb: { en: "Mock interviews + feedback", gu: "મોક ઇન્ટરવ્યૂ + ફીડબેક", hi: "मॉक इंटरव्यू + फीडबैक" },
    accent: true,
  },
  {
    href: "/coach",
    emoji: "🧑‍🏫",
    title: { en: "AI Coach", gu: "AI કોચ", hi: "AI कोच" },
    blurb: { en: "Fix your sentences", gu: "વાક્યો સુધારો", hi: "वाक्य सुधारें" },
  },
  {
    href: "/write",
    emoji: "📝",
    title: { en: "Writing Help", gu: "લેખન સહાય", hi: "लेखन सहायता" },
    blurb: { en: "Polish emails & chat", gu: "ઈમેલ સુધારો", hi: "ईमेल सुधारें" },
  },
  {
    href: "/scenarios",
    emoji: "🎭",
    title: { en: "Role-play", gu: "રોલ-પ્લે", hi: "रोल-प्ले" },
    blurb: { en: "Real situations", gu: "વાસ્તવિક પ્રસંગો", hi: "असली परिस्थितियाँ" },
  },
  {
    href: "/learn",
    emoji: "📚",
    title: { en: "Lessons", gu: "પાઠ", hi: "पाठ" },
    blurb: { en: "Words & quizzes", gu: "શબ્દો અને ક્વિઝ", hi: "शब्द और क्विज़" },
  },
  {
    href: "/speaking",
    emoji: "🗣️",
    title: { en: "Speaking", gu: "બોલવું", hi: "बोलना" },
    blurb: { en: "Score your voice", gu: "તમારો અવાજ માપો", hi: "अपनी आवाज़ मापें" },
  },
  {
    href: "/vocab",
    emoji: "📖",
    title: { en: "Vocabulary", gu: "શબ્દભંડોળ", hi: "शब्दावली" },
    blurb: { en: "Review saved words", gu: "સાચવેલા શબ્દો", hi: "सहेजे शब्द" },
  },
  {
    href: "/tutor",
    emoji: "💬",
    title: { en: "Ask Tutor", gu: "શિક્ષકને પૂછો", hi: "शिक्षक से पूछें" },
    blurb: { en: "Any question", gu: "કોઈ પણ સવાલ", hi: "कोई भी सवाल" },
  },
  {
    href: "/progress",
    emoji: "📊",
    title: { en: "Progress", gu: "પ્રગતિ", hi: "प्रगति" },
    blurb: { en: "Track your growth", gu: "વૃદ્ધિ જુઓ", hi: "वृद्धि देखें" },
  },
];

export default function DashboardPage() {
  const { lang } = useLanguage();
  const t = ui[lang];

  const [profile, setProfile] = useState<Profile | null>(null);
  const [game, setGame] = useState<GameState | null>(null);
  const [learner, setLearner] = useState<Learner | null>(null);
  const [dailyDone, setDailyDone] = useState(false);

  useEffect(() => {
    setProfile(loadProfile());
    setGame(loadGame());
    setLearner(loadLearner());
    setDailyDone(isDailyDone());
  }, []);

  // First render (SSR / pre-hydration) shows a calm skeleton.
  if (!profile || !game || !learner) {
    return (
      <div className="space-y-6" aria-hidden="true">
        <div className="skeleton clay-card h-20" />
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="skeleton clay-card h-32" />
          <div className="skeleton clay-card h-32 sm:col-span-2" />
        </div>
        <div className="skeleton clay-card h-40" />
      </div>
    );
  }

  const onboarded = isOnboarded(profile);
  const rank = rankFor(game.xp);
  const goal = dailyGoalXp(learner.dailyMinutes);
  const todayXp = xpToday(game);
  const goalLeft = Math.max(0, goal - todayXp);
  const week = recentDays(7, game);
  const weekMax = Math.max(10, ...week.map((d) => d.xp));
  const badges = earnedBadges(game);

  const ranked = [...categories].sort(
    (a, b) => masteryPercent(a.slug, profile) - masteryPercent(b.slug, profile),
  );
  const weak = profile.totalQuizzes > 0 ? ranked[0] : null;
  const strong = profile.totalQuizzes > 0 ? ranked[ranked.length - 1] : null;
  const rec =
    profile.totalQuizzes > 0
      ? getRecommendation(categories.map((c) => c.slug), profile)
      : null;

  return (
    <div className="space-y-6">
      {/* Header */}
      <section className="animate-fade-up">
        <h1 className="text-gradient font-heading text-3xl font-bold sm:text-4xl">
          {greeting(learner.name, lang)}
        </h1>
        <p className="mt-1 font-semibold text-ink/70">{t.dashSub}</p>
      </section>

      {/* Onboarding CTA */}
      {!onboarded && (
        <div className="animate-fade-up clay-card flex flex-col gap-3 border-l-4 border-cta p-5 sm:flex-row sm:items-center sm:justify-between" style={{ "--d": "0.05s" } as React.CSSProperties}>
          <div>
            <p className="font-heading text-lg font-bold text-cta-dark">👋 {t.placementTitle}</p>
            <p className="text-sm font-semibold text-ink/70">{t.placementIntro}</p>
          </div>
          <Link
            href="/start"
            className="clay-btn shrink-0 bg-cta px-5 py-2.5 text-center font-bold text-white shadow-clay-green hover:bg-cta-dark"
          >
            {t.getStarted} →
          </Link>
        </div>
      )}

      {/* Top stats: daily goal ring + streak/xp/rank */}
      <section className="animate-fade-up grid gap-4 sm:grid-cols-3" style={{ "--d": "0.1s" } as React.CSSProperties}>
        <div className="clay-card flex items-center gap-4 p-5 sm:col-span-1">
          <RingProgress value={goal > 0 ? todayXp / goal : 0} size={96} stroke={10}>
            <span className="font-heading text-xl font-bold text-cta-dark">{todayXp}</span>
            <span className="text-[10px] font-bold text-ink/50">/ {goal}</span>
          </RingProgress>
          <div>
            <p className="font-heading font-bold text-ink">{t.dailyGoal}</p>
            <p className="text-sm font-semibold text-ink/60">
              {goalLeft === 0 ? t.goalMet : `${goalLeft} ${t.xpToGoal}`}
            </p>
          </div>
        </div>

        <div className="clay-card flex items-center justify-around gap-2 p-5 sm:col-span-2">
          <div className="text-center">
            <p className="text-2xl" aria-hidden="true">🔥</p>
            <p className="font-heading text-2xl font-bold text-ink">{game.streak}</p>
            <p className="text-xs font-bold text-ink/50">
              {t.dayStreak}
              {game.freezes > 0 && <span title="Streak freezes"> · ❄️{game.freezes}</span>}
            </p>
          </div>
          <Stat emoji="⚡" value={game.xp} label={t.xp} />
          <div className="text-center">
            <p className="text-2xl">🏅</p>
            <p className="font-heading text-lg font-bold text-primary">{rank.title[lang]}</p>
            <p className="text-xs font-bold text-ink/50">{t.rank} {rank.level}</p>
          </div>
        </div>
      </section>

      {/* Continue / daily nudge */}
      {!dailyDone && (
        <Link
          href="/daily"
          className="group animate-fade-up clay-btn flex items-center justify-between gap-3 bg-cta p-5 font-bold text-white shadow-clay-green hover:bg-cta-dark"
          style={{ "--d": "0.15s" } as React.CSSProperties}
        >
          <span className="flex items-center gap-3">
            <span className="float-slow text-2xl" aria-hidden="true">🔥</span>
            <span>
              <span className="block font-heading text-lg">{t.dailyTitle}</span>
              <span className="block text-sm font-semibold text-white/85">{t.dailyIntro}</span>
            </span>
          </span>
          <span className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">→</span>
        </Link>
      )}

      {/* Module launcher */}
      <section className="animate-fade-up" style={{ "--d": "0.2s" } as React.CSSProperties}>
        <h2 className="mb-3 font-heading text-xl font-bold text-ink">{t.modulesTitle}</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {MODULES.map((m, i) => (
            <Link
              key={m.href}
              href={m.href}
              className={`group animate-pop clay-card clay-card--interactive flex flex-col gap-1 p-4 ${
                m.accent ? "border-l-4 border-cta" : ""
              }`}
              style={{ "--d": `${0.25 + i * 0.05}s` } as React.CSSProperties}
            >
              <span
                className="text-3xl transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110"
                aria-hidden="true"
              >
                {m.emoji}
              </span>
              <span className="font-heading font-bold text-ink">{m.title[lang]}</span>
              <span className="text-xs font-semibold text-ink/55">{m.blurb[lang]}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Weekly activity */}
      <section className="animate-fade-up clay-card p-5" style={{ "--d": "0.3s" } as React.CSSProperties}>
        <h2 className="mb-3 font-heading text-lg font-bold text-ink">{t.weeklyActivity}</h2>
        <div className="flex items-end justify-between gap-2" style={{ height: 96 }}>
          {week.map((d, i) => (
            <div key={d.day} className="group flex flex-1 flex-col items-center justify-end gap-1">
              <div
                className="grow-bar w-full rounded-t-lg bg-cta/80 transition-colors duration-200 group-hover:bg-cta"
                style={{
                  height: `${Math.max(4, (d.xp / weekMax) * 76)}px`,
                  "--d": `${0.35 + i * 0.06}s`,
                } as React.CSSProperties}
                title={`${d.xp} XP`}
              />
              <span className="text-[10px] font-bold text-ink/40">{d.day.slice(8)}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Weak / strong + recommendation */}
      {(weak || strong) && (
        <section className="animate-fade-up grid gap-4 sm:grid-cols-2" style={{ "--d": "0.35s" } as React.CSSProperties}>
          {weak && (
            <div className="clay-card p-5">
              <p className="text-sm font-bold uppercase tracking-wide text-ink/50">{t.weakAreas}</p>
              <p className="mt-1 font-heading text-lg font-bold text-ink">{weak.title[lang]}</p>
              <p className="text-sm font-semibold text-ink/60">{masteryPercent(weak.slug, profile)}% {t.mastery}</p>
              <Link
                href={`/learn/${rec?.slug ?? weak.slug}`}
                className="group clay-btn mt-3 inline-flex items-center gap-1 bg-cta px-4 py-2 text-sm font-bold text-white shadow-clay-green hover:bg-cta-dark"
              >
                {t.practiceNow}
                <span className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">→</span>
              </Link>
            </div>
          )}
          {strong && (
            <div className="clay-card p-5">
              <p className="text-sm font-bold uppercase tracking-wide text-ink/50">{t.strongAreas}</p>
              <p className="mt-1 font-heading text-lg font-bold text-ink">{strong.title[lang]}</p>
              <p className="text-sm font-semibold text-ink/60">{masteryPercent(strong.slug, profile)}% {t.mastery}</p>
            </div>
          )}
        </section>
      )}

      {/* Badges */}
      <section className="animate-fade-up clay-card p-5" style={{ "--d": "0.4s" } as React.CSSProperties}>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-heading text-lg font-bold text-ink">{t.badgesTitle}</h2>
          <Link href="/progress" className="group inline-flex items-center gap-1 text-sm font-bold text-primary hover:underline">
            {t.viewProgress}
            <span className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">→</span>
          </Link>
        </div>
        {badges.length ? (
          <div className="flex flex-wrap gap-3">
            {badges.map((b) => (
              <div
                key={b.id}
                className="flex cursor-default flex-col items-center gap-1 transition-transform duration-200 hover:-translate-y-1"
                title={b.desc[lang]}
              >
                <span className="text-3xl" aria-hidden="true">{b.emoji}</span>
                <span className="text-xs font-bold text-ink/70">{b.title[lang]}</span>
              </div>
            ))}
          </div>
        ) : (
          <p className="font-semibold text-ink/55">{t.noBadges}</p>
        )}
      </section>
    </div>
  );
}

function Stat({ emoji, value, label }: { emoji: string; value: number; label: string }) {
  return (
    <div className="text-center">
      <p className="text-2xl" aria-hidden="true">{emoji}</p>
      <p className="font-heading text-2xl font-bold text-ink">{value}</p>
      <p className="text-xs font-bold text-ink/50">{label}</p>
    </div>
  );
}
