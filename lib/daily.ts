"use client";

import { today } from "@/lib/gamification";

/**
 * Daily Challenge tracking. A single bite-sized task per day gives the learner
 * one clear reason to open the app and is the main driver of the streak. We only
 * track completion here (one challenge per local day); the page itself builds
 * the task from the learner's weakest topic.
 */

const KEY = "bolo-daily-v1";

type DailyState = {
  lastDoneDay: string | null;
  /** completed days, newest kept first, capped */
  doneDays: string[];
};

function read(): DailyState {
  if (typeof window === "undefined") return { lastDoneDay: null, doneDays: [] };
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { lastDoneDay: null, doneDays: [] };
    const parsed = JSON.parse(raw) as Partial<DailyState>;
    return { lastDoneDay: parsed.lastDoneDay ?? null, doneDays: parsed.doneDays ?? [] };
  } catch {
    return { lastDoneDay: null, doneDays: [] };
  }
}

export function isDailyDone(): boolean {
  return read().lastDoneDay === today();
}

export function markDailyDone() {
  if (typeof window === "undefined") return;
  const s = read();
  const day = today();
  if (s.lastDoneDay === day) return;
  s.lastDoneDay = day;
  s.doneDays = [day, ...s.doneDays.filter((d) => d !== day)].slice(0, 60);
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch {
    /* ignore */
  }
}

/** Bonus XP for finishing the daily challenge (on top of the quiz XP). */
export const DAILY_BONUS_XP = 20;
