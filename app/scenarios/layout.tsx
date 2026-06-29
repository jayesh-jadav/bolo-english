import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Role-play Conversations",
  description:
    "Practise real English conversations — job interviews, restaurants, airports, shopping and more — by chatting with an AI partner. Guidance in Gujarati and Hindi.",
  path: "/scenarios",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
