import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "My Vocabulary",
  description:
    "Review and revise the English words you've saved, with meanings and pronunciation written in Gujarati and Hindi.",
  path: "/vocab",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
