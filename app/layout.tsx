import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Header } from "@/components/header";
import { Sidebar } from "@/components/sidebar";
import { PremiumProvider } from "@/lib/premium-context";
import { GlobalPremiumModal } from "@/components/premium-modal";
import Script from "next/script";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "ToolSuite — Free Online Document & Text Conversion Tools",
    template: "%s | ToolSuite",
  },
  description:
    "Free online tools for converting PDF, Markdown, HTML, JSON, YAML, CSV, and more. All processing happens in your browser — your files never leave your device.",
  metadataBase: new URL("https://tools.galeia.top"),
  openGraph: {
    type: "website",
    siteName: "ToolSuite",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {/* LemonSqueezy overlay checkout script */}
        <Script
          src="https://app.lemonsqueezy.com/js/lemon.js"
          strategy="lazyOnload"
        />
        <ThemeProvider>
          <PremiumProvider>
            <GlobalPremiumModal />
            <Header />
            <div className="flex flex-1 overflow-hidden">
              <aside className="hidden lg:block w-56 border-r border-border overflow-y-auto shrink-0">
                <Sidebar />
              </aside>
              <main className="flex-1 overflow-y-auto">{children}</main>
            </div>
          </PremiumProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
