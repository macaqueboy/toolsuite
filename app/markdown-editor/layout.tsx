import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Live Markdown Editor",
  description: "Write Markdown with a live preview side by side. See your formatted output update in real time as you type.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
