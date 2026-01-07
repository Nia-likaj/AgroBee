"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  { href: "/dashboard", label: "Overview" },
  { href: "/dashboard/favorites", label: "Favorites" },
  { href: "/dashboard/feed", label: "Feed" },
];

export default function DashboardTabs() {
  const pathname = usePathname();

  return (
    <div className="glass rounded-2xl p-2 flex flex-wrap gap-2">
      {tabs.map((t) => {
        const active = pathname === t.href;
        return (
          <Link
            key={t.href}
            href={t.href}
            className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
              active ? "text-white" : "text-black/70 hover:text-black"
            }`}
            style={{
              background: active ? "linear-gradient(90deg, var(--primary), var(--accent))" : "transparent",
              border: active ? "1px solid rgba(255,255,255,0.25)" : "1px solid rgba(0,0,0,0.08)",
            }}
          >
            {t.label}
          </Link>
        );
      })}
    </div>
  );
}
