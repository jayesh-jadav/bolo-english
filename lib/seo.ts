import type { Metadata } from "next";

/**
 * Central SEO config. The production origin is read from NEXT_PUBLIC_SITE_URL
 * so nothing hard-codes a domain; set it in `.env.local` (and your host) once a
 * domain exists. Everything else (canonicals, OG urls, sitemap) derives from it.
 */
export const SITE = {
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  name: "Bolo English",
  title: "Bolo English — Learn English in Gujarati & Hindi",
  description:
    "Learn English from zero, explained in Gujarati and Hindi. Free lessons, quizzes, audio pronunciation, real-life role-play and an AI tutor — built for absolute beginners.",
  locale: "en_IN",
  altLocales: ["gu_IN", "hi_IN"],
  keywords: [
    "learn English",
    "English in Gujarati",
    "English in Hindi",
    "અંગ્રેજી શીખો",
    "अंग्रेज़ी सीखें",
    "spoken English",
    "English for beginners",
    "English speaking practice",
    "AI English tutor",
    "English lessons Gujarati Hindi",
  ],
};

/**
 * Build per-page metadata. `path` is the route (e.g. "/learn") — combined with
 * the root `metadataBase` it produces an absolute canonical + OG url.
 */
export function pageMeta({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const canonical = path === "/" ? "/" : path.replace(/\/$/, "");
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title: `${title} · ${SITE.name}`,
      description,
      url: canonical,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} · ${SITE.name}`,
      description,
    },
  };
}
