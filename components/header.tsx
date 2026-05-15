"use client";

import { Sun, Moon, Menu, X, Crown } from "lucide-react";
import { useTheme } from "@/components/theme-provider";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Sidebar } from "@/components/sidebar";
import Link from "next/link";
import { usePremium } from "@/lib/premium-context";

export function Header() {
  const { theme, toggle } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { openPremium } = usePremium();

  return (
    <>
      <header className="sticky top-0 z-50 h-12 border-b border-border bg-background/80 backdrop-blur-sm flex items-center px-4 gap-3">
        <button
          className="lg:hidden p-1.5 rounded-md hover:bg-accent"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
        <Link href="/" className="font-mono font-bold text-base tracking-tight">
          ToolSuite
        </Link>
        <div className="flex-1" />
        <Button
          variant="outline"
          size="sm"
          className="gap-1.5 text-xs"
          onClick={openPremium}
        >
          <Crown className="size-3.5" />
          Go Premium
        </Button>
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={toggle}
          aria-label="Toggle theme"
        >
          {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
        </Button>
      </header>

      {mobileOpen && (
        <div className="fixed inset-0 top-12 z-40 bg-background lg:hidden overflow-y-auto">
          <Sidebar onNavigate={() => setMobileOpen(false)} />
        </div>
      )}
    </>
  );
}
