"use client";

import React, { createContext, useContext, useEffect, useMemo, useState, ReactNode } from "react";

export type UserRole = "user" | "farmer" | "agronomist" | "specialist" | "admin";

export type AuthUser = {
  uid: string;
  displayName: string;
  email: string;
  role: UserRole;
};

type AuthContextValue = {
  user: AuthUser | null;
  isLoading: boolean;
  isAuthenticated: boolean;

  // demo auth actions
  signInDemo: (email: string) => Promise<void>;
  signOutDemo: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

const LS_KEY = "agrobee_demo_user_v1";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // demo persistence
    try {
      const raw = localStorage.getItem(LS_KEY);
      if (raw) setUser(JSON.parse(raw));
    } catch {
      // ignore
    } finally {
      setIsLoading(false);
    }
  }, []);

  const signInDemo = async (email: string) => {
    setIsLoading(true);
    try {
      // very simple demo: role inferred by email keywords
      const lowered = (email || "").toLowerCase();
      const role: UserRole =
        lowered.includes("admin") ? "admin" :
        lowered.includes("agro") ? "agronomist" :
        lowered.includes("spec") ? "specialist" :
        lowered.includes("farm") ? "farmer" :
        "user";

      const demoUser: AuthUser = {
        uid: "demo-uid-001",
        displayName: "Demo User",
        email,
        role,
      };

      setUser(demoUser);
      localStorage.setItem(LS_KEY, JSON.stringify(demoUser));
    } finally {
      setIsLoading(false);
    }
  };

  const signOutDemo = async () => {
    setIsLoading(true);
    try {
      setUser(null);
      localStorage.removeItem(LS_KEY);
    } finally {
      setIsLoading(false);
    }
  };

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isLoading,
      isAuthenticated: !!user,
      signInDemo,
      signOutDemo,
    }),
    [user, isLoading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider />");
  return ctx;
}

export default AuthProvider;
