import type { Metadata } from "next";
import { getCategory } from "@/lib/lessons";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const cat = getCategory(category);
  const name = cat?.title.en ?? "Quiz";
  return pageMeta({
    title: `${name} — English Quiz`,
    description: `Test your English ${name.toLowerCase()} vocabulary with a multiple-choice quiz and instant feedback, explained in Gujarati and Hindi.`,
    path: `/quiz/${category}`,
  });
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
