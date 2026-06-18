"use client";

import type { WordItem } from "@/lib/lessons";
import { setVocabCount, today } from "@/lib/gamification";

/**
 * Vocabulary builder with Leitner spaced repetition.
 *
 * Learners save words they meet in lessons/coach/scenarios. Each saved card
 * lives in a "box" (1-5); answering its review correctly promotes it to a
 * higher box reviewed less often, a wrong answer drops it back to box 1. The
 * due date is set from the box interval so the review queue resurfaces weak
 * words sooner and well-known words rarely — the proven way to move words into
 * long-term memory.
 */

export type VocabCard = WordItem & {
  /** 1 (new/weak) … 5 (mastered) */
  box: number;
  /** next review date, local YYYY-MM-DD */
  due: string;
  /** date added, local YYYY-MM-DD */
  added: string;
};

const KEY = "bolo-vocab-v1";
// Days until next review for each box (index 0 unused).
const INTERVALS = [0, 1, 2, 4, 8, 16];

function read(): VocabCard[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const arr = JSON.parse(raw) as VocabCard[];
    return Array.isArray(arr) ? arr : [];
  } catch {
    return [];
  }
}

function write(cards: VocabCard[]) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(KEY, JSON.stringify(cards));
    setVocabCount(cards.length);
  } catch {
    /* ignore */
  }
}

function addDays(iso: string, days: number): string {
  const [y, m, d] = iso.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + days);
  return today(dt);
}

export function getVocab(): VocabCard[] {
  return read();
}

export function hasWord(en: string): boolean {
  const k = en.trim().toLowerCase();
  return read().some((c) => c.en.trim().toLowerCase() === k);
}

/** Save a word if not already saved. Returns true if it was newly added. */
export function saveWord(item: WordItem): boolean {
  const cards = read();
  const k = item.en.trim().toLowerCase();
  if (cards.some((c) => c.en.trim().toLowerCase() === k)) return false;
  const day = today();
  cards.push({ ...item, box: 1, due: day, added: day });
  write(cards);
  return true;
}

export function removeWord(en: string) {
  const k = en.trim().toLowerCase();
  write(read().filter((c) => c.en.trim().toLowerCase() !== k));
}

/** Cards due for review today (box order, weakest first). */
export function getDue(): VocabCard[] {
  const day = today();
  return read()
    .filter((c) => c.due <= day)
    .sort((a, b) => a.box - b.box);
}

/** Grade a review: promote on success, reset to box 1 on failure. */
export function reviewWord(en: string, correct: boolean) {
  const cards = read();
  const k = en.trim().toLowerCase();
  const c = cards.find((x) => x.en.trim().toLowerCase() === k);
  if (!c) return;
  c.box = correct ? Math.min(5, c.box + 1) : 1;
  c.due = addDays(today(), INTERVALS[c.box]);
  write(cards);
}

export function vocabCount(): number {
  return read().length;
}

/** How many saved cards have reached the top box (proxy for "mastered words"). */
export function masteredCount(): number {
  return read().filter((c) => c.box >= 5).length;
}
