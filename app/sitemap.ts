import type { MetadataRoute } from "next";
import { SITE } from "@/lib/seo";
import { categories } from "@/lib/lessons";
import { scenarios } from "@/lib/scenarios";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => `${SITE.url}${path}`;

  const staticRoutes: Array<{ path: string; priority: number; freq: MetadataRoute.Sitemap[number]["changeFrequency"] }> = [
    { path: "/", priority: 1.0, freq: "weekly" },
    { path: "/learn", priority: 0.9, freq: "weekly" },
    { path: "/scenarios", priority: 0.8, freq: "weekly" },
    { path: "/coach", priority: 0.8, freq: "monthly" },
    { path: "/speaking", priority: 0.7, freq: "monthly" },
    { path: "/tutor", priority: 0.7, freq: "monthly" },
    { path: "/vocab", priority: 0.6, freq: "monthly" },
    { path: "/daily", priority: 0.6, freq: "daily" },
    // /progress and /start are personal/onboarding screens (noindex) — omitted.
  ];

  const entries: MetadataRoute.Sitemap = staticRoutes.map((r) => ({
    url: url(r.path),
    changeFrequency: r.freq,
    priority: r.priority,
  }));

  for (const c of categories) {
    entries.push({ url: url(`/learn/${c.slug}`), changeFrequency: "monthly", priority: 0.7 });
    entries.push({ url: url(`/quiz/${c.slug}`), changeFrequency: "monthly", priority: 0.6 });
  }

  for (const s of scenarios) {
    entries.push({ url: url(`/scenarios/${s.id}`), changeFrequency: "monthly", priority: 0.6 });
  }

  return entries;
}
