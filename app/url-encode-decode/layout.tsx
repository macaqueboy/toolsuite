import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "URL Encoder & Decoder",
  description: "Encode and decode URL components. Handles special characters, query parameters, and full URLs.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
