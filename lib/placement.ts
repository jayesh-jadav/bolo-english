import type { Level } from "@/lib/levels";

export type AgeGroup = "child" | "young" | "adult";
export type Ability = "no" | "little" | "yes";

export type Placement = {
  age: AgeGroup;
  read: Ability;
  speak: Ability;
};

type T = { en: string; gu: string; hi: string };

export type PlacementOption<V extends string> = { value: V; label: T };
export type PlacementQuestion<V extends string> = {
  key: keyof Placement;
  q: T;
  options: PlacementOption<V>[];
};

export const ageQuestion: PlacementQuestion<AgeGroup> = {
  key: "age",
  q: {
    en: "Who is learning?",
    gu: "કોણ શીખે છે?",
    hi: "कौन सीख रहा है?",
  },
  options: [
    { value: "child", label: { en: "A child", gu: "બાળક", hi: "बच्चा" } },
    { value: "young", label: { en: "A teenager", gu: "કિશોર", hi: "किशोर" } },
    { value: "adult", label: { en: "An adult", gu: "પુખ્ત વ્યક્તિ", hi: "वयस्क" } },
  ],
};

const abilityOptions: PlacementOption<Ability>[] = [
  { value: "no", label: { en: "Not at all", gu: "બિલકુલ નહીં", hi: "बिल्कुल नहीं" } },
  { value: "little", label: { en: "A little", gu: "થોડું", hi: "थोड़ा" } },
  { value: "yes", label: { en: "Yes, well", gu: "હા, સારી રીતે", hi: "हाँ, अच्छे से" } },
];

export const readQuestion: PlacementQuestion<Ability> = {
  key: "read",
  q: {
    en: "Can you read English (A, B, C and words)?",
    gu: "શું તમે અંગ્રેજી વાંચી શકો છો (A, B, C અને શબ્દો)?",
    hi: "क्या आप अंग्रेज़ी पढ़ सकते हैं (A, B, C और शब्द)?",
  },
  options: abilityOptions,
};

export const speakQuestion: PlacementQuestion<Ability> = {
  key: "speak",
  q: {
    en: "Can you speak any English?",
    gu: "શું તમે થોડું પણ અંગ્રેજી બોલી શકો છો?",
    hi: "क्या आप थोड़ी भी अंग्रेज़ी बोल सकते हैं?",
  },
  options: abilityOptions,
};

export const placementQuestions = [ageQuestion, readQuestion, speakQuestion];

/**
 * Map a learner's answers to the stage they should start at. Reading ability
 * matters most (a non-reader always starts at the alphabet); age caps how far a
 * young child jumps; speaking ability nudges within a band.
 */
export function placementStage({ age, read, speak }: Placement): Level {
  const r = read === "yes" ? 2 : read === "little" ? 1 : 0;
  const s = speak === "yes" ? 2 : speak === "little" ? 1 : 0;

  if (age === "child") {
    if (r === 0) return s === 0 ? "prekg" : "jrkg";
    if (r === 1) return "srkg";
    return s >= 1 ? "class1" : "srkg";
  }

  // teen / adult — can reach the higher stages faster
  if (r === 0) return "prekg"; // cannot read → start from the alphabet
  if (r === 1) return s >= 1 ? "class1" : "srkg";
  return s === 2 ? "fluent" : "everyday"; // reads well
}
