"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ui } from "@/lib/i18n";
import { useLanguage } from "@/components/LanguageContext";
import { useAuth } from "@/components/AuthContext";
import { getSupabase } from "@/lib/supabase";
import Logo from "@/components/Logo";

export default function LoginPage() {
  const { lang } = useLanguage();
  const t = ui[lang];
  const router = useRouter();
  const { user, configured, loading } = useAuth();

  const [mode, setMode] = useState<"in" | "up">("in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);

  // Already signed in → send home.
  useEffect(() => {
    if (!loading && user) router.replace("/");
  }, [user, loading, router]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const sb = getSupabase();
    if (!sb || busy) return;
    setBusy(true);
    setError(null);
    setInfo(null);
    try {
      if (mode === "in") {
        const { error: err } = await sb.auth.signInWithPassword({ email, password });
        if (err) throw err;
        router.replace("/");
      } else {
        const { data, error: err } = await sb.auth.signUp({ email, password });
        if (err) throw err;
        if (data.session) router.replace("/");
        else setInfo(t.authCheckEmail); // email-confirmation flow
      }
    } catch {
      setError(t.authError);
    } finally {
      setBusy(false);
    }
  };

  const google = async () => {
    const sb = getSupabase();
    if (!sb) return;
    await sb.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: window.location.origin },
    });
  };

  return (
    <div className="mx-auto max-w-md">
      <div className="clay-card animate-fade-up p-8">
        <div className="mb-6 text-center">
          <Logo className="mx-auto mb-3" />
          <h1 className="text-gradient font-heading text-2xl font-bold text-primary">
            {mode === "in" ? t.authLogIn : t.authSignUp}
          </h1>
          <p className="mt-1 text-sm font-semibold text-ink/60">{t.authSubtitle}</p>
        </div>

        {!configured && (
          <p className="mb-4 rounded-2xl bg-primary-soft/15 p-3 text-center text-sm font-semibold text-ink/70">
            ⚙️ {t.authNotConfigured}
          </p>
        )}

        <button
          onClick={google}
          disabled={!configured}
          className="clay-btn flex w-full items-center justify-center gap-2 bg-card px-6 py-3 font-bold text-ink hover:bg-primary-soft/20 disabled:opacity-50"
        >
          <span aria-hidden="true" className="text-lg">🔵</span>
          {t.authContinueGoogle}
        </button>

        <div className="my-5 flex items-center gap-3 text-xs font-bold uppercase tracking-wide text-ink/40">
          <span className="h-px flex-1 bg-ink/10" />
          {t.authOrEmail}
          <span className="h-px flex-1 bg-ink/10" />
        </div>

        <form onSubmit={submit} className="flex flex-col gap-3">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t.authEmail}
            autoComplete="email"
            className="w-full rounded-2xl border-2 border-primary-soft/40 bg-card px-4 py-3 font-semibold text-ink focus:border-primary focus:outline-none"
          />
          <input
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder={t.authPassword}
            autoComplete={mode === "in" ? "current-password" : "new-password"}
            className="w-full rounded-2xl border-2 border-primary-soft/40 bg-card px-4 py-3 font-semibold text-ink focus:border-primary focus:outline-none"
          />
          <button
            type="submit"
            disabled={busy || !configured || !email || !password}
            className="clay-btn bg-cta px-6 py-3 font-bold text-white shadow-clay-green hover:bg-cta-dark disabled:opacity-50"
          >
            {busy ? t.thinking : mode === "in" ? t.authLogIn : t.authSignUp}
          </button>
        </form>

        {error && <p className="mt-3 rounded-2xl bg-red-50 p-3 text-center font-semibold text-red-600">{error}</p>}
        {info && <p className="mt-3 rounded-2xl bg-cta/10 p-3 text-center font-semibold text-cta-dark">{info}</p>}

        <button
          onClick={() => {
            setMode(mode === "in" ? "up" : "in");
            setError(null);
            setInfo(null);
          }}
          className="mt-5 w-full text-center text-sm font-bold text-primary hover:underline"
        >
          {mode === "in" ? t.authNeedAccount : t.authHaveAccount}
        </button>
      </div>
    </div>
  );
}
