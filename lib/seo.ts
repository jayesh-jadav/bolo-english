import type { Metadata } from "next";

/**
 * Central SEO config. The production origin is read from NEXT_PUBLIC_SITE_URL
 * so nothing hard-codes a domain; set it in `.env.local` (and your host) once a
 * domain exists. Everything else (canonicals, OG urls, sitemap) derives from it.
 */
export const SITE = {
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  name: "Bolo English",
  title: "Bolo English — Professional English for Work & Interviews",
  description:
    "Speak English confidently at work. AI interview simulator, meeting and office role-play with feedback, a writing assistant and a grammar coach — explained in Gujarati and Hindi, built for working professionals and software engineers.",
  locale: "en_IN",
  altLocales: ["gu_IN", "hi_IN"],
  keywords: [
    "professional English",
    "English for interviews",
    "spoken English for professionals",
    "business English",
    "English for software engineers",
    "interview preparation English",
    "English speaking practice",
    "AI English coach",
    "English in Gujarati",
    "English in Hindi",
    "અંગ્રેજી શીખો",
    "अंग्रेज़ी सीखें",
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
