"use client";

import type { Lang } from "@/lib/i18n";

/**
 * The learner's identity and intent, captured during onboarding. This is kept
 * separate from the per-category skill model (lib/skill.ts) and the streak/XP
 * model (lib/gamification.ts): this file answers "who is this person and why
 * are they here", which we use to greet them by name, set a daily goal and
 * surface the modules most relevant to their goal.
 */

export type Goal = "speak" | "work" | "travel" | "school" | "exam";

/** Minutes the learner commits to per day — drives the daily XP goal. */
export type DailyMinutes = 5 | 10 | 15 | 30;

export type Learner = {
  name: string;
  goal: Goal | null;
  dailyMinutes: DailyMinutes;
};

const KEY = "bolo-learner-v1";

const empty = (): Learner => ({ name: "", goal: null, dailyMinutes: 10 });

export function loadLearner(): Learner {
  if (typeof window === "undefined") return empty();
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return empty();
    return { ...empty(), ...(JSON.parse(raw) as Partial<Learner>) };
  } catch {
    return empty();
  }
}

export function saveLearner(patch: Partial<Learner>) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(KEY, JSON.stringify({ ...loadLearner(), ...patch }));
  } catch {
    /* ignore quota / disabled storage */
  }
}

/** Daily XP goal derived from the time the learner committed to. */
export function dailyGoalXp(min: DailyMinutes): number {
  return min * 6; // ~6 XP/min of focused practice
}

type T = { en: string; gu: string; hi: string };

export const goalLabel: Record<Goal, T> = {
  speak: {
    en: "Speak confidently",
    gu: "આત્મવિશ્વાસથી બોલવું",
    hi: "आत्मविश्वास से बोलना",
  },
  work: {
    en: "Office & interviews",
    gu: "ઓફિસ અને ઇન્ટરવ્યૂ",
    hi: "ऑफिस और इंटरव्यू",
  },
  travel: { en: "Travel & daily life", gu: "મુસાફરી અને રોજિંદું", hi: "यात्रा और रोज़मर्रा" },
  school: { en: "School / kids", gu: "શાળા / બાળકો", hi: "स्कूल / बच्चे" },
  exam: { en: "Exam preparation", gu: "પરીક્ષાની તૈયારી", hi: "परीक्षा की तैयारी" },
};

export const goalEmoji: Record<Goal, string> = {
  speak: "🗣️",
  work: "💼",
  travel: "✈️",
  school: "🎒",
  exam: "📝",
};

export const GOALS: Goal[] = ["speak", "work", "travel", "school", "exam"];
export const TIME_OPTIONS: DailyMinutes[] = [5, 10, 15, 30];

/** A short, localised greeting for the dashboard header. */
export function greeting(name: string, lang: Lang): string {
  const who = name.trim();
  if (lang === "hi") return who ? `नमस्ते, ${who}!` : "नमस्ते!";
  return who ? `નમસ્તે, ${who}!` : "નમસ્તે!";
}
