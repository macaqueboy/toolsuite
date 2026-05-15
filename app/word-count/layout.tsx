import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Word Counter & Text Analyzer",
  description: "Count words, characters, sentences, paragraphs, and estimate reading time. Paste any text to analyze.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
