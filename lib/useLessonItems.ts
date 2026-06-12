"use client";

import { useEffect, useRef, useState } from "react";
import type { Category, WordItem } from "@/lib/lessons";
import type { Level } from "@/lib/levels";

type State = {
  items: WordItem[];
  loading: boolean;
  /** force a fresh regeneration (bypasses cache) */
  reload: () => void;
};

const cacheKey = (slug: string, level: Level) => `bolo-lesson-${slug}-${level}`;

function readCache(slug: string, level: Level): WordItem[] | null {
  try {
    const raw = localStorage.getItem(cacheKey(slug, level));
    if (!raw) return null;
    const items = JSON.parse(raw) as WordItem[];
    return Array.isArray(items) && items.length ? items : null;
  } catch {
    return null;
  }
}

function writeCache(slug: string, level: Level, items: WordItem[]) {
  try {
    localStorage.setItem(cacheKey(slug, level), JSON.stringify(items));
  } catch {
    /* ignore */
  }
}

/**
 * Fetches AI-generated word cards for a category at the given level, caching the
 * result per (slug, level) in localStorage. Cached sets are reused on revisit so
 * we don't burn the Gemini quota on every page load — only the first visit or an
 * explicit reload() (the "new set" / quiz restart button) hits the API.
 * Falls back to the category's built-in static items on any failure.
 */
export function useLessonItems(
  cat: Category | undefined,
  level: Level,
  count: number,
): State {
  const [items, setItems] = useState<WordItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [nonce, setNonce] = useState(0);
  const force = useRef(false);

  useEffect(() => {
    if (!cat) return;
    let cancelled = false;

    // Serve from cache unless the caller explicitly asked for a fresh set.
    if (!force.current) {
      const cached = readCache(cat.slug, level);
      if (cached) {
        setItems(cached);
        setLoading(false);
        return;
      }
    }
    force.current = false;
    setLoading(true);

    fetch("/api/lesson", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug: cat.slug, level, count }),
    })
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((data: { items?: WordItem[]; source?: string }) => {
        if (cancelled) return;
        const next = data.items?.length ? data.items : cat.items;
        setItems(next);
        // Only cache real AI output, so a quota-fallback to static items
        // doesn't get pinned — the next visit can retry the API.
        if (data.source === "ai" && data.items?.length) {
          writeCache(cat.slug, level, data.items);
        }
      })
      .catch(() => {
        if (!cancelled) setItems(cat.items);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [cat, level, count, nonce]);

  return {
    items,
    loading,
    reload: () => {
      force.current = true;
      setNonce((n) => n + 1);
    },
  };
}
