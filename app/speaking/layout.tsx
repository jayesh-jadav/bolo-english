import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Speaking Practice",
  description:
    "Practise English pronunciation out loud and get an instant score on how clearly you spoke, right in your browser. Free, no sign-up.",
  path: "/speaking",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
