import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Daily Challenge",
  description:
    "Build an English-learning habit with one short daily challenge — a quick task to keep your streak alive, explained in Gujarati and Hindi.",
  path: "/daily",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
