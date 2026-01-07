"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/auth/AuthProvider";
import DashboardTabs from "@/components/DashboardTabs";

export default function DashboardPage() {
  const router = useRouter();
  const { isAuthenticated, isLoading, user } = useAuth();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) router.replace("/login");
  }, [isLoading, isAuthenticated, router]);

  if (isLoading) return <div className="mx-auto max-w-6xl px-4 py-10">Loading...</div>;
  if (!isAuthenticated) return null;

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <div className="glass rounded-3xl p-6">
        <h1 className="text-2xl font-semibold text-[color:var(--primary-dark)]">Dashboard</h1>
        <p className="mt-2 text-sm text-black/70">
          Mirë se erdhe, <b>{user?.displayName}</b>. Këtu do shfaqen favorites dhe feed.
        </p>

        <div className="mt-6">
          <DashboardTabs />
        </div>
      </div>
    </main>
  );
}
