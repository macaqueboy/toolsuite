import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "HTML to Markdown Converter",
  description: "Convert HTML markup to clean Markdown using Turndown. Preserves headings, links, images, and formatting.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
