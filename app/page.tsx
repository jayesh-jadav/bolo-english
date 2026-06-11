"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { categories } from "@/lib/lessons";
import { ui } from "@/lib/i18n";
import { useLanguage } from "@/components/LanguageContext";
import CategoryIcon from "@/components/CategoryIcon";

export default function HomePage() {
  const { lang } = useLanguage();
  const t = ui[lang];
  const [scores, setScores] = useState<Record<string, number>>({});

  useEffect(() => {
    const saved: Record<string, number> = {};
    for (const c of categories) {
      const v = localStorage.getItem(`bolo-score-${c.slug}`);
      if (v) saved[c.slug] = Number(v);
    }
    setScores(saved);
  }, []);

  return (
    <div>
      <section className="mb-10 text-center">
        <h1 className="font-heading text-4xl font-bold text-primary sm:text-5xl">
          Bolo<span className="text-cta">English</span>
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-lg font-semibold text-ink/80">
          {t.tagline}
        </p>
      </section>

      <section
        className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        aria-label={t.lessons}
      >
        {categories.map((c) => (
          <div key={c.slug} className="clay-card flex flex-col gap-4 p-6">
            <div className="flex items-center gap-3">
              <span className="clay-btn inline-flex rounded-2xl bg-primary-soft/20 p-3 text-primary">
                <CategoryIcon icon={c.icon} />
              </span>
              <div>
                <h2 className="font-heading text-xl font-bold">{c.title[lang]}</h2>
                <p className="text-sm font-semibold text-ink/60">
                  {c.title.en} · {c.items.length} {t.card}
                </p>
              </div>
            </div>

            {scores[c.slug] !== undefined && (
              <p className="text-sm font-bold text-cta-dark">
                {t.bestScore}: {scores[c.slug]}/{c.items.length}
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
        ))}
      </section>
    </div>
  );
}
