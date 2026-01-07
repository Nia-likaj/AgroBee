import BlogCard from "@/components/BlogCard";
import { demoPosts } from "@/constants/demoData";

export default function BlogPage() {
  const posts = demoPosts
    .slice()
    .sort((a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt));

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-2xl md:text-3xl font-semibold text-[color:var(--primary-dark)]">Blog</h1>
      <p className="mt-2 text-black/70">
        Artikuj nga fermerë, agronomë dhe specialistë: praktika, guida dhe eksperienca.
      </p>

      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((p) => (
          <BlogCard key={p.id} post={p} />
        ))}
      </div>
    </main>
  );
}
