import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "YAML to JSON Converter",
  description: "Convert between YAML and JSON formats bidirectionally. Handles nested structures, arrays, and complex types.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
