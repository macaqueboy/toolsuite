import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "CSV to Markdown Table",
  description: "Transform CSV data into formatted Markdown tables. Paste or upload your CSV and get a ready-to-use table.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
