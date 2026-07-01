import type { Metadata } from "next";
import { interviewTracks } from "@/lib/interview";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ track: string }>;
}): Promise<Metadata> {
  const { track } = await params;
  const tr = interviewTracks.find((x) => x.id === track);
  const name = tr?.title.en ?? "Interview";
  return pageMeta({
    title: `${name} Interview — AI Mock Interview`,
    description: tr
      ? `Practise a ${name} job interview in English with an AI interviewer, then get a scorecard and model answers. Guidance in Gujarati and Hindi.`
      : "Practise a job interview in English with an AI interviewer, with a scorecard and model answers.",
    path: `/interview/${track}`,
  });
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
