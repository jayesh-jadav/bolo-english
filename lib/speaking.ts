import { normalize } from "@/lib/tts";

/**
 * Speaking evaluation — turns a speech-recognition transcript into pronunciation,
 * fluency and confidence scores plus an actionable tip. Runs fully client-side
 * (no extra AI cost) off the transcript the browser already produces.
 *
 * Scoring formulas (each 0-100):
 *   pronunciation = (correctly recognised target words / target words) * 100
 *                   recognition only returns words it understood, so missed or
 *                   mispronounced words simply don't appear → a direct proxy.
 *   fluency       = closeness of speaking rate to a natural ~2 words/sec.
 *                   fluency = 100 - |wordsPerSec - 2| * 45, clamped to 0-100.
 *   confidence    = how complete and decisive the attempt was:
 *                   0.6 * coverage(heardWords/targetWords) + 0.4 * pronunciation.
 *   overall       = 0.5*pronunciation + 0.25*fluency + 0.25*confidence.
 */

export type SpeakScore = {
  pronunciation: number;
  fluency: number;
  confidence: number;
  overall: number;
  /** which localised suggestion to show */
  tip: "great" | "good" | "slow" | "unclear";
};

const clamp = (n: number) => Math.max(0, Math.min(100, Math.round(n)));

export function scoreSpeech(target: string, heard: string, ms?: number): SpeakScore {
  const t = normalize(target).split(" ").filter(Boolean);
  const h = normalize(heard).split(" ").filter(Boolean);
  const heardSet = new Set(h);

  const matched = t.filter((w) => heardSet.has(w)).length;
  const pronunciation = t.length ? clamp((matched / t.length) * 100) : 0;

  let fluency = 70; // neutral default when we can't time the utterance
  if (ms && ms > 0 && h.length) {
    const wps = h.length / (ms / 1000);
    fluency = clamp(100 - Math.abs(wps - 2) * 45);
  }

  const coverage = t.length ? Math.min(1, h.length / t.length) : 0;
  const confidence = clamp(coverage * 60 + (pronunciation / 100) * 40);

  const overall = clamp(0.5 * pronunciation + 0.25 * fluency + 0.25 * confidence);

  let tip: SpeakScore["tip"] = "good";
  if (overall >= 85) tip = "great";
  else if (pronunciation < 50) tip = "unclear";
  else if (fluency < 50) tip = "slow";

  return { pronunciation, fluency, confidence, overall, tip };
}

/** XP for a speaking attempt — rewards effort but scales with quality. */
export function speakingXp(score: SpeakScore): number {
  return Math.round(4 + (score.overall / 100) * 8); // 4-12 XP
}
