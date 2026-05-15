"use client";

import { createContext, useContext, useState, ReactNode } from "react";

interface PremiumContextValue {
  open: boolean;
  openPremium: () => void;
  closePremium: () => void;
}

const PremiumContext = createContext<PremiumContextValue>({
  open: false,
  openPremium: () => {},
  closePremium: () => {},
});

export function PremiumProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <PremiumContext.Provider
      value={{
        open,
        openPremium: () => setOpen(true),
        closePremium: () => setOpen(false),
      }}
    >
      {children}
    </PremiumContext.Provider>
  );
}

export function usePremium() {
  return useContext(PremiumContext);
}
