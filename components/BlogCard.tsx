import Link from "next/link";
import type { Post } from "../constants/demoData";

function roleLabel(role: Post["authorRole"]) {
  if (role === "farmer") return "Fermer";
  if (role === "agronomist") return "Agronom";
  return "Specialist";
}

export default function BlogCard({ post }: { post: Post }) {
  return (
    <div className="glass rounded-3xl p-5 hover:shadow-sm transition">
      <div className="flex flex-wrap gap-2">
        <span className="inline-flex items-center rounded-full border bg-white/70 px-3 py-1 text-xs font-medium text-black/70">
          {post.topic}
        </span>
        <span className="inline-flex items-center rounded-full border bg-white/70 px-3 py-1 text-xs font-medium text-black/70">
          {roleLabel(post.authorRole)}
        </span>
      </div>

      <h3 className="text-lg font-semibold text-(--primary-dark)">{post.title}</h3>
      <p className="mt-2 text-sm text-black/70 line-clamp-3">{post.excerpt}</p>

      <div className="mt-4 flex items-center justify-between text-xs text-black/55">
        <span>{post.authorName}</span>
        <span>{new Date(post.publishedAt).toLocaleDateString("sq-AL")}</span>
      </div>

      <Link
        href={`/blog/${post.slug}`}
        className="mt-5 inline-flex w-full items-center justify-center rounded-xl border bg-white/70 px-4 py-2 text-sm font-semibold hover:bg-white transition"
      >
        Lexo artikullin
      </Link>
    </div>
  );
}
