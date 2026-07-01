// The proficiency ladder every learner climbs — a professional-English track
// mapped loosely to CEFR (A1 → C2). Built for working professionals: from
// rebuilding everyday basics up to near-native nuance for interviews and
// client calls. The adaptive engine walks this ladder automatically; learners
// can also jump to any stage manually.
//
// NOTE: the type is still called `Level` and the array `LEVELS` so the rest of
// the app (skill engine, pages, lesson API) keeps working unchanged. Only the
// stage *values* changed (was a child-grade ladder prekg→fluent).

export type Level =
  | "foundation"
  | "elementary"
  | "conversational"
  | "professional"
  | "advanced"
  | "fluent";

export const LEVELS: Level[] = [
  "foundation",
  "elementary",
  "conversational",
  "professional",
  "advanced",
  "fluent",
];

/** Rough CEFR band for each stage — shown as a small badge. */
export const levelCefr: Record<Level, string> = {
  foundation: "A1",
  elementary: "A2",
  conversational: "B1",
  professional: "B2",
  advanced: "C1",
  fluent: "C2",
};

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
  foundation: { en: "Foundation", gu: "પાયો", hi: "बुनियाद" },
  elementary: { en: "Elementary", gu: "પ્રાથમિક", hi: "प्रारंभिक" },
  conversational: { en: "Conversational", gu: "વાતચીત", hi: "बातचीत" },
  professional: { en: "Professional", gu: "વ્યાવસાયિક", hi: "पेशेवर" },
  advanced: { en: "Advanced", gu: "ઉન્નત", hi: "उन्नत" },
  fluent: { en: "Fluent", gu: "પ્રવાહી", hi: "धाराप्रवाह" },
};

/** Emoji used as a quick visual cue for each stage. */
export const levelEmoji: Record<Level, string> = {
  foundation: "🌱",
  elementary: "🌿",
  conversational: "💬",
  professional: "💼",
  advanced: "🎯",
  fluent: "🚀",
};

/** What each stage focuses on — shown as a sub-label (was `levelAge`). */
export const levelFocus: Record<Level, { en: string; gu: string; hi: string }> = {
  foundation: { en: "Everyday basics", gu: "રોજિંદી પાયાની વાત", hi: "रोज़मर्रा की बुनियाद" },
  elementary: { en: "Simple conversations", gu: "સરળ વાતચીત", hi: "सरल बातचीत" },
  conversational: { en: "Office small talk", gu: "ઓફિસ વાતચીત", hi: "ऑफिस स्मॉल टॉक" },
  professional: { en: "Meetings & presentations", gu: "મીટિંગ અને પ્રેઝન્ટેશન", hi: "मीटिंग व प्रेज़ेंटेशन" },
  advanced: { en: "Interviews & client calls", gu: "ઇન્ટરવ્યૂ અને ક્લાયન્ટ કૉલ", hi: "इंटरव्यू व क्लाइंट कॉल" },
  fluent: { en: "Near-native nuance", gu: "લગભગ મૂળ વક્તા જેવું", hi: "लगभग नेटिव जैसी बारीकी" },
};

/**
 * Difficulty instructions injected into the lesson-generation prompt so the AI
 * tailors content to the learner's stage — from rebuilding everyday basics up
 * to nuanced, idiomatic professional English. All stages target a working adult.
 */
export const levelPrompt: Record<Level, string> = {
  foundation:
    "FOUNDATION (CEFR A1): a working adult rebuilding the basics. Teach high-frequency everyday and simple workplace words and short phrases (greet a colleague, say yes/no politely, basic requests). \"example\" is a short, natural 4-6 word sentence. Keep it practical and confidence-building — never childish.",
  elementary:
    "ELEMENTARY (CEFR A2): can handle simple exchanges. Teach common workplace verbs, polite phrases and everyday expressions (ask for help, describe a task, make plans). Example sentences of 6-8 words in simple present/past.",
  conversational:
    "CONVERSATIONAL (CEFR B1): comfortable in routine office chat. Teach useful phrases for small talk, standups, quick updates and casual professional conversation. Natural sentences of 8-12 words across present/past/future.",
  professional:
    "PROFESSIONAL (CEFR B2): handles meetings and presentations. Teach precise business vocabulary, collocations and phrases for discussing work, giving opinions, agreeing/disagreeing politely and presenting ideas. Sentences of 10-15 words with varied tenses.",
  advanced:
    "ADVANCED (CEFR C1): interview- and client-ready. Teach nuanced vocabulary, idioms, phrasal verbs, hedging/diplomatic language and precise professional expressions used in interviews, negotiations and client calls. Rich, natural sentences of 12-18 words.",
  fluent:
    "FLUENT (CEFR C2): near-native polish. Teach subtle distinctions, sophisticated idioms, tone control and expressive, concise phrasing a confident senior professional would use. Natural, varied sentences with precise word choice.",
};
