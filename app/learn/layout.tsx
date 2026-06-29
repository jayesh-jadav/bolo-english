import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "English Lessons",
  description:
    "Learn English vocabulary across six topics — greetings, numbers, colours, family, food and daily phrases — with flashcards, audio pronunciation and quizzes, explained in Gujarati and Hindi.",
  path: "/learn",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
