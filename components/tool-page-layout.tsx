"use client";

import { ReactNode } from "react";
import Link from "next/link";
import { tools } from "@/lib/tools";
import { generateJsonLd } from "@/lib/json-ld";
import { AdSlot } from "@/components/tool-ui";
import { PremiumModal } from "@/components/premium-modal";
import { useUsage } from "@/lib/use-usage";

interface ToolPageLayoutProps {
  slug: string;
  title: string;
  description: string;
  children: ReactNode;
  howItWorks: string[];
  faq: { q: string; a: string }[];
}

export function ToolPageLayout({
  slug,
  title,
  description,
  children,
  howItWorks,
  faq,
}: ToolPageLayoutProps) {
  const { showPremium, dismissPremium } = useUsage();
  const jsonLd = generateJsonLd(slug);

  const related = tools.filter((t) => t.slug !== slug).slice(0, 4);

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <PremiumModal open={showPremium} onDismiss={dismissPremium} />

      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}

      <div className="mb-4">
        <h1 className="text-xl font-bold tracking-tight">{title}</h1>
        <p className="text-sm text-muted-foreground mt-1">{description}</p>
      </div>

      <AdSlot position="top" />

      <div className="mb-8">{children}</div>

      <section className="mb-8">
        <h2 className="text-sm font-semibold mb-3">How it works</h2>
        <ul className="space-y-1.5">
          {howItWorks.map((item, i) => (
            <li key={i} className="text-sm text-muted-foreground flex gap-2">
              <span className="text-foreground font-mono text-xs mt-0.5">{i + 1}.</span>
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-sm font-semibold mb-3">FAQ</h2>
        <div className="space-y-4">
          {faq.map((item, i) => (
            <div key={i}>
              <h3 className="text-sm font-medium">{item.q}</h3>
              <p className="text-sm text-muted-foreground mt-0.5">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-sm font-semibold mb-3">Related Tools</h2>
        <div className="flex flex-wrap gap-2">
          {related.map((tool) => (
            <Link
              key={tool.slug}
              href={`/${tool.slug}`}
              className="px-3 py-1.5 rounded-md text-xs bg-secondary text-secondary-foreground hover:bg-accent transition-colors"
            >
              {tool.shortName}
            </Link>
          ))}
        </div>
      </section>

      <AdSlot position="bottom" />
    </div>
  );
}
