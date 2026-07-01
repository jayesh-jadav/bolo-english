import type { Metadata } from "next";

// Personal auth screen — keep it out of search results.
export const metadata: Metadata = {
  title: "Log in",
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
