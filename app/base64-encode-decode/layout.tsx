import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Base64 Encoder & Decoder",
  description: "Encode text or files to Base64 and decode Base64 strings back. Supports binary files and UTF-8 text.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
