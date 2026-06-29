import type { Metadata } from "next";
import { scenarios } from "@/lib/scenarios";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const s = scenarios.find((x) => x.id === category);
  const name = s?.title.en ?? "Conversation";
  return pageMeta({
    title: `${name} — English Role-play`,
    description: s
      ? `Practise the "${name}" conversation in English by chatting with an AI partner. Real-life role-play with guidance in Gujarati and Hindi.`
      : "Practise a real English conversation by chatting with an AI partner, with guidance in Gujarati and Hindi.",
    path: `/scenarios/${category}`,
  });
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
