"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ui } from "@/lib/i18n";
import { useLanguage } from "@/components/LanguageContext";
import type { WordItem } from "@/lib/lessons";
import { recordActivity } from "@/lib/gamification";
import {
  saveCorrection,
  topErrorTags,
  asErrorTag,
  ERROR_LABELS,
  type ErrorTag,
} from "@/lib/corrections";
import SpeakButton from "@/components/SpeakButton";
import SaveWordButton from "@/components/SaveWordButton";

type CoachResult = {
  corrected: string;
  isCorrect: boolean;
  explanation: string;
  word: string;
  wordMeaning: string;
  followUp: string;
  errorTag?: string;
};

/** AI Coach: type an English sentence, get a structured correction + new word. */
export default function CoachPage() {
  const { lang } = useLanguage();
  const t = ui[lang];

  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<CoachResult | null>(null);
  const [error, setError] = useState(false);
  const [radar, setRadar] = useState<{ tag: ErrorTag; count: number }[]>([]);

  useEffect(() => setRadar(topErrorTags(3)), []);

  const check = async () => {
    const text = input.trim();
    if (!text || busy) return;
    setBusy(true);
    setError(false);
    setResult(null);
    try {
      const res = await fetch("/api/coach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lang, text }),
      });
      if (!res.ok) throw new Error();
      const data = (await res.json()) as CoachResult;
      setResult(data);
      if (!data.isCorrect) {
        saveCorrection({
          original: text,
          corrected: data.corrected,
          explanation: data.explanation,
          tag: asErrorTag(data.errorTag),
        });
        setRadar(topErrorTags(3));
      }
      recordActivity(6); // reward for practising with the coach
    } catch {
      setError(true);
    } finally {
      setBusy(false);
    }
  };

  // Build a saveable card from the coach's vocabulary word.
  const wordItem = (r: CoachResult): WordItem => ({
    en: r.word,
    gu: r.wordMeaning,
    hi: r.wordMeaning,
    sayGu: "",
    sayHi: "",
  });

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="animate-fade-up text-gradient mb-1 font-heading text-2xl font-bold text-primary sm:text-3xl">{t.coachTitle}</h1>
      <p className="animate-fade-up mb-5 font-semibold text-ink/70" style={{ "--d": "0.08s" } as React.CSSProperties}>{t.coachIntro}</p>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          check();
        }}
        className="clay-card p-5"
      >
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t.coachPlaceholder}
          rows={3}
          className="w-full resize-none rounded-2xl border-2 border-primary-soft/40 bg-card px-4 py-3 text-lg font-semibold text-ink focus:border-primary focus:outline-none"
        />
        <button
          type="submit"
          disabled={busy || !input.trim()}
          className="clay-btn mt-3 w-full bg-cta px-6 py-3 font-bold text-white shadow-clay-green hover:bg-cta-dark disabled:opacity-50"
        >
          {busy ? t.thinking : t.check}
        </button>
      </form>

      {radar.length > 0 && (
        <div className="clay-card mt-4 p-4">
          <p className="text-sm font-bold uppercase tracking-wide text-ink/50">📡 {t.errorRadarTitle}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {radar.map((r) => (
              <span
                key={r.tag}
                className="inline-flex items-center gap-1.5 rounded-full bg-primary-soft/20 px-3 py-1 text-sm font-bold text-primary"
              >
                {ERROR_LABELS[r.tag][lang]}
                <span className="rounded-full bg-primary/15 px-1.5 text-xs">{r.count}</span>
              </span>
            ))}
          </div>
        </div>
      )}

      {error && (
        <p className="mt-4 rounded-2xl bg-red-50 p-4 font-semibold text-red-600">{t.coachError}</p>
      )}

      {result && (
        <div className="mt-5 space-y-4">
          {/* Correction */}
          <div className={`animate-fade-up clay-card p-5 ${result.isCorrect ? "border-l-4 border-cta" : "border-l-4 border-primary"}`}>
            <p className="text-sm font-bold uppercase tracking-wide text-ink/50">
              {result.isCorrect ? t.alreadyCorrect : t.correction}
            </p>
            <div className="mt-2 flex items-center justify-between gap-3">
              <p className="font-heading text-2xl font-bold text-ink">{result.corrected}</p>
              <SpeakButton text={result.corrected} label={t.listen} />
            </div>
          </div>

          {/* Explanation */}
          {!result.isCorrect && (
            <div className="animate-fade-up clay-card p-5" style={{ "--d": "0.05s" } as React.CSSProperties}>
              <p className="text-sm font-bold uppercase tracking-wide text-ink/50">{t.explanationLabel}</p>
              <p className="mt-1 text-lg font-semibold text-ink/80">{result.explanation}</p>
            </div>
          )}

          {/* New word */}
          <div className="animate-fade-up clay-card p-5" style={{ "--d": "0.1s" } as React.CSSProperties}>
            <p className="text-sm font-bold uppercase tracking-wide text-cta-dark">{t.newWordLabel}</p>
            <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="font-heading text-2xl font-bold text-primary">{result.word}</p>
                <p className="font-semibold text-ink/70">{result.wordMeaning}</p>
              </div>
              <div className="flex gap-2">
                <SpeakButton text={result.word} label={t.listen} />
                <SaveWordButton item={wordItem(result)} saveLabel={t.saveWord} savedLabel={t.savedWord} />
              </div>
            </div>
          </div>

          {/* Practice question */}
          <div className="animate-fade-up clay-card border-l-4 border-cta p-5" style={{ "--d": "0.15s" } as React.CSSProperties}>
            <p className="text-sm font-bold uppercase tracking-wide text-ink/50">{t.practiceQ}</p>
            <p className="mt-1 text-lg font-semibold text-ink">{result.followUp}</p>
            <button
              onClick={() => {
                setInput("");
                setResult(null);
              }}
              className="clay-btn mt-3 bg-primary px-5 py-2 font-bold text-white hover:bg-primary/90"
            >
              {t.send} ↑
            </button>
          </div>
        </div>
      )}

      <p className="mt-6 text-center text-sm font-semibold text-ink/50">
        <Link href="/tutor" className="text-primary hover:underline">
          {t.tutor} 💬
        </Link>
      </p>
    </div>
  );
}
