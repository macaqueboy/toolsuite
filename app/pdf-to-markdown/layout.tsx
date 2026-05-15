import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "PDF to Markdown Converter",
  description: "Convert PDF documents to clean Markdown format. Free, private, client-side processing — your files never leave your browser.",
  openGraph: {
    title: "PDF to Markdown Converter | ToolSuite",
    description: "Convert PDF documents to clean Markdown format entirely in your browser.",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
