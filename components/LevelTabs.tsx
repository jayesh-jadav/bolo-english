"use client";

import { useLanguage } from "@/components/LanguageContext";
import { useLevel } from "@/components/LevelContext";
import { ui } from "@/lib/i18n";
import { LEVELS, levelLabel, levelEmoji } from "@/lib/levels";

/** Tab bar: Auto (adaptive) + the three difficulty levels. */
export default function LevelTabs() {
  const { lang } = useLanguage();
  const { choice, setChoice } = useLevel();
  const t = ui[lang];

  const base =
    "clay-btn px-4 py-2 text-sm font-bold transition sm:text-base";

  return (
    <div
      className="flex flex-wrap items-center justify-center gap-2"
      role="group"
      aria-label={t.yourLevel}
    >
      <button
        onClick={() => setChoice(null)}
        aria-pressed={choice === null}
        className={`${base} ${
          choice === null ? "bg-cta text-white shadow-clay-green" : "bg-white text-ink hover:bg-primary-soft/20"
        }`}
      >
        {t.auto}
      </button>
      {LEVELS.map((lv) => (
        <button
          key={lv}
          onClick={() => setChoice(lv)}
          aria-pressed={choice === lv}
          className={`${base} ${
            choice === lv ? "bg-primary text-white" : "bg-white text-ink hover:bg-primary-soft/20"
          }`}
        >
          {levelEmoji[lv]} {levelLabel[lv][lang]}
        </button>
      ))}
    </div>
  );
}
