"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { getSupabase, isSupabaseConfigured } from "@/lib/supabase";
import { syncOnLogin, startSync, stopSync } from "@/lib/sync";

type AuthValue = {
  user: User | null;
  loading: boolean;
  configured: boolean;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthValue>({
  user: null,
  loading: true,
  configured: false,
  signOut: async () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const sb = getSupabase();
    if (!sb) {
      setLoading(false);
      return;
    }

    let active = true;
    // ensure sync runs once per user per page-load (avoid double-fire/reload loops)
    let syncedFor: string | null = null;

    const kickSync = (userId: string, allowReload: boolean) => {
      if (syncedFor === userId) return;
      syncedFor = userId;
      void syncOnLogin(userId).then((result) => {
        startSync(userId);
        if (allowReload && result === "applied") window.location.reload();
      });
    };

    sb.auth.getSession().then(({ data }) => {
      if (!active) return;
      const u = data.session?.user ?? null;
      setUser(u);
      setLoading(false);
      // Returning user on this device: resume pushing, don't clobber local.
      if (u) {
        syncedFor = u.id;
        startSync(u.id);
      }
    });

    const { data: sub } = sb.auth.onAuthStateChange((event, session) => {
      const u = session?.user ?? null;
      setUser(u);
      if (event === "SIGNED_IN" && u) {
        // Fresh login: adopt account state (or migrate guest up).
        kickSync(u.id, true);
      } else if (event === "SIGNED_OUT") {
        syncedFor = null;
        stopSync();
      }
    });

    return () => {
      active = false;
      sub.subscription.unsubscribe();
      stopSync();
    };
  }, []);

  const signOut = async () => {
    const sb = getSupabase();
    if (sb) await sb.auth.signOut();
  };

  return (
    <AuthContext.Provider value={{ user, loading, configured: isSupabaseConfigured, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
