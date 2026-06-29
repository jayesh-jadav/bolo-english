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

  const finish = () => {
    const turns = messages.filter((m) => m.role === "user").length;
    const xp = Math.min(40, 8 + turns * 4);
    recordActivity(xp);
    setEarned(xp);
    setFinished(true);
  };

  if (finished) {
    return (
      <div className="mx-auto max-w-md text-center">
        <div className="clay-card animate-pop p-10">
          <p className="float-slow my-2 text-6xl">{scenario.emoji}</p>
          <p className="font-heading text-2xl font-bold text-cta-dark">{t.practiceComplete}</p>
          <p className="mt-2 font-heading text-4xl font-bold text-primary">+{earned} {t.xp}</p>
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
        disabled={messages.filter((m) => m.role === "user").length === 0}
        className="clay-btn mt-3 bg-card px-6 py-2.5 font-bold text-primary hover:bg-primary-soft/20 disabled:opacity-40"
      >
        {t.finishPractice}
      </button>
    </div>
  );
}
