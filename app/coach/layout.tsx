import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "AI Grammar Coach",
  description:
    "Write an English sentence and get an instant correction, a clear explanation in Gujarati or Hindi, and a more natural, professional version. An AI grammar coach for working professionals.",
  path: "/coach",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
