"use client";

import { useEffect, useRef, useState } from "react";
import { ui } from "@/lib/i18n";
import { useLanguage } from "@/components/LanguageContext";
import { scoreSpeech, speakingXp, type SpeakScore } from "@/lib/speaking";
import { recordActivity } from "@/lib/gamification";
import SpeakButton from "@/components/SpeakButton";

// A graded bank of read-aloud sentences for pronunciation practice.
const SENTENCES = [
  "Hello, how are you today?",
  "My name is Raj and I am from India.",
  "I would like a cup of tea, please.",
  "Can you tell me the way to the station?",
  "I usually wake up early in the morning.",
  "She is working on a very important project.",
  "We should finish this report before the meeting.",
  "Thank you for your help, I really appreciate it.",
  "Could you please explain that one more time?",
  "I am looking forward to meeting you next week.",
];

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

export default function SpeakingPage() {
  const { lang } = useLanguage();
  const t = ui[lang];

  const [supported, setSupported] = useState(true);
  const [idx, setIdx] = useState(0);
  const [listening, setListening] = useState(false);
  const [heard, setHeard] = useState<string | null>(null);
  const [score, setScore] = useState<SpeakScore | null>(null);
  const recRef = useRef<SpeechRecognitionLike | null>(null);
  const startRef = useRef(0);

  useEffect(() => {
    setSupported(getRecognition() !== null);
    return () => recRef.current?.stop();
  }, []);

  const sentence = SENTENCES[idx];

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
    setScore(null);
    setListening(true);
    startRef.current = performance.now();
    rec.onresult = (e) => {
      const said = e.results[0]?.[0]?.transcript ?? "";
      const ms = performance.now() - startRef.current;
      setHeard(said);
      const s = scoreSpeech(sentence, said, ms);
      setScore(s);
      recordActivity(speakingXp(s));
    };
    rec.onerror = () => setListening(false);
    rec.onend = () => setListening(false);
    rec.start();
  };

  const nextSentence = () => {
    setHeard(null);
    setScore(null);
    setIdx((i) => (i + 1) % SENTENCES.length);
  };

  const tipText: Record<SpeakScore["tip"], string> = {
    great: t.tipGreat,
    good: t.tipGood,
    slow: t.tipSlow,
    unclear: t.tipUnclear,
  };

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="mb-1 text-gradient font-heading text-2xl font-bold text-primary sm:text-3xl animate-fade-up">{t.speakingTitle}</h1>
      <p className="mb-5 font-semibold text-ink/70 animate-fade-up" style={{ "--d": "0.1s" } as React.CSSProperties}>{t.speakingIntro}</p>

      <div className="clay-card p-8 text-center animate-fade-up" style={{ "--d": "0.2s" } as React.CSSProperties}>
        <p className="text-sm font-bold uppercase tracking-wide text-ink/50">{t.readAloud}</p>
        <p className="mt-3 font-heading text-2xl font-bold text-ink sm:text-3xl">{sentence}</p>
        <div className="mt-4 flex justify-center">
          <SpeakButton text={sentence} label={t.listen} />
        </div>

        {supported ? (
          <button
            onClick={listen}
            disabled={listening}
            aria-label={t.tapToSpeak}
            className={`clay-btn mx-auto mt-8 flex h-24 w-24 items-center justify-center rounded-full text-white ${
              listening ? "animate-pulse bg-red-500" : "bg-primary hover:bg-primary/90"
            }`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-12 w-12" aria-hidden="true">
              <path d="M8.25 4.5a3.75 3.75 0 1 1 7.5 0v8.25a3.75 3.75 0 1 1-7.5 0V4.5Z" />
              <path d="M6 10.5a.75.75 0 0 1 .75.75v1.5a5.25 5.25 0 1 0 10.5 0v-1.5a.75.75 0 0 1 1.5 0v1.5a6.751 6.751 0 0 1-6 6.709v2.291h3a.75.75 0 0 1 0 1.5h-7.5a.75.75 0 0 1 0-1.5h3v-2.291a6.751 6.751 0 0 1-6-6.709v-1.5A.75.75 0 0 1 6 10.5Z" />
            </svg>
          </button>
        ) : (
          <p className="mt-6 rounded-2xl bg-bg p-4 font-semibold text-ink/60">{t.micUnsupported}</p>
        )}
        {supported && <p className="mt-3 font-bold text-ink/50">{listening ? t.listeningNow : t.tapToSpeak}</p>}
      </div>

      {heard !== null && score && (
        <div className="clay-card mt-5 p-6 animate-fade-up" aria-live="polite">
          <p className="text-sm font-bold uppercase tracking-wide text-ink/50">{t.youSaid}</p>
          <p className="mt-1 text-xl font-bold text-ink">{heard}</p>

          <div className="mt-5 grid grid-cols-3 gap-3 text-center">
            <ScoreBar label={t.pronunciationLabel} value={score.pronunciation} />
            <ScoreBar label={t.fluencyLabel} value={score.fluency} />
            <ScoreBar label={t.confidenceLabel} value={score.confidence} />
          </div>

          <div className="mt-5 rounded-2xl bg-cta/10 p-4 text-center">
            <p className="text-sm font-bold uppercase tracking-wide text-ink/50">{t.overallLabel}</p>
            <p className="font-heading text-4xl font-bold text-cta-dark">{score.overall}</p>
            <p className="mt-1 font-semibold text-ink/80">{tipText[score.tip]}</p>
          </div>

          <button
            onClick={nextSentence}
            className="clay-btn group mt-5 w-full bg-primary px-6 py-3 font-bold text-white hover:bg-primary/90"
          >
            {t.nextSentence}{" "}
            <span className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">→</span>
          </button>
        </div>
      )}
    </div>
  );
}

function ScoreBar({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <div className="mx-auto h-20 w-full max-w-[64px] overflow-hidden rounded-xl bg-bg flex items-end">
        <div className="w-full rounded-t-xl bg-cta/80 transition-all" style={{ height: `${value}%` }} />
      </div>
      <p className="mt-1 font-heading text-lg font-bold text-ink">{value}</p>
      <p className="text-xs font-bold text-ink/50">{label}</p>
    </div>
  );
}
