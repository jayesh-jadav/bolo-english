"use client";

import { getSupabase } from "@/lib/supabase";

/**
 * Cloud sync for the six localStorage stores <-> the `user_state` row.
 *
 * Strategy (kept deliberately simple + safe for v1):
 *  - On a fresh sign-in: pull the account's saved state. If it exists, adopt it
 *    (so logging in on a new device restores your progress). If the account is
 *    new/empty, migrate the current guest progress up.
 *  - While signed in: push a snapshot on an interval and on tab-hide/unload,
 *    skipping no-op writes via a content hash.
 *
 * Local storage stays the source of truth on the device you're actively using;
 * the server is the cross-device backup. (A field-level merge is a future
 * upgrade — see docs/SUPABASE_SETUP.md.)
 */

const STORE_KEYS = {
  skill: "bolo-skill-v3",
  game: "bolo-game-v1",
  learner: "bolo-learner-v1",
  daily: "bolo-daily-v1",
  vocab: "bolo-vocab-v1",
  corrections: "bolo-corrections-v1",
} as const;

type StoreName = keyof typeof STORE_KEYS;
type Snapshot = Partial<Record<StoreName, unknown>>;

const COLUMNS = Object.keys(STORE_KEYS).join(",");

function snapshotLocal(): Snapshot {
  const snap: Snapshot = {};
  if (typeof window === "undefined") return snap;
  for (const [name, key] of Object.entries(STORE_KEYS)) {
    const raw = localStorage.getItem(key);
    if (raw != null) {
      try {
        snap[name as StoreName] = JSON.parse(raw);
      } catch {
        /* skip corrupt store */
      }
    }
  }
  return snap;
}

function applyToLocal(snap: Snapshot) {
  if (typeof window === "undefined") return;
  for (const [name, key] of Object.entries(STORE_KEYS)) {
    const v = snap[name as StoreName];
    if (v !== undefined && v !== null) localStorage.setItem(key, JSON.stringify(v));
  }
}

const isEmpty = (snap: Snapshot | null): boolean =>
  !snap || (Object.keys(STORE_KEYS) as StoreName[]).every((k) => snap[k] == null);

const hash = (snap: Snapshot): string => JSON.stringify(snap);

let lastPushed = "";

async function pullServer(userId: string): Promise<Snapshot | null> {
  const sb = getSupabase();
  if (!sb) return null;
  const { data, error } = await sb
    .from("user_state")
    .select(COLUMNS)
    .eq("user_id", userId)
    .maybeSingle();
  if (error || !data) return null;
  return data as Snapshot;
}

async function pushServer(userId: string): Promise<void> {
  const sb = getSupabase();
  if (!sb) return;
  const snap = snapshotLocal();
  const h = hash(snap);
  if (h === lastPushed) return; // nothing changed since last push
  const { error } = await sb
    .from("user_state")
    .upsert({ user_id: userId, ...snap }, { onConflict: "user_id" });
  if (!error) lastPushed = h;
}

/** Run once when a user signs in. Returns what happened (for optional reload). */
export async function syncOnLogin(userId: string): Promise<"applied" | "migrated" | "noop"> {
  const server = await pullServer(userId);
  if (!isEmpty(server)) {
    const local = snapshotLocal();
    lastPushed = hash(server as Snapshot);
    if (hash(server as Snapshot) !== hash(local)) {
      applyToLocal(server as Snapshot);
      return "applied";
    }
    return "noop";
  }
  // Account has no saved state yet — migrate the current guest progress up.
  await pushServer(userId);
  return "migrated";
}

// ── periodic / event-driven push while signed in ──────────────────────────
let timer: ReturnType<typeof setInterval> | null = null;
let currentUser: string | null = null;

const flush = () => {
  if (currentUser) void pushServer(currentUser);
};
const onVisibility = () => {
  if (typeof document !== "undefined" && document.visibilityState === "hidden") flush();
};

export function startSync(userId: string) {
  if (typeof window === "undefined") return;
  currentUser = userId;
  if (timer) clearInterval(timer);
  timer = setInterval(flush, 20_000);
  window.addEventListener("beforeunload", flush);
  document.addEventListener("visibilitychange", onVisibility);
}

export function stopSync() {
  if (timer) {
    clearInterval(timer);
    timer = null;
  }
  if (typeof window !== "undefined") {
    window.removeEventListener("beforeunload", flush);
    document.removeEventListener("visibilitychange", onVisibility);
  }
  currentUser = null;
  lastPushed = "";
}
