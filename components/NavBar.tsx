"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "./LanguageContext";
import { ui } from "@/lib/i18n";

export default function NavBar() {
  const { lang, setLang } = useLanguage();
  const t = ui[lang];
  const pathname = usePathname();

  const links = [
    { href: "/", label: t.lessons },
    { href: "/tutor", label: t.tutor },
  ];

  return (
    <header className="fixed top-4 left-4 right-4 z-50">
      <nav className="clay-card mx-auto flex max-w-5xl items-center justify-between gap-2 px-4 py-2.5">
        <Link
          href="/"
          className="font-heading text-xl font-bold text-primary"
          aria-label="Bolo English home"
        >
          Bolo<span className="text-cta">English</span>
        </Link>

        <div className="flex items-center gap-1 sm:gap-2">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`clay-btn px-3 py-1.5 text-sm font-bold sm:px-4 ${
                pathname === l.href
                  ? "bg-primary text-white"
                  : "bg-white text-ink hover:bg-primary-soft/20"
              }`}
            >
              {l.label}
            </Link>
          ))}

          <div
            className="ml-1 flex rounded-full border-2 border-primary-soft/40 bg-white p-0.5"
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
        </div>
      </nav>
    </header>
  );
}
