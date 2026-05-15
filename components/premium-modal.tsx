"use client";

import { Button } from "@/components/ui/button";
import { X, Crown, Check, Sparkles } from "lucide-react";
import { usePremium } from "@/lib/premium-context";
import { useEffect } from "react";

// LemonSqueezy checkout URL — replace with your product URL from lemonsqueezy.com
// Format: https://yourstore.lemonsqueezy.com/buy/YOUR-PRODUCT-UUID
const CHECKOUT_URL = process.env.NEXT_PUBLIC_LEMONSQUEEZY_CHECKOUT_URL ?? "";

// Global modal driven by PremiumContext — place once in layout
export function GlobalPremiumModal() {
  const { open, closePremium, onPaymentSuccess, isPremium } = usePremium();

  // Listen for LemonSqueezy payment success event
  useEffect(() => {
    function handleLSEvent(e: CustomEvent) {
      if (
        e.detail?.event === "Checkout.Success" ||
        e.detail?.event === "Order.Created"
      ) {
        onPaymentSuccess();
      }
    }
    window.addEventListener("LemonSqueezy.Event" as never, handleLSEvent as EventListener);
    return () =>
      window.removeEventListener("LemonSqueezy.Event" as never, handleLSEvent as EventListener);
  }, [onPaymentSuccess]);

  return <PremiumModal open={open} onDismiss={closePremium} isPremium={isPremium} />;
}

interface PremiumModalProps {
  open: boolean;
  onDismiss: () => void;
  isPremium?: boolean;
}

export function PremiumModal({ open, onDismiss, isPremium }: PremiumModalProps) {
  if (!open) return null;

  function handleUpgrade() {
    if (!CHECKOUT_URL) {
      // Fallback until checkout URL is configured
      window.open("https://lemonsqueezy.com", "_blank");
      return;
    }
    // Open LemonSqueezy overlay checkout
    if (typeof window !== "undefined" && (window as Window & { LemonSqueezy?: { Url?: { Open: (url: string) => void } } }).LemonSqueezy?.Url?.Open) {
      (window as Window & { LemonSqueezy?: { Url?: { Open: (url: string) => void } } }).LemonSqueezy!.Url!.Open(CHECKOUT_URL);
    } else {
      window.open(CHECKOUT_URL, "_blank");
    }
  }

  if (isPremium) {
    return (
      <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center">
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onDismiss} />
        <div className="relative w-full max-w-md bg-card border border-border rounded-t-2xl sm:rounded-2xl p-6 shadow-2xl text-center">
          <button onClick={onDismiss} className="absolute top-4 right-4 p-1 rounded-md hover:bg-accent transition-colors" aria-label="Close">
            <X className="size-4" />
          </button>
          <div className="flex justify-center mb-3">
            <div className="p-3 rounded-xl bg-primary/10">
              <Sparkles className="size-6 text-primary" />
            </div>
          </div>
          <h2 className="text-lg font-semibold mb-1">You&apos;re Premium ✨</h2>
          <p className="text-sm text-muted-foreground mb-4">Unlimited access to all tools, no ads, no limits.</p>
          <Button className="w-full h-10" onClick={onDismiss}>Got it</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onDismiss} />
      <div className="relative w-full max-w-md bg-card border border-border rounded-t-2xl sm:rounded-2xl p-6 shadow-2xl">
        <button
          onClick={onDismiss}
          className="absolute top-4 right-4 p-1 rounded-md hover:bg-accent transition-colors"
          aria-label="Close"
        >
          <X className="size-4" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="p-2.5 rounded-xl bg-primary/10">
            <Crown className="size-5 text-primary" />
          </div>
          <div>
            <h2 className="text-lg font-semibold leading-tight">Go Premium</h2>
            <p className="text-xs text-muted-foreground">Unlimited access, no ads</p>
          </div>
        </div>

        <ul className="text-sm space-y-2.5 mb-6">
          {[
            "Unlimited conversions across all 14+ tools",
            "Priority processing for large files",
            "No ads — clean, distraction-free interface",
            "Early access to new tools",
          ].map((feat) => (
            <li key={feat} className="flex items-start gap-2.5">
              <Check className="size-4 text-primary shrink-0 mt-0.5" />
              <span className="text-muted-foreground">{feat}</span>
            </li>
          ))}
        </ul>

        <div className="bg-muted/40 rounded-xl p-4 mb-5 text-center">
          <span className="text-3xl font-bold">$5</span>
          <span className="text-muted-foreground text-sm"> / month</span>
          <p className="text-xs text-muted-foreground mt-1">Cancel anytime</p>
        </div>

        <Button className="w-full h-10 font-medium" onClick={handleUpgrade}>
          <Crown className="size-4 mr-2" />
          Upgrade to Premium
        </Button>
        <button
          onClick={onDismiss}
          className="w-full mt-2 text-xs text-muted-foreground hover:text-foreground text-center py-1 transition-colors"
        >
          Maybe later
        </button>
      </div>
    </div>
  );
}
