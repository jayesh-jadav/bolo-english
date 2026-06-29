"use client";

import { useEffect, useState } from "react";
import type { WordItem } from "@/lib/lessons";
import type { Lang, ui } from "@/lib/i18n";
import { speak, answerMatches } from "@/lib/tts";

/** WRITE: hear/see the meaning, type the English spelling, app checks it. */
export default function WriteCard({
  item,
  lang,
  t,
}: {
  item: WordItem;
  lang: Lang;
  t: (typeof ui)[Lang];
}) {
  const meaning = lang === "gu" ? item.gu : item.hi;
  const [value, setValue] = useState("");
  const [result, setResult] = useState<boolean | null>(null);
  const [revealed, setRevealed] = useState(false);

  // Play the word once so writing can be guided by sound too.
  useEffect(() => {
    const id = setTimeout(() => speak(item.en), 250);
    return () => clearTimeout(id);
  }, [item.en]);

  const submit = () => setResult(answerMatches(value, item.en));

  return (
    <div className="text-center">
      <p className="text-sm font-bold uppercase tracking-wide text-ink/50">
        {t.writePrompt}
      </p>

      <div className="mt-4 rounded-2xl bg-bg p-5">
        <p className="text-2xl font-bold">{meaning}</p>
        <button
          onClick={() => speak(item.en)}
          className="clay-btn group mt-3 inline-flex bg-cta px-4 py-2 font-bold text-white shadow-clay-green hover:bg-cta-dark"
        >
          <span className="inline-block transition-transform duration-300 group-hover:scale-110">🔊</span> {t.playAgain}
        </button>
      </div>

      <input
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
          setResult(null);
        }}
        onKeyDown={(e) => e.key === "Enter" && submit()}
        placeholder={t.typeHere}
        autoComplete="off"
        autoCapitalize="off"
        spellCheck={false}
        className="mt-5 w-full rounded-2xl border-2 border-primary-soft/40 bg-card px-5 py-4 text-center text-2xl font-bold text-ink focus:border-primary focus:outline-none"
      />

      <div className="mt-4 flex justify-center gap-2">
        <button
          onClick={submit}
          disabled={!value.trim()}
          className="clay-btn bg-primary px-6 py-3 font-bold text-white hover:bg-primary/90 disabled:opacity-40"
        >
          {t.check}
        </button>
        <button
          onClick={() => setRevealed(true)}
          className="clay-btn bg-card px-6 py-3 font-bold text-ink hover:bg-primary-soft/20"
        >
          {t.showAnswer}
        </button>
      </div>

      {result !== null && (
        <div
          className={`mt-5 rounded-2xl p-4 ${result ? "bg-cta/10" : "bg-red-50"}`}
          aria-live="polite"
        >
          <p className={`font-heading text-lg font-bold ${result ? "text-cta-dark" : "text-red-600"}`}>
            {result ? t.writeCorrect : t.writeWrong}{" "}
            {!result && <span className="text-ink">{item.en}</span>}
          </p>
        </div>
      )}

      {revealed && result === null && (
        <p className="mt-4 font-heading text-2xl font-bold text-primary">{item.en}</p>
      )}
    </div>
  );
}
