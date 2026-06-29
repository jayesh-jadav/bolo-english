"use client";

import { useEffect, useState } from "react";
import type { WordItem } from "@/lib/lessons";
import type { Lang, ui } from "@/lib/i18n";
import { speak } from "@/lib/tts";

/** LISTEN: hear the English, recall the meaning, then reveal to check. */
export default function ListenCard({
  item,
  lang,
  t,
}: {
  item: WordItem;
  lang: Lang;
  t: (typeof ui)[Lang];
}) {
  const [revealed, setRevealed] = useState(false);
  const meaning = lang === "gu" ? item.gu : item.hi;

  // Auto-play the word when the card appears.
  useEffect(() => {
    const id = setTimeout(() => speak(item.en), 250);
    return () => clearTimeout(id);
  }, [item.en]);

  return (
    <div className="text-center">
      <p className="text-sm font-bold uppercase tracking-wide text-ink/50">
        {t.listenPrompt}
      </p>

      <button
        onClick={() => speak(item.en)}
        aria-label={`${t.playAgain}: ${item.en}`}
        className="clay-btn group mx-auto mt-6 flex h-28 w-28 items-center justify-center rounded-full bg-cta text-white shadow-clay-green hover:bg-cta-dark"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-14 w-14 transition-transform duration-300 group-hover:scale-110" aria-hidden="true">
          <path d="M13.5 4.06c0-1.336-1.616-2.005-2.56-1.06l-4.5 4.5H4.508c-1.141 0-2.318.664-2.66 1.905A9.76 9.76 0 0 0 1.5 12c0 .898.121 1.768.35 2.595.341 1.24 1.518 1.905 2.659 1.905h1.93l4.5 4.5c.945.945 2.561.276 2.561-1.06V4.06ZM18.584 5.106a.75.75 0 0 1 1.06 0c3.808 3.807 3.808 9.98 0 13.788a.75.75 0 0 1-1.06-1.06 8.25 8.25 0 0 0 0-11.668.75.75 0 0 1 0-1.06Z" />
        </svg>
      </button>
      <p className="mt-3 font-bold text-ink/50">{t.playAgain}</p>

      {!revealed ? (
        <button
          onClick={() => setRevealed(true)}
          className="clay-btn mt-8 bg-primary px-6 py-3 font-bold text-white hover:bg-primary/90"
        >
          {t.revealMeaning}
        </button>
      ) : (
        <div className="mt-8 rounded-2xl bg-bg p-5">
          <p className="font-heading text-3xl font-bold text-primary">{item.en}</p>
          <p className="mt-2 text-2xl font-bold">{meaning}</p>
          {item.example && (
            <p className="mt-2 text-base font-semibold text-ink/70">{item.example}</p>
          )}
        </div>
      )}
    </div>
  );
}
