import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "CSV to JSON Converter",
  description: "Convert CSV data to JSON arrays and back. Uses PapaParse for robust parsing of complex CSV files.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
