import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "English Lessons",
  description:
    "Practise professional English across six workplace topics — office communication, meetings, interviews, email, presentations and tech English — with flashcards, audio and quizzes, explained in Gujarati and Hindi.",
  path: "/learn",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
