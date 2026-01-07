import Link from "next/link";
import FarmGrid from "@/components/FarmGrid";
import { demoFarms } from "@/constants/demoData";

export default function FarmsPage() {
  const featured = demoFarms.filter((f) => f.isFeatured);
  const others = demoFarms.filter((f) => !f.isFeatured);

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-semibold text-[color:var(--primary-dark)]">Fermat</h1>
          <p className="mt-2 text-black/70">
            Shfleto fermat e kuruara dhe zbulo prodhues lokalë me produkte cilësore.
          </p>
        </div>
        <Link
          href="/login"
          className="rounded-xl border bg-white/70 px-4 py-2 text-sm font-semibold hover:bg-white transition"
        >
          Hyr për Favorites
        </Link>
      </div>

      <div className="mt-8">
        <h2 className="text-sm font-semibold text-black/60">Featured</h2>
        <div className="mt-4">
          <FarmGrid farms={featured} />
        </div>
      </div>

      <div className="mt-10">
        <h2 className="text-sm font-semibold text-black/60">Të tjera</h2>
        <div className="mt-4">
          <FarmGrid farms={others} />
        </div>
      </div>
    </main>
  );
}
