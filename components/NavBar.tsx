"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "./LanguageContext";
import { useTheme } from "./ThemeContext";
import { useAuth } from "./AuthContext";
import { ui } from "@/lib/i18n";
import Logo from "./Logo";

export default function NavBar() {
  const { lang, setLang } = useLanguage();
  const { theme, toggle } = useTheme();
  const { user, configured, signOut } = useAuth();
  const t = ui[lang];
  const pathname = usePathname();

  const links = [
    { href: "/", label: t.navHome },
    { href: "/learn", label: t.lessons },
    { href: "/coach", label: t.coach },
  ];

  return (
    <header className="animate-fade-up fixed top-4 left-4 right-4 z-50">
      <nav className="clay-card mx-auto flex max-w-5xl items-center justify-between gap-2 px-4 py-2.5">
        <Link
          href="/"
          className="group transition-transform duration-200 hover:-translate-y-0.5"
          aria-label="Bolo English home"
        >
          <Logo withWordmark className="[&_svg]:transition-transform [&_svg]:duration-300 group-hover:[&_svg]:rotate-6" />
        </Link>

        <div className="flex items-center gap-1 sm:gap-2">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`clay-btn px-3 py-1.5 text-sm font-bold sm:px-4 ${
                pathname === l.href
                  ? "bg-primary text-white"
                  : "bg-card text-ink hover:bg-primary-soft/20"
              }`}
            >
              {l.label}
            </Link>
          ))}

          <div
            className="ml-1 flex rounded-full border-2 border-primary-soft/40 bg-card p-0.5"
            role="group"
            aria-label="Choose your language"
          >
            <button
              onClick={() => setLang("gu")}
              aria-pressed={lang === "gu"}
              className={`clay-btn px-2.5 py-1 text-xs font-bold sm:text-sm ${
                lang === "gu" ? "bg-cta text-white" : "bg-transparent text-ink"
              }`}
            >
              ગુજરાતી
            </button>
            <button
              onClick={() => setLang("hi")}
              aria-pressed={lang === "hi"}
              className={`clay-btn px-2.5 py-1 text-xs font-bold sm:text-sm ${
                lang === "hi" ? "bg-cta text-white" : "bg-transparent text-ink"
              }`}
            >
              हिंदी
            </button>
          </div>

          <button
            onClick={toggle}
            aria-label={t.themeToggle}
            className="clay-btn ml-1 bg-card px-2.5 py-1.5 text-base text-ink hover:bg-primary-soft/20"
          >
            {theme === "dark" ? "☀️" : "🌙"}
          </button>

          {configured && user ? (
            <button
              onClick={signOut}
              title={user.email ?? undefined}
              aria-label={t.authLogOut}
              className="clay-btn ml-1 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-white hover:bg-primary/90"
            >
              {(user.email?.[0] ?? "•").toUpperCase()}
            </button>
          ) : (
            <Link
              href="/login"
              className="clay-btn ml-1 bg-card px-3 py-1.5 text-sm font-bold text-ink hover:bg-primary-soft/20"
            >
              {t.authLogIn}
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
}
