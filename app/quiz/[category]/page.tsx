"use client";

import Link from "next/link";
import { use, useEffect, useMemo, useState } from "react";
import { notFound } from "next/navigation";
import { getCategory, type WordItem } from "@/lib/lessons";
import { ui } from "@/lib/i18n";
import { useLanguage } from "@/components/LanguageContext";
import SpeakButton from "@/components/SpeakButton";

type Question = {
  prompt: WordItem;
  options: WordItem[];
};

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function QuizPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = use(params);
  const cat = getCategory(category);
  const { lang } = useLanguage();
  const t = ui[lang];

  const [questions, setQuestions] = useState<Question[]>([]);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const items = useMemo(() => cat?.items ?? [], [cat]);

  useEffect(() => {
    if (!items.length) return;
    const qs = shuffle(items).map((prompt) => {
      const wrong = shuffle(items.filter((i) => i.en !== prompt.en)).slice(0, 3);
      return { prompt, options: shuffle([prompt, ...wrong]) };
    });
    setQuestions(qs);
  }, [items]);

  if (!cat) notFound();
  if (!questions.length) return null;

  const q = questions[index];
  const promptText = lang === "gu" ? q.prompt.gu : q.prompt.hi;

  const pick = (en: string) => {
    if (picked) return;
    setPicked(en);
    if (en === q.prompt.en) setScore((s) => s + 1);
  };

  const next = () => {
    if (index + 1 >= questions.length) {
      const finalScore = score;
      const prev = Number(localStorage.getItem(`bolo-score-${cat.slug}`) ?? -1);
      if (finalScore > prev) {
        localStorage.setItem(`bolo-score-${cat.slug}`, String(finalScore));
      }
      setDone(true);
    } else {
      setIndex((i) => i + 1);
      setPicked(null);
    }
  };

  const restart = () => {
    setQuestions((qs) => shuffle(qs).map((q) => ({ ...q, options: shuffle(q.options) })));
    setIndex(0);
    setPicked(null);
    setScore(0);
    setDone(false);
  };

  if (done) {
    return (
      <div className="mx-auto max-w-md text-center">
        <div className="clay-card p-10">
          <p className="font-heading text-2xl font-bold text-primary">{t.yourScore}</p>
          <p className="my-4 font-heading text-6xl font-bold text-cta">
            {score}/{questions.length}
          </p>
          <div className="mt-6 flex flex-col gap-3">
            <button
              onClick={restart}
              className="clay-btn bg-primary px-6 py-3 font-bold text-white hover:bg-primary/90"
            >
              {t.tryAgain}
            </button>
            <Link
              href="/"
              className="clay-btn bg-white px-6 py-3 font-bold text-ink hover:bg-primary-soft/20"
            >
              {t.backToHome}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="font-heading text-2xl font-bold text-primary sm:text-3xl">
          {t.quiz}: {cat.title[lang]}
        </h1>
        <p className="font-bold text-ink/60" aria-live="polite">
          {index + 1} {t.of} {questions.length}
        </p>
      </div>

      <div className="clay-card p-8">
        <p className="text-sm font-bold uppercase tracking-wide text-ink/50">
          {t.whichWordMeans}
        </p>
        <p className="mt-2 font-heading text-3xl font-bold sm:text-4xl">{promptText}</p>

        <div className="mt-6 grid gap-3 sm:grid-cols-2" role="group" aria-label={t.chooseAnswer}>
          {q.options.map((opt) => {
            const isCorrect = opt.en === q.prompt.en;
            const isPicked = picked === opt.en;
            let cls = "bg-white text-ink hover:bg-primary-soft/20";
            if (picked) {
              if (isCorrect) cls = "bg-cta text-white shadow-clay-green";
              else if (isPicked) cls = "bg-red-500 text-white";
              else cls = "bg-white text-ink/40";
            }
            return (
              <button
                key={opt.en}
                onClick={() => pick(opt.en)}
                disabled={!!picked}
                className={`clay-btn px-5 py-4 text-lg font-bold ${cls} ${picked ? "cursor-default" : ""}`}
              >
                {opt.en}
              </button>
            );
          })}
        </div>

        {picked && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3" aria-live="polite">
            <p className="text-lg font-bold">
              {picked === q.prompt.en ? (
                <span className="text-cta-dark">{t.correct}</span>
              ) : (
                <span className="text-red-600">
                  {t.wrong} <span className="text-ink">{q.prompt.en}</span>
                </span>
              )}
            </p>
            <div className="flex gap-2">
              <SpeakButton text={q.prompt.en} label={t.listen} />
              <button
                onClick={next}
                className="clay-btn bg-primary px-6 py-2 font-bold text-white hover:bg-primary/90"
              >
                {t.next} →
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
