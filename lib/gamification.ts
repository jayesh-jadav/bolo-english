"use client";

/**
 * Gamification engine (client-side, localStorage-backed).
 *
 * Retention spine of the app: turns scattered practice into a daily habit via
 * XP, a learner rank, a day streak, a daily goal and unlockable badges. Every
 * learning surface (quiz, daily challenge, speaking, vocab review, scenarios)
 * reports finished activity here through `recordActivity`, which awards XP,
 * advances the streak and returns any badges that just unlocked so the UI can
 * celebrate them.
 */

type T = { en: string; gu: string; hi: string };

export type GameState = {
  /** lifetime experience points */
  xp: number;
  /** consecutive days with at least one activity */
  streak: number;
  longestStreak: number;
  /** last active day, local YYYY-MM-DD */
  lastDay: string | null;
  /** xp earned per day, keyed by local YYYY-MM-DD (for the weekly chart) */
  days: Record<string, number>;
  /** ids of unlocked badges */
  badges: string[];
  /** count of words saved to the vocabulary builder (mirrors lib/vocab) */
  vocab: number;
  /** streak freezes in hand — auto-spent to survive one missed day */
  freezes: number;
};

const KEY = "bolo-game-v1";

const empty = (): GameState => ({
  xp: 0,
  streak: 0,
  longestStreak: 0,
  lastDay: null,
  days: {},
  badges: [],
  vocab: 0,
  freezes: 2,
});

/** Local calendar day as YYYY-MM-DD (not UTC — streaks follow the user's day). */
export function today(d: Date = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function dayBefore(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() - 1);
  return today(dt);
}

export function loadGame(): GameState {
  if (typeof window === "undefined") return empty();
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return empty();
    return { ...empty(), ...(JSON.parse(raw) as Partial<GameState>) };
  } catch {
    return empty();
  }
}

function save(s: GameState) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch {
    /* ignore */
  }
}

// ── Learner rank (XP tiers) ──────────────────────────────────────────────
// A motivational ladder separate from the learning-stage ladder in levels.ts.

const RANKS: { at: number; title: T }[] = [
  { at: 0, title: { en: "Beginner", gu: "શરૂઆત", hi: "शुरुआत" } },
  { at: 100, title: { en: "Learner", gu: "શીખનાર", hi: "सीखने वाला" } },
  { at: 300, title: { en: "Talker", gu: "વાતચીત કરનાર", hi: "बातचीत करने वाला" } },
  { at: 700, title: { en: "Speaker", gu: "વક્તા", hi: "वक्ता" } },
  { at: 1300, title: { en: "Confident", gu: "આત્મવિશ્વાસુ", hi: "आत्मविश्वासी" } },
  { at: 2200, title: { en: "Fluent", gu: "પ્રવાહી", hi: "धाराप्रवाह" } },
  { at: 3500, title: { en: "Master", gu: "નિપુણ", hi: "निपुण" } },
];

export type Rank = {
  level: number;
  title: T;
  /** xp into the current rank */
  into: number;
  /** xp span of the current rank (Infinity at the top) */
  span: number;
  /** 0-1 progress to the next rank */
  progress: number;
};

export function rankFor(xp: number): Rank {
  let i = 0;
  for (let k = 0; k < RANKS.length; k++) if (xp >= RANKS[k].at) i = k;
  const cur = RANKS[i];
  const next = RANKS[i + 1];
  const span = next ? next.at - cur.at : Infinity;
  const into = xp - cur.at;
  return {
    level: i + 1,
    title: cur.title,
    into,
    span,
    progress: next ? Math.min(1, into / span) : 1,
  };
}

// ── Badges ───────────────────────────────────────────────────────────────

export type Badge = {
  id: string;
  emoji: string;
  title: T;
  desc: T;
  earned: (s: GameState) => boolean;
};

export const BADGES: Badge[] = [
  {
    id: "first-step",
    emoji: "👣",
    title: { en: "First Step", gu: "પ્રથમ પગલું", hi: "पहला कदम" },
    desc: { en: "Earned your first XP", gu: "પ્રથમ XP મેળવ્યું", hi: "पहला XP कमाया" },
    earned: (s) => s.xp > 0,
  },
  {
    id: "streak-3",
    emoji: "🔥",
    title: { en: "On Fire", gu: "જોશમાં", hi: "जोश में" },
    desc: { en: "3-day streak", gu: "૩ દિવસની સ્ટ્રીક", hi: "3 दिन की स्ट्रीक" },
    earned: (s) => s.longestStreak >= 3,
  },
  {
    id: "streak-7",
    emoji: "⚡",
    title: { en: "Week Warrior", gu: "સપ્તાહ યોદ્ધા", hi: "सप्ताह योद्धा" },
    desc: { en: "7-day streak", gu: "૭ દિવસની સ્ટ્રીક", hi: "7 दिन की स्ट्रीक" },
    earned: (s) => s.longestStreak >= 7,
  },
  {
    id: "streak-30",
    emoji: "🏆",
    title: { en: "Unstoppable", gu: "અટકાવ્યા વગર", hi: "अजेय" },
    desc: { en: "30-day streak", gu: "૩૦ દિવસની સ્ટ્રીક", hi: "30 दिन की स्ट्रीक" },
    earned: (s) => s.longestStreak >= 30,
  },
  {
    id: "xp-500",
    emoji: "⭐",
    title: { en: "Rising Star", gu: "ઉભરતો તારો", hi: "उभरता सितारा" },
    desc: { en: "500 XP", gu: "૫૦૦ XP", hi: "500 XP" },
    earned: (s) => s.xp >= 500,
  },
  {
    id: "xp-2000",
    emoji: "💎",
    title: { en: "Diamond", gu: "હીરો", hi: "हीरा" },
    desc: { en: "2000 XP", gu: "૨૦૦૦ XP", hi: "2000 XP" },
    earned: (s) => s.xp >= 2000,
  },
  {
    id: "words-25",
    emoji: "📚",
    title: { en: "Word Collector", gu: "શબ્દ સંગ્રાહક", hi: "शब्द संग्राहक" },
    desc: { en: "Saved 25 words", gu: "૨૫ શબ્દો સાચવ્યા", hi: "25 शब्द सहेजे" },
    earned: (s) => s.vocab >= 25,
  },
];

export function earnedBadges(s: GameState): Badge[] {
  return BADGES.filter((b) => s.badges.includes(b.id));
}

// ── Core mutation ─────────────────────────────────────────────────────────

export type ActivityResult = {
  state: GameState;
  /** badges unlocked by this activity, for celebration UI */
  newBadges: Badge[];
  /** true if this is the first activity of a new day */
  streakAdvanced: boolean;
  /** true if a streak freeze was spent to survive a missed day */
  freezeUsed: boolean;
};

/**
 * Record finished learning activity worth `xp` points. Awards the XP, advances
 * the day streak (continues if yesterday, resets if a day was missed) and
 * unlocks any badges whose conditions are now met.
 */
export function recordActivity(xp: number): ActivityResult {
  const s = loadGame();
  const day = today();

  let streakAdvanced = false;
  let freezeUsed = false;
  if (s.lastDay !== day) {
    streakAdvanced = true;
    const yesterday = dayBefore(day);
    if (s.lastDay === yesterday || s.lastDay === null) {
      // active yesterday (or first ever activity) — normal advance
      s.streak = s.lastDay === yesterday ? s.streak + 1 : 1;
    } else if (s.lastDay === dayBefore(yesterday) && s.freezes > 0) {
      // missed exactly one day — spend a freeze to keep the streak alive
      s.freezes -= 1;
      s.streak += 1;
      freezeUsed = true;
    } else {
      // missed two or more days (or no freeze) — streak resets
      s.streak = 1;
    }
    s.lastDay = day;
    s.longestStreak = Math.max(s.longestStreak, s.streak);
    // reward consistency: earn a freeze at each 7-day milestone (cap 3)
    if (s.streak > 0 && s.streak % 7 === 0) s.freezes = Math.min(3, s.freezes + 1);
  }

  if (xp > 0) {
    s.xp += xp;
    s.days[day] = (s.days[day] ?? 0) + xp;
  }

  const before = new Set(s.badges);
  const newBadges: Badge[] = [];
  for (const b of BADGES) {
    if (!before.has(b.id) && b.earned(s)) {
      s.badges.push(b.id);
      newBadges.push(b);
    }
  }

  save(s);
  return { state: s, newBadges, streakAdvanced, freezeUsed };
}

/** Keep the vocab counter (used by badges + dashboard) in sync with lib/vocab. */
export function setVocabCount(n: number) {
  const s = loadGame();
  if (s.vocab === n) return;
  s.vocab = n;
  const before = new Set(s.badges);
  for (const b of BADGES) if (!before.has(b.id) && b.earned(s)) s.badges.push(b.id);
  save(s);
}

/** XP for a finished quiz — 4 per correct answer plus a perfect-round bonus. */
export function quizXp(correct: number, total: number): number {
  const perfect = total > 0 && correct === total ? 10 : 0;
  return correct * 4 + perfect;
}

/** XP earned today (for the daily-goal ring). */
export function xpToday(s: GameState = loadGame()): number {
  return s.days[today()] ?? 0;
}

/** Last `n` days as {day, xp} oldest-first, for the weekly activity chart. */
export function recentDays(n: number, s: GameState = loadGame()): { day: string; xp: number }[] {
  const out: { day: string; xp: number }[] = [];
  const base = new Date();
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(base);
    d.setDate(d.getDate() - i);
    const iso = today(d);
    out.push({ day: iso, xp: s.days[iso] ?? 0 });
  }
  return out;
}
