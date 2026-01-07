"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/auth/AuthProvider";

export default function ProfilePage() {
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
        <h1 className="text-2xl font-semibold text-[color:var(--primary-dark)]">Profili</h1>
        <p className="mt-2 text-sm text-black/70">Informacion i thjeshtë demo.</p>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <Info label="Emri" value={user?.displayName ?? "-"} />
          <Info label="Email" value={user?.email ?? "-"} />
          <Info label="Roli" value={user?.role ?? "-"} />
          <Info label="UID" value={user?.uid ?? "-"} />
        </div>
      </div>
    </main>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border bg-white/60 p-4">
      <div className="text-xs text-black/55">{label}</div>
      <div className="mt-1 text-sm font-semibold text-[color:var(--primary-dark)] break-all">{value}</div>
    </div>
  );
}
