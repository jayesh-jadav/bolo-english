import type { Level } from "@/lib/levels";

/**
 * Placement quiz for working professionals. Instead of asking a child's age and
 * whether they can read the alphabet, we probe three things that actually place
 * an adult on the professional ladder: how comfortable they are *speaking* work
 * English, how confident their professional *writing* is, and whether they can
 * *handle* a high-pressure situation (meeting / interview). The three answers
 * combine into a starting CEFR stage.
 */

export type Ability = "low" | "mid" | "high";

export type Placement = {
  speak: Ability;
  write: Ability;
  handle: Ability;
};

type T = { en: string; gu: string; hi: string };

export type PlacementOption<V extends string> = { value: V; label: T };
export type PlacementQuestion<V extends string> = {
  key: keyof Placement;
  q: T;
  options: PlacementOption<V>[];
};

const speakOptions: PlacementOption<Ability>[] = [
  { value: "low", label: { en: "I struggle to speak", gu: "બોલવામાં તકલીફ પડે છે", hi: "बोलने में दिक्कत होती है" } },
  { value: "mid", label: { en: "I manage simple conversations", gu: "સરળ વાતચીત કરી લઉં છું", hi: "सरल बातचीत कर लेता/लेती हूँ" } },
  { value: "high", label: { en: "I speak quite fluently", gu: "ઠીકઠાક પ્રવાહી બોલું છું", hi: "काफ़ी धाराप्रवाह बोलता/बोलती हूँ" } },
];

const writeOptions: PlacementOption<Ability>[] = [
  { value: "low", label: { en: "Many grammar mistakes", gu: "ઘણી વ્યાકરણ ભૂલો", hi: "कई व्याकरण ग़लतियाँ" } },
  { value: "mid", label: { en: "Some mistakes", gu: "થોડી ભૂલો", hi: "कुछ ग़लतियाँ" } },
  { value: "high", label: { en: "Rarely make mistakes", gu: "ભાગ્યે જ ભૂલ થાય", hi: "बहुत कम ग़लतियाँ" } },
];

const handleOptions: PlacementOption<Ability>[] = [
  { value: "low", label: { en: "No, I avoid them", gu: "ના, હું ટાળું છું", hi: "नहीं, मैं टालता/टालती हूँ" } },
  { value: "mid", label: { en: "With some difficulty", gu: "થોડી મુશ્કેલીથી", hi: "थोड़ी मुश्किल से" } },
  { value: "high", label: { en: "Yes, confidently", gu: "હા, આત્મવિશ્વાસથી", hi: "हाँ, आत्मविश्वास से" } },
];

export const speakQuestion: PlacementQuestion<Ability> = {
  key: "speak",
  q: {
    en: "How comfortable are you speaking English at work?",
    gu: "કામ પર અંગ્રેજી બોલવામાં કેટલા સહજ છો?",
    hi: "काम पर अंग्रेज़ी बोलने में कितने सहज हैं?",
  },
  options: speakOptions,
};

export const writeQuestion: PlacementQuestion<Ability> = {
  key: "write",
  q: {
    en: "How is your written English (emails, chat)?",
    gu: "તમારું લેખિત અંગ્રેજી કેવું છે (ઈમેલ, ચેટ)?",
    hi: "आपकी लिखित अंग्रेज़ी कैसी है (ईमेल, चैट)?",
  },
  options: writeOptions,
};

export const handleQuestion: PlacementQuestion<Ability> = {
  key: "handle",
  q: {
    en: "Can you handle a meeting or interview in English?",
    gu: "શું તમે અંગ્રેજીમાં મીટિંગ કે ઇન્ટરવ્યૂ સંભાળી શકો?",
    hi: "क्या आप अंग्रेज़ी में मीटिंग या इंटरव्यू संभाल सकते हैं?",
  },
  options: handleOptions,
};

export const placementQuestions = [speakQuestion, writeQuestion, handleQuestion];

const score: Record<Ability, number> = { low: 0, mid: 1, high: 2 };

/**
 * Map the three answers (0-2 each, total 0-6) to a starting stage on the
 * professional ladder. Speaking + real-situation handling matter most, so they
 * carry full weight; writing nudges within the band.
 */
export function placementStage({ speak, write, handle }: Placement): Level {
  const total = score[speak] + score[write] + score[handle]; // 0..6
  const ladder: Level[] = [
    "foundation", // 0
    "foundation", // 1
    "elementary", // 2
    "conversational", // 3
    "professional", // 4
    "advanced", // 5
    "fluent", // 6
  ];
  return ladder[Math.max(0, Math.min(6, total))];
}
