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
  const name = cat?.title.en ?? "Lesson";
  return pageMeta({
    title: `${name} — English Lesson`,
    description: `Learn ${name.toLowerCase()} in English with flashcards, audio pronunciation and examples, explained in Gujarati and Hindi.`,
    path: `/learn/${category}`,
  });
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
