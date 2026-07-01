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
import ReadCard from "@/components/skills/ReadCard";
import ListenCard from "@/components/skills/ListenCard";
import SpeakCard from "@/components/skills/SpeakCard";
import WriteCard from "@/components/skills/WriteCard";

type Skill = "read" | "listen" | "speak" | "write";

const SKILLS: { key: Skill; emoji: string }[] = [
  { key: "read", emoji: "📖" },
  { key: "listen", emoji: "👂" },
  { key: "speak", emoji: "🗣️" },
  { key: "write", emoji: "✍️" },
];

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
  const [skill, setSkill] = useState<Skill>("read");
  const [profile] = useState(() => loadProfile());

  const level: Level = choice ?? (cat ? getProgress(cat.slug, profile).level : "conversational");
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

  const skillLabel: Record<Skill, string> = {
    read: t.skillRead,
    listen: t.skillListen,
    speak: t.skillSpeak,
    write: t.skillWrite,
  };

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-4 flex items-center justify-between gap-2 animate-fade-up">
        <div className="flex items-center gap-2">
          <h1 className="font-heading text-2xl font-bold text-primary sm:text-3xl text-gradient">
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
            className="clay-btn bg-card px-3 py-1.5 text-sm font-bold text-primary hover:bg-primary-soft/20"
          >
            ↻ {t.newSet}
          </button>
        </div>
      </div>

      {/* Skill mode tabs */}
      <div className="mb-5 flex flex-wrap gap-2" role="group" aria-label={t.practice}>
        {SKILLS.map((s, i) => (
          <button
            key={s.key}
            onClick={() => setSkill(s.key)}
            aria-pressed={skill === s.key}
            style={{ "--d": `${0.1 + i * 0.05}s` } as React.CSSProperties}
            className={`clay-btn animate-pop px-4 py-2 text-sm font-bold ${
              skill === s.key
                ? "bg-primary text-white"
                : "bg-card text-ink hover:bg-primary-soft/20"
            }`}
          >
            {s.emoji} {skillLabel[s.key]}
          </button>
        ))}
      </div>

      <div
        className="clay-card p-8 animate-fade-up"
        style={{ "--d": "0.15s" } as React.CSSProperties}
      >
        {/* key remounts the activity on card/skill change so its state resets */}
        {skill === "read" && <ReadCard key={`r${safeIndex}`} item={item} lang={lang} t={t} />}
        {skill === "listen" && <ListenCard key={`l${safeIndex}`} item={item} lang={lang} t={t} />}
        {skill === "speak" && <SpeakCard key={`s${safeIndex}`} item={item} lang={lang} t={t} />}
        {skill === "write" && <WriteCard key={`w${safeIndex}`} item={item} lang={lang} t={t} />}
      </div>

      <div
        className="mt-6 flex items-center justify-between gap-3 animate-fade-up"
        style={{ "--d": "0.2s" } as React.CSSProperties}
      >
        <button
          onClick={() => setIndex((i) => Math.max(0, i - 1))}
          disabled={safeIndex === 0}
          className="clay-btn bg-card px-6 py-3 font-bold text-ink disabled:cursor-not-allowed disabled:opacity-40"
        >
          ← {t.previous}
        </button>

        {safeIndex < items.length - 1 ? (
          <button
            onClick={() => setIndex((i) => Math.min(items.length - 1, i + 1))}
            className="clay-btn group bg-primary px-6 py-3 font-bold text-white hover:bg-primary/90"
          >
            {t.next}{" "}
            <span className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">→</span>
          </button>
        ) : (
          <Link
            href={`/quiz/${cat.slug}`}
            className="clay-btn group bg-cta px-6 py-3 font-bold text-white shadow-clay-green hover:bg-cta-dark"
          >
            {t.takeQuiz}{" "}
            <span className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">→</span>
          </Link>
        )}
      </div>
    </div>
  );
}
