// The graded "stage" ladder every learner climbs — from a child who cannot yet
// read the alphabet, up to a fluent adult speaker. The adaptive engine walks
// this ladder automatically; learners can also jump to any stage manually.
//
// NOTE: the type is still called `Level` and the array `LEVELS` so the rest of
// the app (skill engine, pages, lesson API) keeps working unchanged.

export type Level =
  | "prekg"
  | "jrkg"
  | "srkg"
  | "class1"
  | "everyday"
  | "fluent";

export const LEVELS: Level[] = [
  "prekg",
  "jrkg",
  "srkg",
  "class1",
  "everyday",
  "fluent",
];

export function levelIndex(l: Level): number {
  const i = LEVELS.indexOf(l);
  return i < 0 ? 0 : i;
}

export function nextLevel(l: Level): Level {
  return LEVELS[Math.min(levelIndex(l) + 1, LEVELS.length - 1)];
}

export function prevLevel(l: Level): Level {
  return LEVELS[Math.max(levelIndex(l) - 1, 0)];
}

export const isTopLevel = (l: Level) => l === LEVELS[LEVELS.length - 1];

/** Localised labels shown on the stage tabs/badges. */
export const levelLabel: Record<Level, { en: string; gu: string; hi: string }> = {
  prekg: { en: "Pre-KG", gu: "પ્રિ-કેજી", hi: "प्री-केजी" },
  jrkg: { en: "Jr KG", gu: "જૂનિયર કેજી", hi: "जूनियर केजी" },
  srkg: { en: "Sr KG", gu: "સિનિયર કેજી", hi: "सीनियर केजी" },
  class1: { en: "Class 1-2", gu: "ધોરણ ૧-૨", hi: "कक्षा 1-2" },
  everyday: { en: "Everyday", gu: "રોજિંદું", hi: "रोज़मर्रा" },
  fluent: { en: "Fluent", gu: "પ્રવાહી", hi: "धाराप्रवाह" },
};

/** Emoji used as a quick visual cue for each stage. */
export const levelEmoji: Record<Level, string> = {
  prekg: "🐣",
  jrkg: "🌱",
  srkg: "🌿",
  class1: "📘",
  everyday: "🗣️",
  fluent: "🌳",
};

/** Who each stage is typically for — shown as a sub-label. */
export const levelAge: Record<Level, { en: string; gu: string; hi: string }> = {
  prekg: { en: "First steps", gu: "પ્રથમ પગલાં", hi: "पहले कदम" },
  jrkg: { en: "Ages 3-4", gu: "૩-૪ વર્ષ", hi: "3-4 साल" },
  srkg: { en: "Ages 5-6", gu: "૫-૬ વર્ષ", hi: "5-6 साल" },
  class1: { en: "Ages 6-8", gu: "૬-૮ વર્ષ", hi: "6-8 साल" },
  everyday: { en: "Teens & adults", gu: "યુવા અને પુખ્ત", hi: "किशोर व वयस्क" },
  fluent: { en: "Confident speakers", gu: "આત્મવિશ્વાસુ", hi: "आत्मविश्वासी" },
};

/**
 * Difficulty instructions injected into the lesson-generation prompt so the AI
 * tailors content to the learner's stage — from single alphabet letters up to
 * idioms and complex sentences.
 */
export const levelPrompt: Record<Level, string> = {
  prekg:
    "PRE-KG / absolute foundation: the learner cannot read yet. Teach single English ALPHABET letters and the most basic sounds. Set \"en\" to one letter shown as capital + small (e.g. \"A a\"). \"example\" must be a simple 'A for Apple' style line. \"gu\"/\"hi\" should describe the letter's sound in the local script. Keep everything tiny and playful.",
  jrkg:
    "JUNIOR KG: very young child just starting words. Teach simple 2-3 letter English words (cat, sun, ball, mom). \"en\" is one short word. Very short 'This is a ___.' style example (3-4 words). No grammar terms.",
  srkg:
    "SENIOR KG: child beginning to read. Teach common 3-5 letter words and a few simple two-word phrases (good boy, my book). Short example sentences (4-5 words). Easy and clear.",
  class1:
    "CLASS 1-2: early school child. Teach short full sentences and basic everyday words with simple present-tense grammar. Example sentences of 5-7 words. Introduce a few new but common words.",
  everyday:
    "EVERYDAY (teen/adult beginner-intermediate): practical conversational English. Teach useful everyday phrases, common verbs and short natural sentences (6-10 words) using simple past/present/future tenses.",
  fluent:
    "FLUENT / advanced: confident speaker. Teach richer vocabulary, common idioms, phrasal verbs and natural full sentences (10-15 words) with varied tenses and expressive words.",
};
