"use client";

import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * Browser-only Supabase client (singleton). This app is fully client-side
 * (every page is a client component backed by localStorage), so auth and cloud
 * sync run entirely in the browser — no server session, no proxy, no
 * service-role key. Session is persisted by supabase-js; Google OAuth redirects
 * are parsed client-side (detectSessionInUrl).
 *
 * If the env vars are absent the app stays fully usable as an anonymous guest
 * (localStorage only) — `getSupabase()` returns null and `isSupabaseConfigured`
 * is false, so the UI hides account features.
 */

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(url && anon);

let client: SupabaseClient | null = null;

export function getSupabase(): SupabaseClient | null {
  if (!isSupabaseConfigured) return null;
  if (!client) {
    client = createClient(url as string, anon as string, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
        flowType: "pkce",
      },
    });
  }
  return client;
}
