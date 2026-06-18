"use client";

import type { WordItem } from "@/lib/lessons";
import type { Lang, ui } from "@/lib/i18n";
import SpeakButton from "@/components/SpeakButton";
import SaveWordButton from "@/components/SaveWordButton";

/** READ: see the word, its meaning, how to say it, and an example. */
export default function ReadCard({
  item,
  lang,
  t,
}: {
  item: WordItem;
  lang: Lang;
  t: (typeof ui)[Lang];
}) {
  const say = lang === "gu" ? item.sayGu : item.sayHi;
  const meaning = lang === "gu" ? item.gu : item.hi;

  return (
    <div className="text-center">
      <p className="font-heading text-4xl font-bold text-primary sm:text-5xl">
        {item.en}
      </p>

      <div className="mt-6 grid gap-4 text-left sm:grid-cols-2">
        <div className="rounded-2xl bg-bg p-4">
          <p className="text-sm font-bold uppercase tracking-wide text-ink/50">
            {t.meaning}
          </p>
          <p className="mt-1 text-2xl font-bold">{meaning}</p>
        </div>
        <div className="rounded-2xl bg-bg p-4">
          <p className="text-sm font-bold uppercase tracking-wide text-ink/50">
            {t.howToSay}
          </p>
          <p className="mt-1 text-2xl font-bold">{say}</p>
        </div>
      </div>

      {item.example && (
        <div className="mt-4 rounded-2xl bg-cta/10 p-4 text-left">
          <p className="text-sm font-bold uppercase tracking-wide text-cta-dark">
            {t.example}
          </p>
          <p className="mt-1 text-lg font-semibold">{item.example}</p>
        </div>
      )}

      <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
        <SpeakButton text={item.en} label={t.listen} />
        <SaveWordButton item={item} saveLabel={t.saveWord} savedLabel={t.savedWord} />
      </div>
    </div>
  );
}
