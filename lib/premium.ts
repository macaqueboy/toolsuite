// Premium state — persisted in localStorage
// Key is set after a successful LemonSqueezy checkout event

const PREMIUM_KEY = "toolsuite_premium";

export function isPremiumUser(): boolean {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(PREMIUM_KEY) === "true";
}

export function activatePremium(): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(PREMIUM_KEY, "true");
}

export function deactivatePremium(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(PREMIUM_KEY);
}
