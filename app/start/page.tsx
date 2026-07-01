"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { categories } from "@/lib/lessons";
import { ui } from "@/lib/i18n";
import { useLanguage } from "@/components/LanguageContext";
import { useLevel } from "@/components/LevelContext";
import { applyPlacement } from "@/lib/skill";
import {
  saveLearner,
  goalLabel,
  goalEmoji,
  GOALS,
  TIME_OPTIONS,
  type Goal,
  type DailyMinutes,
} from "@/lib/learner";
import { levelLabel, levelEmoji, levelFocus, type Level } from "@/lib/levels";
import { placementQuestions, placementStage, type Placement } from "@/lib/placement";

type Phase = "placement" | "name" | "goal" | "time" | "result";

/** Shared onboarding card frame with a progress-dot row. Hoisted to module
 * scope so the inner form inputs keep their state/focus across re-renders. */
function Shell({
  heading,
  title,
  dotIndex,
  totalSteps,
  children,
}: {
  heading: string;
  title: string;
  dotIndex: number;
  totalSteps: number;
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-xl">
      <div className="mb-6 text-center animate-fade-up">
        <h1 className="font-heading text-3xl font-bold text-primary text-gradient">{heading}</h1>
      </div>
      <div className="clay-card p-8 animate-fade-up" style={{ "--d": "0.08s" } as React.CSSProperties}>
        <div className="mb-6 flex justify-center gap-2">
          {Array.from({ length: totalSteps }).map((_, i) => (
            <span
              key={i}
              className={`h-2.5 w-2.5 rounded-full ${i <= dotIndex ? "bg-primary" : "bg-primary-soft/30"}`}
            />
          ))}
        </div>
        <p className="text-center font-heading text-2xl font-bold animate-fade-up" style={{ "--d": "0.12s" } as React.CSSProperties}>{title}</p>
        <div className="mt-6">{children}</div>
      </div>
    </div>
  );
}

export default function StartPage() {
  const router = useRouter();
  const { lang } = useLanguage();
  const { setChoice } = useLevel();
  const t = ui[lang];

  const [phase, setPhase] = useState<Phase>("placement");
  const [step, setStep] = useState(0); // index within the placement questions
  const [answers, setAnswers] = useState<Partial<Placement>>({});
  const [name, setName] = useState("");
  const [stage, setStage] = useState<Level | null>(null);

  // total dots across the whole onboarding (placement Qs + 3 profile steps)
  const totalSteps = placementQuestions.length + 3;
  const dotIndex =
    phase === "placement"
      ? step
      : phase === "name"
        ? placementQuestions.length
        : phase === "goal"
          ? placementQuestions.length + 1
          : placementQuestions.length + 2;

  const answerPlacement = (key: keyof Placement, value: string) => {
    const next = { ...answers, [key]: value } as Partial<Placement>;
    setAnswers(next);
    if (step < placementQuestions.length - 1) {
      setStep(step + 1);
      return;
    }
    // Last placement answer → compute and save the starting stage.
    const result = placementStage(next as Placement);
    applyPlacement(result, categories.map((c) => c.slug));
    setChoice(null);
    setStage(result);
    setPhase("name");
  };

  const submitName = () => {
    saveLearner({ name: name.trim() });
    setPhase("goal");
  };

  const chooseGoal = (g: Goal) => {
    saveLearner({ goal: g });
    setPhase("time");
  };

  const chooseTime = (m: DailyMinutes) => {
    saveLearner({ dailyMinutes: m });
    setPhase("result");
  };

  const shellProps = { heading: t.placementTitle, dotIndex, totalSteps };

  if (phase === "placement") {
    const current = placementQuestions[step];
    return (
      <Shell {...shellProps} title={current.q[lang]}>
        <div className="grid gap-3">
          {current.options.map((opt, i) => (
            <button
              key={opt.value}
              onClick={() => answerPlacement(current.key, opt.value)}
              style={{ "--d": `${i * 0.05}s` } as React.CSSProperties}
              className="clay-btn clay-card--interactive group animate-pop bg-card px-5 py-4 text-lg font-bold text-ink hover:bg-primary-soft/20"
            >
              {opt.label[lang]}
            </button>
          ))}
        </div>
      </Shell>
    );
  }

  if (phase === "name") {
    return (
      <Shell {...shellProps} title={t.askName}>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            submitName();
          }}
          className="flex flex-col gap-4"
        >
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t.namePlaceholder}
            autoFocus
            className="w-full rounded-2xl border-2 border-primary-soft/40 bg-card px-5 py-4 text-center text-xl font-bold text-ink focus:border-primary focus:outline-none"
          />
          <button
            type="submit"
            className="group clay-btn bg-cta px-6 py-3 font-bold text-white shadow-clay-green hover:bg-cta-dark"
          >
            {t.next} <span className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">→</span>
          </button>
          <button
            type="button"
            onClick={() => setPhase("goal")}
            className="text-sm font-bold text-ink/50 hover:underline"
          >
            {t.skip}
          </button>
        </form>
      </Shell>
    );
  }

  if (phase === "goal") {
    return (
      <Shell {...shellProps} title={t.askGoal}>
        <div className="grid gap-3">
          {GOALS.map((g, i) => (
            <button
              key={g}
              onClick={() => chooseGoal(g)}
              style={{ "--d": `${i * 0.05}s` } as React.CSSProperties}
              className="clay-btn clay-card--interactive group animate-pop flex items-center gap-3 bg-card px-5 py-4 text-lg font-bold text-ink hover:bg-primary-soft/20"
            >
              <span className="text-2xl transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110" aria-hidden="true">{goalEmoji[g]}</span>
              {goalLabel[g][lang]}
            </button>
          ))}
        </div>
      </Shell>
    );
  }

  if (phase === "time") {
    return (
      <Shell {...shellProps} title={t.askTime}>
        <div className="grid grid-cols-2 gap-3">
          {TIME_OPTIONS.map((m, i) => (
            <button
              key={m}
              onClick={() => chooseTime(m)}
              style={{ "--d": `${i * 0.05}s` } as React.CSSProperties}
              className="clay-btn clay-card--interactive group animate-pop bg-card px-5 py-6 text-center font-bold text-ink hover:bg-primary-soft/20"
            >
              <span className="block font-heading text-3xl text-primary transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110">{m}</span>
              <span className="text-sm text-ink/60">{t.minPerDay}</span>
            </button>
          ))}
        </div>
      </Shell>
    );
  }

  // result
  return (
    <div className="mx-auto max-w-md text-center">
      <div className="clay-card p-10 animate-fade-up">
        <p className="text-lg font-bold text-ink/60">{t.weStartYou}</p>
        <p className="my-4 text-6xl float-slow">{stage ? levelEmoji[stage] : "🎉"}</p>
        <p className="font-heading text-3xl font-bold text-primary">
          {stage ? levelLabel[stage][lang] : ""}
        </p>
        {stage && <p className="mt-1 font-semibold text-ink/60">{levelFocus[stage][lang]}</p>}
        <button
          onClick={() => router.push("/")}
          className="group clay-btn mt-8 w-full bg-cta px-6 py-3 font-bold text-white shadow-clay-green hover:bg-cta-dark"
        >
          {t.startLearning} <span className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  );
}
