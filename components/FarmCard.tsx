import Link from "next/link";
import type { Farm } from "../constants/demoData";
import FavoriteButton from "../components/FavoriteButton";

export default function FarmCard({ farm }: { farm: Farm }) {
  return (
    <div className="glass rounded-3xl p-5 hover:shadow-sm transition">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-xl font-semibold text-(--primary-dark)">{farm.name}</h3>
          <p className="text-sm text-(--primary-dark)">
            {farm.location.qarku}, {farm.location.qyteti} • {farm.category}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="text-sm font-semibold text-(--primary-dark)">⭐ {farm.rating.toFixed(1)}</div>
          <FavoriteButton farmId={farm.id} />
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {farm.isFeatured ? (
          <span className="inline-flex items-center rounded-full border bg-white/70 px-3 py-1 text-xs font-medium text-black/70">
            Featured
          </span>
        ) : null}
        {farm.tags?.slice(0, 2).map((t) => (
          <span
            key={t}
            className="inline-flex items-center rounded-full border bg-white/70 px-3 py-1 text-xs font-medium text-black/70"
          >
            {t}
          </span>
        ))}
      </div>

      <Link
        href={`/farms/${farm.slug}`}
        className="mt-5 inline-flex w-full items-center justify-center rounded-xl border bg-white/70 px-4 py-2 text-sm font-semibold hover:bg-white transition"
      >
        Shiko detajet
      </Link>
    </div>
  );
}
