"use client";

import { useState, useCallback } from "react";

const DAILY_LIMIT = 3;
const STORAGE_KEY = "toolsuite_usage";

interface UsageData {
  count: number;
  date: string;
}

function getToday(): string {
  return new Date().toISOString().split("T")[0];
}

function getUsage(): UsageData {
  if (typeof window === "undefined") return { count: 0, date: getToday() };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { count: 0, date: getToday() };
    const data: UsageData = JSON.parse(raw);
    if (data.date !== getToday()) return { count: 0, date: getToday() };
    return data;
  } catch {
    return { count: 0, date: getToday() };
  }
}

function setUsage(data: UsageData) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function useUsage() {
  const [showPremium, setShowPremium] = useState(false);

  const trackUse = useCallback((): boolean => {
    const usage = getUsage();
    const newCount = usage.count + 1;
    setUsage({ count: newCount, date: getToday() });
    if (newCount > DAILY_LIMIT) {
      setShowPremium(true);
      return false;
    }
    return true;
  }, []);

  const dismissPremium = useCallback(() => {
    setShowPremium(false);
  }, []);

  return { trackUse, showPremium, dismissPremium };
}
