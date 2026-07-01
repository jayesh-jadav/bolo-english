"use client";

import { today } from "@/lib/gamification";

/**
 * Correction memory (client-side, localStorage-backed).
 *
 * Every time the AI Coach fixes a sentence, we store the correction with a
 * grammar-error tag. Over time this lets us show the learner their *recurring*
 * mistakes ("error radar") instead of treating each correction as one-off — the
 * pattern feedback a stateless chatbot can't give.
 */

type T = { en: string; gu: string; hi: string };

export type ErrorTag =
  | "articles"
  | "tense"
  | "prepositions"
  | "word-order"
  | "subject-verb"
  | "plurals"
  | "vocabulary"
  | "spelling"
  | "other";

export const ERROR_TAGS: ErrorTag[] = [
  "articles",
  "tense",
  "prepositions",
  "word-order",
  "subject-verb",
  "plurals",
  "vocabulary",
  "spelling",
  "other",
];

export const ERROR_LABELS: Record<ErrorTag, T> = {
  articles: { en: "Articles (a/an/the)", gu: "આર્ટિકલ (a/an/the)", hi: "आर्टिकल (a/an/the)" },
  tense: { en: "Tense", gu: "કાળ", hi: "काल" },
  prepositions: { en: "Prepositions", gu: "પ્રિપોઝિશન", hi: "प्रीपोज़िशन" },
  "word-order": { en: "Word order", gu: "શબ્દ ક્રમ", hi: "शब्द क्रम" },
  "subject-verb": { en: "Subject–verb", gu: "કર્તા–ક્રિયા", hi: "कर्ता–क्रिया" },
  plurals: { en: "Plurals", gu: "બહુવચન", hi: "बहुवचन" },
  vocabulary: { en: "Word choice", gu: "શબ્દ પસંદગી", hi: "शब्द चयन" },
  spelling: { en: "Spelling", gu: "જોડણી", hi: "वर्तनी" },
  other: { en: "Other", gu: "અન્ય", hi: "अन्य" },
};

export function asErrorTag(v: unknown): ErrorTag {
  return typeof v === "string" && (ERROR_TAGS as string[]).includes(v) ? (v as ErrorTag) : "other";
}

export type Correction = {
  original: string;
  corrected: string;
  explanation: string;
  tag: ErrorTag;
  date: string;
};

const KEY = "bolo-corrections-v1";
const CAP = 100;

function read(): Correction[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const arr = JSON.parse(raw) as Correction[];
    return Array.isArray(arr) ? arr : [];
  } catch {
    return [];
  }
}

function write(list: Correction[]) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(KEY, JSON.stringify(list.slice(0, CAP)));
  } catch {
    /* ignore quota / disabled storage */
  }
}

/** Save a correction (newest first). */
export function saveCorrection(c: Omit<Correction, "date">) {
  const list = read();
  list.unshift({ ...c, tag: asErrorTag(c.tag), date: today() });
  write(list);
}

export function getCorrections(): Correction[] {
  return read();
}

/** Top recurring error tags, most frequent first. */
export function topErrorTags(n = 3): { tag: ErrorTag; count: number }[] {
  const counts = new Map<ErrorTag, number>();
  for (const c of read()) counts.set(c.tag, (counts.get(c.tag) ?? 0) + 1);
  return [...counts.entries()]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, n);
}

export function clearCorrections() {
  write([]);
}
