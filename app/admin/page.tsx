"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/auth/AuthProvider";

export default function AdminHomePage() {
  const router = useRouter();
  const { isAuthenticated, isLoading, user } = useAuth();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) router.replace("/login");
    if (!isLoading && isAuthenticated && user?.role !== "admin") router.replace("/dashboard");
  }, [isLoading, isAuthenticated, user, router]);

  if (isLoading) return <div className="mx-auto max-w-6xl px-4 py-10">Loading...</div>;
  if (!isAuthenticated || user?.role !== "admin") return null;

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <div className="glass rounded-3xl p-6">
        <h1 className="text-2xl font-semibold text-[color:var(--primary-dark)]">Admin Panel (Demo)</h1>
        <p className="mt-2 text-sm text-black/70">
          Menaxhim farms/posts/users. Më pas e lidhim me Firestore + rules.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link className="rounded-xl border bg-white/70 px-4 py-2 text-sm font-semibold hover:bg-white transition" href="/admin/farms">
            Farms
          </Link>
          <Link className="rounded-xl border bg-white/70 px-4 py-2 text-sm font-semibold hover:bg-white transition" href="/admin/posts">
            Posts
          </Link>
          <Link className="rounded-xl border bg-white/70 px-4 py-2 text-sm font-semibold hover:bg-white transition" href="/admin/users">
            Users
          </Link>
        </div>
      </div>
    </main>
  );
}
