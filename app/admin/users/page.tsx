"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/components/auth/AuthProvider";

export default function AdminUsersPage() {
  const router = useRouter();
  const { isAuthenticated, isLoading, user } = useAuth();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) router.replace("/login");
    if (!isLoading && isAuthenticated && user?.role !== "admin") router.replace("/dashboard");
  }, [isLoading, isAuthenticated, user, router]);

  if (isLoading) return <div className="mx-auto max-w-6xl px-4 py-10">Loading...</div>;
  if (!isAuthenticated || user?.role !== "admin") return null;

  // demo users table (we only have current user)
  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-[color:var(--primary-dark)]">Admin • Users</h1>
          <p className="mt-2 text-sm text-black/70">Lista demo. Më pas roles nga Firestore.</p>
        </div>
        <Link href="/admin" className="underline text-sm text-black/70">Back</Link>
      </div>

      <div className="mt-6 glass rounded-3xl p-6">
        <div className="text-sm font-semibold text-[color:var(--primary-dark)]">Current session user</div>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <Box label="Display name" value={user?.displayName ?? "-"} />
          <Box label="Email" value={user?.email ?? "-"} />
          <Box label="Role" value={user?.role ?? "-"} />
          <Box label="UID" value={user?.uid ?? "-"} />
        </div>
      </div>
    </main>
  );
}

function Box({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border bg-white/60 p-4">
      <div className="text-xs text-black/55">{label}</div>
      <div className="mt-1 text-sm font-semibold text-[color:var(--primary-dark)] break-all">{value}</div>
    </div>
  );
}
