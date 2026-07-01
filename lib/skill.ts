"use client";

import {
  type Level,
  LEVELS,
  levelIndex,
  nextLevel,
  prevLevel,
  isTopLevel,
} from "@/lib/levels";

/**
 * Adaptive learning engine (client-side, localStorage-backed).
 *
 * It models each learner's *strength per category* and an overall *pace*, then
 * uses them to (a) move a learner up/down levels automatically, (b) size each
 * lesson to the learner (fast learners get more cards, careful learners fewer
 * with more repetition) and (c) recommend what to study next. Every user thus
 * progresses on their own track instead of a single fixed path.
 */

export type Pace = "careful" | "steady" | "fast";

export type CatProgress = {
  /** the learner's current working level for this category */
  level: Level;
  /** quizzes taken at the current level since last level change */
  attempts: number;
  /** last few accuracy percentages (0-100), newest last, capped at 5 */
  recent: number[];
  /** levels the learner has already mastered and moved beyond */
  mastered: Level[];
};

export type Profile = {
  cats: Record<string, CatProgress>;
  totalQuizzes: number;
  totalCorrect: number;
  totalQuestions: number;
  /** stage the learner starts new topics at (set by the placement quiz) */
  startStage: Level;
  /** whether the learner has completed the placement quiz */
  onboarded: boolean;
};

export type RecordResult = {
  accuracy: number;
  leveledUp: boolean;
  leveledDown: boolean;
  level: Level;
  pace: Pace;
};

const KEY = "bolo-skill-v3"; // v3: professional CEFR ladder (was child-grade stages)

const PROMOTE_AT = 80; // avg accuracy % to move up a stage
const DEMOTE_AT = 40; // avg accuracy % to drop back a stage
const RECENT_CAP = 5;

const emptyProfile = (): Profile => ({
  cats: {},
  totalQuizzes: 0,
  totalCorrect: 0,
  totalQuestions: 0,
  startStage: "conversational",
  onboarded: false,
});

const freshCat = (start: Level = "conversational"): CatProgress => ({
  level: start,
  attempts: 0,
  recent: [],
  mastered: [],
});

export function loadProfile(): Profile {
  if (typeof window === "undefined") return emptyProfile();
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return emptyProfile();
    return { ...emptyProfile(), ...(JSON.parse(raw) as Profile) };
  } catch {
    return emptyProfile();
  }
}

function saveProfile(p: Profile) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(KEY, JSON.stringify(p));
  } catch {
    /* ignore quota / disabled storage */
  }
}

export function getProgress(slug: string, profile?: Profile): CatProgress {
  const p = profile ?? loadProfile();
  return p.cats[slug] ?? freshCat(p.startStage);
}

export function isOnboarded(profile?: Profile): boolean {
  return (profile ?? loadProfile()).onboarded;
}

/**
 * Apply the placement-quiz result: remember the starting stage, mark the
 * learner onboarded, and align every category to that stage.
 */
export function applyPlacement(stage: Level, slugs: string[] = []) {
  const p = loadProfile();
  p.startStage = stage;
  p.onboarded = true;
  for (const slug of slugs) {
    p.cats[slug] = { ...freshCat(stage) };
  }
  saveProfile(p);
}

const avg = (xs: number[]) =>
  xs.length ? Math.round(xs.reduce((a, b) => a + b, 0) / xs.length) : 0;

/** Overall pace from how accurately the learner answers across everything. */
export function getPace(profile?: Profile): Pace {
  const p = profile ?? loadProfile();
  if (p.totalQuestions < 4) return "steady";
  const acc = p.totalCorrect / p.totalQuestions;
  if (acc >= 0.85) return "fast";
  if (acc >= 0.6) return "steady";
  return "careful";
}

/**
 * How many cards/questions to generate for this learner. Fast learners get
 * more material per session; careful learners get fewer, repeated more often.
 */
export function adaptiveCount(pace: Pace, base = 8): number {
  const n = pace === "fast" ? base + 4 : pace === "careful" ? base - 2 : base;
  return Math.min(12, Math.max(4, n));
}

/** 0-100 mastery across all three levels, for progress bars. */
export function masteryPercent(slug: string, profile?: Profile): number {
  const c = getProgress(slug, profile);
  const band = 100 / LEVELS.length;
  const masteredBands = c.mastered.length * band;
  const current = isAllMastered(c) ? 0 : (avg(c.recent) / 100) * band;
  return Math.min(100, Math.round(masteredBands + current));
}

const isAllMastered = (c: CatProgress) => c.mastered.length >= LEVELS.length;

/** Record a finished quiz and adapt the learner's level. */
export function recordQuiz(
  slug: string,
  level: Level,
  correct: number,
  total: number,
): RecordResult {
  const p = loadProfile();
  const c = { ...(p.cats[slug] ?? freshCat(p.startStage)) };
  // Keep the working level in sync with the level actually played.
  c.level = level;

  const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;
  c.recent = [...c.recent, accuracy].slice(-RECENT_CAP);
  c.attempts += 1;

  const a = avg(c.recent);
  let leveledUp = false;
  let leveledDown = false;

  if (a >= PROMOTE_AT && c.recent.length >= 2 && !isTopLevel(c.level)) {
    if (!c.mastered.includes(c.level)) c.mastered.push(c.level);
    c.level = nextLevel(c.level);
    c.attempts = 0;
    c.recent = [];
    leveledUp = true;
  } else if (a <= DEMOTE_AT && c.recent.length >= 2 && levelIndex(c.level) > 0) {
    c.level = prevLevel(c.level);
    c.attempts = 0;
    c.recent = [];
    leveledDown = true;
  }

  p.cats[slug] = c;
  p.totalQuizzes += 1;
  p.totalCorrect += correct;
  p.totalQuestions += total;
  saveProfile(p);

  return { accuracy, leveledUp, leveledDown, level: c.level, pace: getPace(p) };
}

/** Suggest what to practise next: the category the learner is weakest at. */
export function getRecommendation(
  slugs: string[],
  profile?: Profile,
): { slug: string; level: Level } | null {
  const p = profile ?? loadProfile();
  if (!slugs.length) return null;
  const ranked = [...slugs].sort(
    (a, b) => masteryPercent(a, p) - masteryPercent(b, p),
  );
  const slug = ranked[0];
  return { slug, level: getProgress(slug, p).level };
}
