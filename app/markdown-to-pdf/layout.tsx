import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Markdown to PDF Converter",
  description: "Convert Markdown text to downloadable PDF documents. Supports headings, lists, code blocks, and basic formatting.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
