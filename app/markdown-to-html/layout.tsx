import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Markdown to HTML Converter",
  description: "Transform Markdown into clean, semantic HTML. Uses the marked.js library for accurate parsing and rendering.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
