"use client";

import { useEffect, useRef, useState } from "react";
import type { WordItem } from "@/lib/lessons";
import type { Lang, ui } from "@/lib/i18n";
import { speak, answerMatches } from "@/lib/tts";
import SpeakButton from "@/components/SpeakButton";

// Minimal shape of the Web Speech API we use (not in TS DOM libs by default).
type SpeechRecognitionLike = {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
};

function getRecognition(): SpeechRecognitionLike | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as {
    SpeechRecognition?: new () => SpeechRecognitionLike;
    webkitSpeechRecognition?: new () => SpeechRecognitionLike;
  };
  const Ctor = w.SpeechRecognition ?? w.webkitSpeechRecognition;
  return Ctor ? new Ctor() : null;
}

/** SPEAK: show the word, learner says it, speech recognition checks it. */
export default function SpeakCard({
  item,
  lang,
  t,
}: {
  item: WordItem;
  lang: Lang;
  t: (typeof ui)[Lang];
}) {
  const meaning = lang === "gu" ? item.gu : item.hi;
  const [supported, setSupported] = useState(true);
  const [listening, setListening] = useState(false);
  const [heard, setHeard] = useState<string | null>(null);
  const [correct, setCorrect] = useState<boolean | null>(null);
  const recRef = useRef<SpeechRecognitionLike | null>(null);

  useEffect(() => {
    setSupported(getRecognition() !== null);
    return () => recRef.current?.stop();
  }, []);

  const listen = () => {
    const rec = getRecognition();
    if (!rec) {
      setSupported(false);
      return;
    }
    recRef.current = rec;
    rec.lang = "en-US";
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    setHeard(null);
    setCorrect(null);
    setListening(true);
    rec.onresult = (e) => {
      const said = e.results[0]?.[0]?.transcript ?? "";
      setHeard(said);
      setCorrect(answerMatches(said, item.en));
    };
    rec.onerror = () => setListening(false);
    rec.onend = () => setListening(false);
    rec.start();
  };

  return (
    <div className="text-center">
      <p className="text-sm font-bold uppercase tracking-wide text-ink/50">
        {t.speakPrompt}
      </p>
      <p className="mt-4 font-heading text-4xl font-bold text-primary sm:text-5xl">
        {item.en}
      </p>
      <p className="mt-1 text-lg font-semibold text-ink/60">{meaning}</p>

      <div className="mt-6 flex items-center justify-center gap-3">
        <SpeakButton text={item.en} label={t.listen} />
      </div>

      {supported ? (
        <button
          onClick={listen}
          disabled={listening}
          className={`clay-btn group mx-auto mt-6 flex h-24 w-24 items-center justify-center rounded-full font-bold text-white ${
            listening ? "animate-pulse bg-red-500" : "bg-primary hover:bg-primary/90"
          }`}
          aria-label={t.tapToSpeak}
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-12 w-12 transition-transform duration-300 group-hover:scale-110" aria-hidden="true">
            <path d="M8.25 4.5a3.75 3.75 0 1 1 7.5 0v8.25a3.75 3.75 0 1 1-7.5 0V4.5Z" />
            <path d="M6 10.5a.75.75 0 0 1 .75.75v1.5a5.25 5.25 0 1 0 10.5 0v-1.5a.75.75 0 0 1 1.5 0v1.5a6.751 6.751 0 0 1-6 6.709v2.291h3a.75.75 0 0 1 0 1.5h-7.5a.75.75 0 0 1 0-1.5h3v-2.291a6.751 6.751 0 0 1-6-6.709v-1.5A.75.75 0 0 1 6 10.5Z" />
          </svg>
        </button>
      ) : (
        <p className="mt-6 rounded-2xl bg-bg p-4 font-semibold text-ink/60">
          {t.micUnsupported}
        </p>
      )}

      {supported && (
        <p className="mt-3 font-bold text-ink/50">
          {listening ? t.listeningNow : t.tapToSpeak}
        </p>
      )}

      {heard !== null && (
        <div
          className={`mt-5 rounded-2xl p-4 ${correct ? "bg-cta/10" : "bg-red-50"}`}
          aria-live="polite"
        >
          <p className="text-sm font-bold uppercase tracking-wide text-ink/50">
            {t.youSaid}
          </p>
          <p className="mt-1 text-2xl font-bold">{heard}</p>
          <p className={`mt-2 font-heading text-lg font-bold ${correct ? "text-cta-dark" : "text-red-600"}`}>
            {correct ? t.speakGreat : t.speakTry}
          </p>
        </div>
      )}
    </div>
  );
}
