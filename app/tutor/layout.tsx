import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Ask the AI Tutor",
  description:
    "Ask any question about English words, sentences or grammar and get a clear answer in Gujarati or Hindi from a free AI English tutor.",
  path: "/tutor",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
