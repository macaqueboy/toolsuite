"use client";

import { usePremium } from "@/lib/premium-context";

const STORAGE_KEY = "toolsuite_usage";
const FREE_LIMIT = 3;

interface UsageData {
  count: number;
  date: string; // YYYY-MM-DD
}

function today(): string {
  return new Date().toISOString().slice(0, 10);
}

function getUsage(): UsageData {
  if (typeof window === "undefined") return { count: 0, date: today() };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { count: 0, date: today() };
    const data: UsageData = JSON.parse(raw);
    if (data.date !== today()) return { count: 0, date: today() };
    return data;
  } catch {
    return { count: 0, date: today() };
  }
}

function saveUsage(data: UsageData) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

/**
 * trackUse() — call before each conversion.
 * Returns true  → proceed (under free limit)
 * Returns false → limit hit, premium modal opened, block the action
 */
export function useUsage() {
  const { openPremium } = usePremium();

  function trackUse(): boolean {
    const usage = getUsage();
    if (usage.count >= FREE_LIMIT) {
      openPremium();
      return false;
    }
    saveUsage({ count: usage.count + 1, date: today() });
    return true;
  }

  return { trackUse };
}
