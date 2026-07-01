import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "AI Interview Simulator",
  description:
    "Practise real job interviews in English with an AI interviewer — Frontend/React, AI/ML, Backend and Behavioural rounds. Get a scorecard and model answers. Guidance in Gujarati and Hindi.",
  path: "/interview",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
