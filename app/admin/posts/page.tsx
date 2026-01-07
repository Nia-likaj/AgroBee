"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/components/auth/AuthProvider";
import { demoPosts } from "@/constants/demoData";

export default function AdminPostsPage() {
  const router = useRouter();
  const { isAuthenticated, isLoading, user } = useAuth();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) router.replace("/login");
    if (!isLoading && isAuthenticated && user?.role !== "admin") router.replace("/dashboard");
  }, [isLoading, isAuthenticated, user, router]);

  if (isLoading) return <div className="mx-auto max-w-6xl px-4 py-10">Loading...</div>;
  if (!isAuthenticated || user?.role !== "admin") return null;

  const posts = demoPosts
    .slice()
    .sort((a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt));

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-[color:var(--primary-dark)]">Admin • Posts</h1>
          <p className="mt-2 text-sm text-black/70">Lista demo. Më pas approve/publish workflow.</p>
        </div>
        <Link href="/admin" className="underline text-sm text-black/70">Back</Link>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {posts.map((p) => (
          <div key={p.id} className="glass rounded-3xl p-5">
            <div className="text-xs text-black/55">{p.topic} • {p.authorRole}</div>
            <div className="mt-1 font-semibold text-[color:var(--primary-dark)]">{p.title}</div>
            <div className="mt-2 text-sm text-black/70">{p.excerpt}</div>
            <div className="mt-3 text-xs text-black/55">
              {p.authorName} • {new Date(p.publishedAt).toLocaleDateString("sq-AL")}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
