import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Markdown Table Generator",
  description: "Build Markdown tables visually with a spreadsheet-like interface. Add rows, columns, and export as Markdown.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
