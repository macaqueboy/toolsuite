import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "JSON Formatter & Validator",
  description: "Format, validate, minify, and beautify JSON data. Instant syntax error detection with line numbers.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
