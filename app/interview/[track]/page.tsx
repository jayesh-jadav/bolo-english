"use client";

import Link from "next/link";
import { use, useEffect, useRef, useState } from "react";
import { notFound } from "next/navigation";
import { ui } from "@/lib/i18n";
import { useLanguage } from "@/components/LanguageContext";
import { getInterviewTrack } from "@/lib/interview";
import { speak } from "@/lib/tts";
import { recordActivity } from "@/lib/gamification";

type ChatMessage = { role: "user" | "assistant"; content: string };

type InterviewReview = {
  communication: number;
  structure: number;
  technical: number;
  confidence: number;
  overall: number;
  verdict: string;
  strengths: string[];
  improvements: string[];
  weakQuestion: string;
  modelAnswer: string;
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

export default function InterviewChatPage({
  params,
}: {
  params: Promise<{ track: string }>;
}) {
  const { track: id } = use(params);
  const track = getInterviewTrack(id);
  const { lang } = useLanguage();
  const t = ui[lang];

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [listening, setListening] = useState(false);
  const [finished, setFinished] = useState(false);
  const [earned, setEarned] = useState(0);
  const [scoring, setScoring] = useState(false);
  const [review, setReview] = useState<InterviewReview | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const recRef = useRef<SpeechRecognitionLike | null>(null);

  useEffect(() => {
    if (track) setMessages([{ role: "assistant", content: track.opener }]);
  }, [track]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  if (!track) notFound();

  const send = async () => {
    const text = input.trim();
    if (!text || busy) return;
    const history: ChatMessage[] = [...messages, { role: "user", content: text }];
    setMessages([...history, { role: "assistant", content: "" }]);
    setInput("");
    setBusy(true);
    try {
      const res = await fetch("/api/interview", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lang, trackId: track.id, messages: history }),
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
    if (scoring || !track) return;
    const turns = messages.filter((m) => m.role === "user").length;
    if (!turns) return;
    setScoring(true);

    let xp = Math.min(50, 10 + turns * 5);
    let rev: InterviewReview | null = null;
    try {
      const res = await fetch("/api/interview-review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lang, trackId: track.id, messages }),
      });
      if (res.ok) {
        const data = (await res.json()) as InterviewReview & { error?: string };
        if (typeof data.overall === "number") {
          rev = data;
          xp = Math.round(15 + (data.overall / 100) * 35); // 15-50 by quality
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
          <p className="float-slow my-1 text-5xl">{track.emoji}</p>
          <p className="font-heading text-2xl font-bold text-cta-dark">{t.practiceComplete}</p>
          <p className="mt-1 font-heading text-4xl font-bold text-primary">+{earned} {t.xp}</p>

          {review && (
            <div className="mt-6 text-left">
              <div className="grid grid-cols-4 gap-2">
                <Metric label={t.communicationLabel} value={review.communication} />
                <Metric label={t.structureLabel} value={review.structure} />
                <Metric label={t.technicalLabel} value={review.technical} />
                <Metric label={t.confidenceLabel} value={review.confidence} />
              </div>

              <div className="mt-4 rounded-2xl bg-cta/10 p-4 text-center">
                <p className="text-sm font-bold uppercase tracking-wide text-ink/50">{t.overallLabel}</p>
                <p className="font-heading text-4xl font-bold text-cta-dark">{review.overall}</p>
                {review.verdict && <p className="mt-1 font-semibold text-ink/80">{review.verdict}</p>}
              </div>

              {Array.isArray(review.strengths) && review.strengths.length > 0 && (
                <div className="mt-4">
                  <p className="text-sm font-bold uppercase tracking-wide text-ink/50">{t.strengthsLabel}</p>
                  <ul className="mt-2 space-y-1.5">
                    {review.strengths.map((s, i) => (
                      <li key={i} className="flex gap-2 font-semibold text-ink/80">
                        <span className="text-cta-dark" aria-hidden="true">✓</span>
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {Array.isArray(review.improvements) && review.improvements.length > 0 && (
                <div className="mt-4">
                  <p className="text-sm font-bold uppercase tracking-wide text-ink/50">{t.improvementsLabel}</p>
                  <ul className="mt-2 space-y-1.5">
                    {review.improvements.map((s, i) => (
                      <li key={i} className="flex gap-2 font-semibold text-ink/80">
                        <span className="text-primary" aria-hidden="true">→</span>
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {review.weakQuestion && review.modelAnswer && (
                <div className="mt-4 rounded-2xl bg-primary-soft/15 p-4">
                  <p className="text-sm font-bold uppercase tracking-wide text-ink/50">{t.modelAnswerLabel}</p>
                  <p className="mt-1 text-sm font-bold text-ink/60">“{review.weakQuestion}”</p>
                  <div className="mt-2 flex items-start justify-between gap-2">
                    <p className="font-semibold text-primary">{review.modelAnswer}</p>
                    <button
                      onClick={() => speak(review.modelAnswer)}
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
              href="/interview"
              className="clay-btn animate-fade-up bg-primary px-6 py-3 font-bold text-white hover:bg-primary/90"
              style={{ "--d": "0.1s" } as React.CSSProperties}
            >
              {t.interviewTitle}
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
        <span className="float-slow text-3xl" aria-hidden="true">{track.emoji}</span>
        <div>
          <h1 className="text-gradient font-heading text-xl font-bold text-primary sm:text-2xl">{track.title[lang]}</h1>
          <p className="text-sm font-semibold text-ink/60">🎯 {t.interviewFocus}: {track.focus[lang]}</p>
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
        {scoring ? t.scoring : t.endInterview}
      </button>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: number }) {
  const v = Math.max(0, Math.min(100, Math.round(value)));
  return (
    <div className="text-center">
      <div className="mx-auto flex h-16 w-full max-w-[56px] items-end overflow-hidden rounded-xl bg-bg">
        <div className="w-full rounded-t-xl bg-cta/80 transition-all" style={{ height: `${v}%` }} />
      </div>
      <p className="mt-1 font-heading text-base font-bold text-ink">{v}</p>
      <p className="text-[10px] font-bold leading-tight text-ink/50">{label}</p>
    </div>
  );
}
