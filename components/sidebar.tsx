"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { tools, categories, type ToolCategory } from "@/lib/tools";

export function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col gap-1 py-4 px-3 text-sm">
      <Link
        href="/"
        onClick={onNavigate}
        className={cn(
          "px-3 py-1.5 rounded-md font-medium transition-colors",
          pathname === "/"
            ? "bg-accent text-accent-foreground"
            : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
        )}
      >
        All Tools
      </Link>
      <div className="h-px bg-border my-2" />
      {(Object.keys(categories) as ToolCategory[]).map((cat) => (
        <div key={cat} className="mb-2">
          <div className="px-3 py-1 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            {categories[cat].emoji} {categories[cat].label}
          </div>
          {tools
            .filter((t) => t.category === cat)
            .map((tool) => (
              <Link
                key={tool.slug}
                href={`/${tool.slug}`}
                onClick={onNavigate}
                className={cn(
                  "block px-3 py-1.5 rounded-md transition-colors truncate",
                  pathname === `/${tool.slug}`
                    ? "bg-accent text-accent-foreground font-medium"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
                )}
              >
                {tool.shortName}
              </Link>
            ))}
        </div>
      ))}
    </nav>
  );
}
