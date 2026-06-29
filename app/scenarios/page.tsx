"use client";

import Link from "next/link";
import { ui } from "@/lib/i18n";
import { useLanguage } from "@/components/LanguageContext";
import { scenarios } from "@/lib/scenarios";
import { levelLabel, levelEmoji } from "@/lib/levels";

/** Catalogue of real-life role-play scenarios. */
export default function ScenariosPage() {
  const { lang } = useLanguage();
  const t = ui[lang];

  return (
    <div>
      <h1 className="text-gradient animate-fade-up mb-1 font-heading text-2xl font-bold text-primary sm:text-3xl">{t.scenariosTitle}</h1>
      <p className="animate-fade-up mb-5 font-semibold text-ink/70" style={{ "--d": "0.05s" } as React.CSSProperties}>{t.scenariosIntro}</p>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {scenarios.map((s, i) => (
          <Link
            key={s.id}
            href={`/scenarios/${s.id}`}
            className="clay-card clay-card--interactive group animate-pop flex flex-col gap-2 p-5 transition hover:-translate-y-0.5"
            style={{ "--d": `${0.1 + i * 0.05}s` } as React.CSSProperties}
          >
            <span className="text-4xl transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110" aria-hidden="true">{s.emoji}</span>
            <h2 className="font-heading text-lg font-bold text-ink">{s.title[lang]}</h2>
            <p className="text-sm font-semibold text-ink/60">{s.blurb[lang]}</p>
            <span className="mt-1 inline-flex w-fit items-center gap-1 rounded-full bg-primary-soft/20 px-2.5 py-1 text-xs font-bold text-primary">
              {levelEmoji[s.level]} {levelLabel[s.level][lang]}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
