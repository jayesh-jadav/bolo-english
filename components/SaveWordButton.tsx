"use client";

import { useEffect, useState } from "react";
import type { WordItem } from "@/lib/lessons";
import { hasWord, saveWord } from "@/lib/vocab";

/** Adds a word to the spaced-repetition vocabulary builder. Idempotent. */
export default function SaveWordButton({
  item,
  saveLabel,
  savedLabel,
}: {
  item: WordItem;
  saveLabel: string;
  savedLabel: string;
}) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setSaved(hasWord(item.en));
  }, [item.en]);

  const onClick = () => {
    if (saved) return;
    saveWord(item);
    setSaved(true);
  };

  return (
    <button
      onClick={onClick}
      disabled={saved}
      aria-label={saved ? savedLabel : saveLabel}
      className={`clay-btn inline-flex items-center gap-2 px-4 py-2 font-bold ${
        saved
          ? "bg-cta/15 text-cta-dark"
          : "bg-card text-primary hover:bg-primary-soft/20"
      }`}
    >
      <span aria-hidden="true">{saved ? "✓" : "＋"}</span>
      {saved ? savedLabel : saveLabel}
    </button>
  );
}
