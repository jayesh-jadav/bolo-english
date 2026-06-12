export type Level = "beginner" | "intermediate" | "advanced";

export const LEVELS: Level[] = ["beginner", "intermediate", "advanced"];

export function levelIndex(l: Level): number {
  return LEVELS.indexOf(l);
}

export function nextLevel(l: Level): Level {
  const i = levelIndex(l);
  return LEVELS[Math.min(i + 1, LEVELS.length - 1)];
}

export function prevLevel(l: Level): Level {
  const i = levelIndex(l);
  return LEVELS[Math.max(i - 1, 0)];
}

export const isTopLevel = (l: Level) => l === "advanced";

/** Localised labels shown on the level tabs/badges. */
export const levelLabel: Record<Level, { en: string; gu: string; hi: string }> = {
  beginner: { en: "Beginner", gu: "શરૂઆતી", hi: "शुरुआती" },
  intermediate: { en: "Intermediate", gu: "મધ્યમ", hi: "मध्यम" },
  advanced: { en: "Advanced", gu: "ઉચ્ચ", hi: "उन्नत" },
};

/** Emoji used as a quick visual cue for each level. */
export const levelEmoji: Record<Level, string> = {
  beginner: "🌱",
  intermediate: "🌿",
  advanced: "🌳",
};

/**
 * Difficulty instructions injected into the lesson-generation prompt so the AI
 * tailors vocabulary, grammar and sentence length to the learner's level.
 */
export const levelPrompt: Record<Level, string> = {
  beginner:
    "Absolute beginner level. Use the most common, single English words or 2-3 word phrases. Very short, simple example sentences (3-5 words). No idioms, no difficult tenses.",
  intermediate:
    "Intermediate level. Use everyday phrases, common verbs and short full sentences. Example sentences of 6-10 words using simple past/present/future tense. Introduce a few less-common but useful words.",
  advanced:
    "Advanced level. Use richer vocabulary, common idioms, phrasal verbs and natural full sentences (10-15 words). Include varied tenses and slightly formal or expressive words a confident speaker would use.",
};
