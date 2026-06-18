/** Speak English text aloud using the browser's speech synthesis. No-op where unsupported. */
export function speak(text: string, rate = 0.85) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "en-US";
  u.rate = rate;
  window.speechSynthesis.speak(u);
}

/** Normalise a word/phrase for forgiving comparison (case, spaces, punctuation). */
export function normalize(s: string): string {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/** True if spoken/typed answer is close enough to the target. */
export function answerMatches(answer: string, target: string): boolean {
  const a = normalize(answer);
  const t = normalize(target);
  if (!a) return false;
  if (a === t) return true;
  // For multi-word targets, accept if every target word was said/written.
  const tw = t.split(" ").filter(Boolean);
  if (tw.length > 1) {
    const aw = new Set(a.split(" "));
    return tw.every((w) => aw.has(w));
  }
  return false;
}
