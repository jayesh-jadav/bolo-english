"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ui } from "@/lib/i18n";
import { useLanguage } from "@/components/LanguageContext";
import { getVocab, getDue, reviewWord, removeWord, type VocabCard } from "@/lib/vocab";
import { recordActivity } from "@/lib/gamification";
import SpeakButton from "@/components/SpeakButton";

export default function VocabPage() {
  const { lang } = useLanguage();
  const t = ui[lang];

  const [mounted, setMounted] = useState(false);
  const [all, setAll] = useState<VocabCard[]>([]);
  const [due, setDue] = useState<VocabCard[]>([]);
  const [idx, setIdx] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [reviewed, setReviewed] = useState(0);

  const refresh = () => {
    setAll(getVocab());
    setDue(getDue());
  };

  useEffect(() => {
    refresh();
    setMounted(true);
  }, []);

  if (!mounted) return <div className="clay-card h-40 skeleton" aria-hidden="true" />;

  const meaningOf = (c: VocabCard) => (lang === "gu" ? c.gu : c.hi);
  const card = due[idx];

  const grade = (correct: boolean) => {
    if (!card) return;
    reviewWord(card.en, correct);
    if (correct) recordActivity(3);
    setReviewed((n) => n + 1);
    setRevealed(false);
    if (idx + 1 >= due.length) {
      setIdx(0);
      setDue([]); // review session complete
    } else {
      setIdx((i) => i + 1);
    }
  };

  const onRemove = (en: string) => {
    removeWord(en);
    refresh();
  };

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="mb-1 font-heading text-2xl font-bold text-primary sm:text-3xl text-gradient animate-fade-up">{t.vocabTitle}</h1>

      {/* Review session */}
      {card ? (
        <div className="mt-4 animate-fade-up" style={{ "--d": "0.05s" } as React.CSSProperties}>
          <div className="mb-2 flex items-center justify-between">
            <p className="font-heading text-lg font-bold text-ink">{t.reviewTitle}</p>
            <p className="text-sm font-bold text-ink/50">{idx + 1} {t.of} {due.length}</p>
          </div>
          <div className="clay-card p-8 text-center">
            <p className="font-heading text-3xl font-bold text-ink">{meaningOf(card)}</p>
            {!revealed ? (
              <button
                onClick={() => setRevealed(true)}
                className="clay-btn mt-6 bg-primary px-6 py-3 font-bold text-white hover:bg-primary/90"
              >
                {t.revealMeaning}
              </button>
            ) : (
              <>
                <p className="mt-4 font-heading text-4xl font-bold text-primary">{card.en}</p>
                <div className="mt-3 flex justify-center">
                  <SpeakButton text={card.en} label={t.listen} />
                </div>
                <div className="mt-6 flex justify-center gap-3">
                  <button
                    onClick={() => grade(false)}
                    className="clay-btn bg-card px-6 py-3 font-bold text-red-600 hover:bg-red-50"
                  >
                    {t.didntKnow}
                  </button>
                  <button
                    onClick={() => grade(true)}
                    className="clay-btn bg-cta px-6 py-3 font-bold text-white shadow-clay-green hover:bg-cta-dark"
                  >
                    {t.knewIt}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      ) : (
        <p className="mt-3 rounded-2xl bg-cta/10 p-4 font-semibold text-cta-dark">
          {reviewed > 0 ? t.reviewComplete : all.length ? t.noReviews : ""}
        </p>
      )}

      {/* Saved words list */}
      <div className="mt-8 animate-fade-up" style={{ "--d": "0.1s" } as React.CSSProperties}>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-heading text-lg font-bold text-ink">{t.savedWords}</h2>
          <span className="rounded-full bg-primary-soft/20 px-3 py-1 text-sm font-bold text-primary">
            {all.length} {t.words}
          </span>
        </div>

        {all.length === 0 ? (
          <div className="clay-card p-6 text-center">
            <p className="font-semibold text-ink/60">{t.vocabEmpty}</p>
            <Link href="/learn" className="clay-btn mt-4 inline-flex bg-primary px-5 py-2.5 font-bold text-white hover:bg-primary/90">
              {t.startLearning}
            </Link>
          </div>
        ) : (
          <div className="space-y-2">
            {all.map((c, i) => (
              <div
                key={c.en}
                className="clay-card flex items-center justify-between gap-3 p-4 animate-fade-up"
                style={{ "--d": `${0.15 + i * 0.05}s` } as React.CSSProperties}
              >
                <div className="min-w-0">
                  <p className="truncate font-heading text-lg font-bold text-ink">{c.en}</p>
                  <p className="truncate text-sm font-semibold text-ink/60">{meaningOf(c)}</p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <span className="rounded-full bg-bg px-2 py-1 text-xs font-bold text-primary" title="Leitner box">
                    ★{c.box}
                  </span>
                  <SpeakButton text={c.en} label={t.listen} className="px-3 py-1.5" />
                  <button
                    onClick={() => onRemove(c.en)}
                    aria-label="remove"
                    className="clay-btn bg-card px-3 py-1.5 font-bold text-red-500 hover:bg-red-50"
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
