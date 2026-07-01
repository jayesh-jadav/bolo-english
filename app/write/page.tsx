"use client";

import { useState } from "react";
import { ui } from "@/lib/i18n";
import { useLanguage } from "@/components/LanguageContext";
import { recordActivity } from "@/lib/gamification";
import SpeakButton from "@/components/SpeakButton";

type Tone = "concise" | "formal" | "friendly";
type WriteResult = { rewrite: string; changes: string[] };

/** Writing assistant: paste a work message, get a professional rewrite. */
export default function WritePage() {
  const { lang } = useLanguage();
  const t = ui[lang];

  const [input, setInput] = useState("");
  const [tone, setTone] = useState<Tone>("concise");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<WriteResult | null>(null);
  const [error, setError] = useState(false);
  const [copied, setCopied] = useState(false);

  const tones: { id: Tone; label: string }[] = [
    { id: "concise", label: t.toneConcise },
    { id: "formal", label: t.toneFormal },
    { id: "friendly", label: t.toneFriendly },
  ];

  const improve = async () => {
    const text = input.trim();
    if (!text || busy) return;
    setBusy(true);
    setError(false);
    setResult(null);
    setCopied(false);
    try {
      const res = await fetch("/api/write", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lang, text, tone }),
      });
      if (!res.ok) throw new Error();
      const data = (await res.json()) as WriteResult;
      setResult(data);
      recordActivity(5);
    } catch {
      setError(true);
    } finally {
      setBusy(false);
    }
  };

  const copy = async () => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result.rewrite);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked — ignore */
    }
  };

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="animate-fade-up text-gradient mb-1 font-heading text-2xl font-bold text-primary sm:text-3xl">{t.writeTitle}</h1>
      <p className="animate-fade-up mb-5 font-semibold text-ink/70" style={{ "--d": "0.08s" } as React.CSSProperties}>{t.writeIntro}</p>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          improve();
        }}
        className="clay-card p-5"
      >
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t.writePlaceholder2}
          rows={4}
          className="w-full resize-none rounded-2xl border-2 border-primary-soft/40 bg-card px-4 py-3 text-lg font-semibold text-ink focus:border-primary focus:outline-none"
        />

        <div className="mt-3">
          <p className="mb-1.5 text-sm font-bold uppercase tracking-wide text-ink/50">{t.toneLabel}</p>
          <div className="flex flex-wrap gap-2">
            {tones.map((tn) => (
              <button
                key={tn.id}
                type="button"
                onClick={() => setTone(tn.id)}
                aria-pressed={tone === tn.id}
                className={`clay-btn px-4 py-1.5 text-sm font-bold ${
                  tone === tn.id ? "bg-primary text-white" : "bg-card text-ink hover:bg-primary-soft/20"
                }`}
              >
                {tn.label}
              </button>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={busy || !input.trim()}
          className="clay-btn mt-4 w-full bg-cta px-6 py-3 font-bold text-white shadow-clay-green hover:bg-cta-dark disabled:opacity-50"
        >
          {busy ? t.thinking : t.improveBtn}
        </button>
      </form>

      {error && (
        <p className="mt-4 rounded-2xl bg-red-50 p-4 font-semibold text-red-600">{t.coachError}</p>
      )}

      {result && (
        <div className="mt-5 space-y-4">
          <div className="animate-fade-up clay-card border-l-4 border-cta p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm font-bold uppercase tracking-wide text-cta-dark">{t.rewriteLabel}</p>
              <div className="flex gap-2">
                <SpeakButton text={result.rewrite} label={t.listen} />
                <button
                  onClick={copy}
                  className="clay-btn bg-card px-3 py-1.5 text-sm font-bold text-primary hover:bg-primary-soft/20"
                >
                  {copied ? t.copiedBtn : t.copyBtn}
                </button>
              </div>
            </div>
            <p className="mt-2 whitespace-pre-wrap text-lg font-semibold text-ink">{result.rewrite}</p>
          </div>

          {Array.isArray(result.changes) && result.changes.length > 0 && (
            <div className="animate-fade-up clay-card p-5" style={{ "--d": "0.05s" } as React.CSSProperties}>
              <p className="text-sm font-bold uppercase tracking-wide text-ink/50">{t.changesLabel}</p>
              <ul className="mt-2 space-y-1.5">
                {result.changes.map((c, i) => (
                  <li key={i} className="flex gap-2 font-semibold text-ink/80">
                    <span className="text-cta-dark" aria-hidden="true">→</span>
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
