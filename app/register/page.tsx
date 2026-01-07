import Link from "next/link";
import Hero from "../../components/Hero";
import FarmGrid from "../../components/FarmGrid";
import BlogCard from "../../components/BlogCard";
import { demoFarms, demoPosts } from "../../constants/demoData";

export default function HomePage() {
  const featured = demoFarms.filter((f) => f.isFeatured);
  const latestPosts = demoPosts
    .slice()
    .sort((a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt))
    .slice(0, 3);

  return (
    <main className="bg-grid">
      <Hero />

      <section className="mx-auto max-w-6xl px-4 pb-12">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-xl md:text-2xl font-semibold text-(--primary-dark)">
              Fermat e preferuara
            </h2>
            <p className="mt-1 text-sm text-(--primary-dark)">
              Përzgjedhje demo.
            </p>
          </div>
          <Link
            href="/farms"
            className="rounded-xl border bg-white/70 px-4 py-2 text-sm font-semibold hover:bg-white transition"
          >
            Shiko të gjitha
          </Link>
        </div>

        <div className="mt-5">
          <FarmGrid farms={featured} />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-xl md:text-2xl font-semibold text-(--primary-dark)">
              Nga blogu
            </h2>
            <p className="mt-1 text-sm text-(--primary-dark)">
              Artikuj nga fermerë/agronomë/specialistë.
            </p>
          </div>
          <Link
            href="/blog"
            className="rounded-xl border bg-white/70 px-4 py-2 text-sm font-semibold hover:bg-white transition"
          >
            Shiko blogun
          </Link>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {latestPosts.map((p) => (
            <BlogCard key={p.id} post={p} />
          ))}
        </div>
      </section>
    </main>
  );
}
