import { createContext, useContext, useState, useEffect, ReactNode } from "react";

const AUTH_KEY = "chatme_authenticated";
const TIER_KEY = "chatme_tier";

export type SubscriptionTier = "free" | "plus" | "premium" | "creator" | "business" | "enterprise";

export const TIER_ORDER: SubscriptionTier[] = ["free", "plus", "premium", "creator", "business", "enterprise"];

export function hasTier(userTier: SubscriptionTier, required: SubscriptionTier): boolean {
  return TIER_ORDER.indexOf(userTier) >= TIER_ORDER.indexOf(required);
}

export const TIER_META: Record<SubscriptionTier, { name: string; color: string; gradient: string; badge: string }> = {
  free:       { name: "Free",       color: "#6B7280", gradient: "from-gray-500 to-slate-600",    badge: "" },
  plus:       { name: "Plus",       color: "#8B5CF6", gradient: "from-violet-500 to-purple-600", badge: "✦" },
  premium:    { name: "Premium",    color: "#E91E63", gradient: "from-pink-500 to-rose-600",     badge: "✓" },
  creator:    { name: "Creator",    color: "#F97316", gradient: "from-orange-500 to-amber-500",  badge: "🎨" },
  business:   { name: "Business",   color: "#2563EB", gradient: "from-blue-500 to-indigo-600",   badge: "⭐" },
  enterprise: { name: "Enterprise", color: "#F59E0B", gradient: "from-yellow-500 to-amber-600",  badge: "♦" },
};

interface AppContextType {
  darkMode: boolean;
  toggleDarkMode: () => void;
  isAuthenticated: boolean;
  login: () => void;
  logout: () => void;
  subscriptionTier: SubscriptionTier;
  setSubscriptionTier: (tier: SubscriptionTier) => void;
}

const AppContext = createContext<AppContextType>({
  darkMode: false,
  toggleDarkMode: () => {},
  isAuthenticated: false,
  login: () => {},
  logout: () => {},
  subscriptionTier: "free",
  setSubscriptionTier: () => {},
});

export function AppProvider({ children }: { children: ReactNode }) {
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem("darkMode") === "true");
  const [isAuthenticated, setIsAuthenticated] = useState(() => localStorage.getItem(AUTH_KEY) === "true");
  const [subscriptionTier, setSubscriptionTierState] = useState<SubscriptionTier>(
    () => (localStorage.getItem(TIER_KEY) as SubscriptionTier) || "free"
  );

  useEffect(() => {
    localStorage.setItem("darkMode", String(darkMode));
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode((p) => !p);

  const login = () => {
    localStorage.setItem(AUTH_KEY, "true");
    setIsAuthenticated(true);
  };

  const logout = () => {
    localStorage.removeItem(AUTH_KEY);
    setIsAuthenticated(false);
  };

  const setSubscriptionTier = (tier: SubscriptionTier) => {
    localStorage.setItem(TIER_KEY, tier);
    setSubscriptionTierState(tier);
  };

  return (
    <AppContext.Provider value={{ darkMode, toggleDarkMode, isAuthenticated, login, logout, subscriptionTier, setSubscriptionTier }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
