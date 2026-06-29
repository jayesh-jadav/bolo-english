import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "AI Writing Coach",
  description:
    "Write an English sentence and get instant corrections, a clear explanation in Gujarati or Hindi, and an improved version. A free AI English coach for beginners.",
  path: "/coach",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
