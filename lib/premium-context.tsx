"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { isPremiumUser, activatePremium } from "@/lib/premium";

interface PremiumContextValue {
  open: boolean;
  isPremium: boolean;
  openPremium: () => void;
  closePremium: () => void;
  onPaymentSuccess: () => void;
}

const PremiumContext = createContext<PremiumContextValue>({
  open: false,
  isPremium: false,
  openPremium: () => {},
  closePremium: () => {},
  onPaymentSuccess: () => {},
});

export function PremiumProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [isPremium, setIsPremium] = useState(false);

  // Hydrate from localStorage on mount
  useEffect(() => {
    setIsPremium(isPremiumUser());
  }, []);

  function onPaymentSuccess() {
    activatePremium();
    setIsPremium(true);
    setOpen(false);
  }

  return (
    <PremiumContext.Provider
      value={{
        open,
        isPremium,
        openPremium: () => setOpen(true),
        closePremium: () => setOpen(false),
        onPaymentSuccess,
      }}
    >
      {children}
    </PremiumContext.Provider>
  );
}

export function usePremium() {
  return useContext(PremiumContext);
}
