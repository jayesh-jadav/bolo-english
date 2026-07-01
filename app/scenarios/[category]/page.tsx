"use client";

import Link from "next/link";
import { use, useEffect, useRef, useState } from "react";
import { notFound } from "next/navigation";
import { ui } from "@/lib/i18n";
import { useLanguage } from "@/components/LanguageContext";
import { getScenario } from "@/lib/scenarios";
import { speak } from "@/lib/tts";
import { recordActivity } from "@/lib/gamification";

type ChatMessage = { role: "user" | "assistant"; content: string };

type ReviewResult = {
  fluency: number;
  grammar: number;
  relevance: number;
  overall: number;
  summary: string;
  tips: string[];
  rewriteOriginal: string;
  rewriteBetter: string;
};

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

// Note: folder is [category] to match the existing dynamic-route param name.
export default function ScenarioChatPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: id } = use(params);
  const scenario = getScenario(id);
  const { lang } = useLanguage();
  const t = ui[lang];

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [listening, setListening] = useState(false);
  const [finished, setFinished] = useState(false);
  const [earned, setEarned] = useState(0);
  const [scoring, setScoring] = useState(false);
  const [review, setReview] = useState<ReviewResult | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const recRef = useRef<SpeechRecognitionLike | null>(null);

  // Seed the conversation with the character's opening line.
  useEffect(() => {
    if (scenario) setMessages([{ role: "assistant", content: scenario.opener }]);
  }, [scenario]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  if (!scenario) notFound();

  const send = async () => {
    const text = input.trim();
    if (!text || busy) return;
    const history: ChatMessage[] = [...messages, { role: "user", content: text }];
    setMessages([...history, { role: "assistant", content: "" }]);
    setInput("");
    setBusy(true);
    try {
      const res = await fetch("/api/scenario", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lang, scenarioId: scenario.id, messages: history }),
      });
      if (!res.ok || !res.body) throw new Error();
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let answer = "";
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        answer += decoder.decode(value, { stream: true });
        setMessages([...history, { role: "assistant", content: answer }]);
      }
      if (answer) speak(answer);
    } catch {
      setMessages([...history, { role: "assistant", content: "…" }]);
    } finally {
      setBusy(false);
    }
  };

  const dictate = () => {
    const rec = getRecognition();
    if (!rec) return;
    recRef.current = rec;
    rec.lang = "en-US";
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    setListening(true);
    rec.onresult = (e) => setInput(e.results[0]?.[0]?.transcript ?? "");
    rec.onerror = () => setListening(false);
    rec.onend = () => setListening(false);
    rec.start();
  };

  const finish = async () => {
    if (scoring || !scenario) return;
    const turns = messages.filter((m) => m.role === "user").length;
    if (!turns) return;
    setScoring(true);

    // Fallback XP (used if the AI scorecard is unavailable).
    let xp = Math.min(40, 8 + turns * 4);
    let rev: ReviewResult | null = null;
    try {
      const res = await fetch("/api/scenario-review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lang, scenarioId: scenario.id, messages }),
      });
      if (res.ok) {
        const data = (await res.json()) as ReviewResult & { error?: string };
        if (typeof data.overall === "number") {
          rev = data;
          xp = Math.round(10 + (data.overall / 100) * 30); // 10-40 by quality
        }
      }
    } catch {
      /* keep fallback XP, no scorecard */
    }

    recordActivity(xp);
    setEarned(xp);
    setReview(rev);
    setScoring(false);
    setFinished(true);
  };

  if (finished) {
    return (
      <div className="mx-auto max-w-lg">
        <div className="clay-card animate-pop p-6 text-center sm:p-8">
          <p className="float-slow my-1 text-5xl">{scenario.emoji}</p>
          <p className="font-heading text-2xl font-bold text-cta-dark">{t.practiceComplete}</p>
          <p className="mt-1 font-heading text-4xl font-bold text-primary">+{earned} {t.xp}</p>

          {review && (
            <div className="mt-6 text-left">
              <p className="mb-3 text-center text-sm font-bold uppercase tracking-wide text-ink/50">{t.scorecardTitle}</p>
              <div className="grid grid-cols-3 gap-3">
                <Metric label={t.fluencyLabel} value={review.fluency} />
                <Metric label={t.grammarLabel} value={review.grammar} />
                <Metric label={t.relevanceLabel} value={review.relevance} />
              </div>

              <div className="mt-4 rounded-2xl bg-cta/10 p-4 text-center">
                <p className="text-sm font-bold uppercase tracking-wide text-ink/50">{t.overallLabel}</p>
                <p className="font-heading text-4xl font-bold text-cta-dark">{review.overall}</p>
              </div>

              {review.summary && (
                <p className="mt-4 font-semibold text-ink/80">{review.summary}</p>
              )}

              {Array.isArray(review.tips) && review.tips.length > 0 && (
                <div className="mt-4">
                  <p className="text-sm font-bold uppercase tracking-wide text-ink/50">{t.scorecardTips}</p>
                  <ul className="mt-2 space-y-1.5">
                    {review.tips.map((tip, i) => (
                      <li key={i} className="flex gap-2 font-semibold text-ink/80">
                        <span className="text-cta-dark" aria-hidden="true">→</span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {review.rewriteOriginal && review.rewriteBetter && (
                <div className="mt-4 rounded-2xl bg-primary-soft/15 p-4">
                  <p className="text-sm font-bold uppercase tracking-wide text-ink/50">{t.scorecardRewrite}</p>
                  <p className="mt-1 font-semibold text-ink/50 line-through">{review.rewriteOriginal}</p>
                  <div className="mt-1 flex items-center justify-between gap-2">
                    <p className="font-heading text-lg font-bold text-primary">{review.rewriteBetter}</p>
                    <button
                      onClick={() => speak(review.rewriteBetter)}
                      className="shrink-0 text-cta-dark"
                      aria-label={t.listen}
                    >
                      🔊
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          <div className="mt-6 flex flex-col gap-3">
            <Link
              href="/scenarios"
              className="clay-btn animate-fade-up bg-primary px-6 py-3 font-bold text-white hover:bg-primary/90"
              style={{ "--d": "0.1s" } as React.CSSProperties}
            >
              {t.scenariosTitle}
            </Link>
            <Link href="/" className="clay-btn animate-fade-up bg-card px-6 py-3 font-bold text-ink hover:bg-primary-soft/20" style={{ "--d": "0.15s" } as React.CSSProperties}>
              {t.backToHome}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const canDictate = typeof window !== "undefined" && getRecognition() !== null;

  return (
    <div className="mx-auto flex max-w-2xl flex-col" style={{ minHeight: "75vh" }}>
      <div className="animate-fade-up mb-3 flex items-center gap-2">
        <span className="float-slow text-3xl" aria-hidden="true">{scenario.emoji}</span>
        <div>
          <h1 className="text-gradient font-heading text-xl font-bold text-primary sm:text-2xl">{scenario.title[lang]}</h1>
          <p className="text-sm font-semibold text-ink/60">🎯 {t.yourGoal}: {scenario.goal[lang]}</p>
        </div>
      </div>

      <div className="clay-card animate-fade-up flex flex-1 flex-col gap-3 overflow-y-auto p-4 sm:p-6" style={{ "--d": "0.08s" } as React.CSSProperties}>
        {messages.map((m, i) =>
          m.role === "user" ? (
            <div
              key={i}
              className="max-w-[85%] self-end rounded-2xl rounded-br-md bg-primary px-4 py-3 font-semibold text-white"
            >
              {m.content}
            </div>
          ) : (
            <div
              key={i}
              className="max-w-[85%] self-start rounded-2xl rounded-bl-md bg-primary-soft/20 px-4 py-3 font-semibold"
            >
              <button
                onClick={() => m.content && speak(m.content)}
                className="float-right ml-2 text-cta-dark"
                aria-label={t.listen}
              >
                🔊
              </button>
              {m.content || t.thinking}
            </div>
          ),
        )}
        <div ref={bottomRef} />
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          send();
        }}
        className="mt-3 flex gap-2"
      >
        {canDictate && (
          <button
            type="button"
            onClick={dictate}
            aria-label={t.tapToSpeak}
            className={`clay-btn px-4 py-3 font-bold text-white ${listening ? "animate-pulse bg-red-500" : "bg-primary hover:bg-primary/90"}`}
          >
            🎙️
          </button>
        )}
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t.typeReply}
          className="clay-card flex-1 rounded-full px-5 py-3 font-semibold outline-none focus:ring-4 focus:ring-primary-soft/50"
          autoComplete="off"
        />
        <button
          type="submit"
          disabled={busy || !input.trim()}
          className="clay-btn bg-cta px-5 py-3 font-bold text-white shadow-clay-green hover:bg-cta-dark disabled:opacity-50"
        >
          {busy ? "…" : t.send}
        </button>
      </form>

      <button
        onClick={finish}
        disabled={scoring || messages.filter((m) => m.role === "user").length === 0}
        className="clay-btn mt-3 bg-card px-6 py-2.5 font-bold text-primary hover:bg-primary-soft/20 disabled:opacity-40"
      >
        {scoring ? t.scoring : t.finishPractice}
      </button>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: number }) {
  const v = Math.max(0, Math.min(100, Math.round(value)));
  return (
    <div className="text-center">
      <div className="mx-auto flex h-20 w-full max-w-[64px] items-end overflow-hidden rounded-xl bg-bg">
        <div className="w-full rounded-t-xl bg-cta/80 transition-all" style={{ height: `${v}%` }} />
      </div>
      <p className="mt-1 font-heading text-lg font-bold text-ink">{v}</p>
      <p className="text-xs font-bold text-ink/50">{label}</p>
    </div>
  );
}
