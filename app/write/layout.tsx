import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "AI Writing Assistant",
  description:
    "Rewrite your work emails, Slack and chat messages into natural, professional English with an AI writing assistant. Choose a tone and see what improved, explained in Gujarati and Hindi.",
  path: "/write",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
