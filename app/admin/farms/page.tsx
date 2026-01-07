"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/components/auth/AuthProvider";
import { demoFarms } from "@/constants/demoData";

export default function AdminFarmsPage() {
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
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-[color:var(--primary-dark)]">Admin • Farms</h1>
          <p className="mt-2 text-sm text-black/70">Lista demo. Më pas CRUD me Firestore.</p>
        </div>
        <Link href="/admin" className="underline text-sm text-black/70">Back</Link>
      </div>

      <div className="mt-6 glass rounded-3xl p-6 overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="text-left text-black/60">
            <tr>
              <th className="py-2">Name</th>
              <th className="py-2">Category</th>
              <th className="py-2">Location</th>
              <th className="py-2">Rating</th>
            </tr>
          </thead>
          <tbody>
            {demoFarms.map((f) => (
              <tr key={f.id} className="border-t border-black/10">
                <td className="py-2 font-semibold text-[color:var(--primary-dark)]">{f.name}</td>
                <td className="py-2">{f.category}</td>
                <td className="py-2">{f.location.qarku}, {f.location.qyteti}</td>
                <td className="py-2">⭐ {f.rating.toFixed(1)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
