import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "PDF to Text Extractor",
  description: "Extract plain text from PDF files. Fast, private, client-side processing with no file uploads to any server.",
  openGraph: {
    title: "PDF to Text Extractor | ToolSuite",
    description: "Extract plain text from PDF files entirely in your browser.",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
