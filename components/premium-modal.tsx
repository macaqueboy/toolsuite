"use client";

import { Button } from "@/components/ui/button";
import { X, Crown } from "lucide-react";

interface PremiumModalProps {
  open: boolean;
  onDismiss: () => void;
}

export function PremiumModal({ open, onDismiss }: PremiumModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onDismiss}
      />
      <div className="relative w-full max-w-md bg-card border border-border rounded-t-2xl sm:rounded-2xl p-6 animate-in slide-in-from-bottom-4 duration-300">
        <button
          onClick={onDismiss}
          className="absolute top-4 right-4 p-1 rounded-md hover:bg-accent"
          aria-label="Close"
        >
          <X className="size-4" />
        </button>

        <div className="flex items-center gap-2 mb-3">
          <div className="p-2 rounded-lg bg-primary/10">
            <Crown className="size-5 text-primary" />
          </div>
          <h2 className="text-lg font-semibold">Unlock Unlimited Access</h2>
        </div>

        <p className="text-sm text-muted-foreground mb-4">
          You&apos;ve used your 3 free conversions for today. Upgrade to Premium for unlimited access to all tools, no daily limits.
        </p>

        <ul className="text-sm space-y-2 mb-6">
          <li className="flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-primary" />
            Unlimited conversions across all tools
          </li>
          <li className="flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-primary" />
            Priority processing for large files
          </li>
          <li className="flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-primary" />
            No ads, clean interface
          </li>
        </ul>

        <Button className="w-full h-10 font-medium" onClick={onDismiss}>
          Upgrade for $5/month
        </Button>
        <button
          onClick={onDismiss}
          className="w-full mt-2 text-xs text-muted-foreground hover:text-foreground text-center py-1"
        >
          Maybe later
        </button>
      </div>
    </div>
  );
}
