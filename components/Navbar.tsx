"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "../components/auth/AuthProvider";

const navItems = [
  { href: "/farms", label: "Fermat" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "Rreth nesh" },
];

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname.startsWith(href);
}

export default function Navbar() {
  const pathname = usePathname();
  const { isAuthenticated, user, signOutDemo } = useAuth();

  return (
    <header className="sticky top-0 z-50">
      <div
        className="border-b"
        style={{
          background:
            "linear-gradient(180deg, rgba(246,251,246,0.88), rgba(246,251,246,0.55))",
          backdropFilter: "blur(10px)",
        }}
      >
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-2">
            <div
              className="h-9 w-9 rounded-xl border"
              style={{ background: "linear-gradient(135deg, var(--primary), var(--accent))" }}
            />
            <div className="leading-tight">
              <div className="font-semibold text-[color:var(--primary-dark)]">AgroBee</div>
              <div className="text-xs text-black/55 -mt-0.5">Marketplace & Rural Growth</div>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            {navItems.map((i) => (
              <Link
                key={i.href}
                href={i.href}
                className={`transition ${
                  isActive(pathname, i.href) ? "text-black" : "text-black/70 hover:text-black"
                }`}
              >
                {i.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {isAuthenticated ? (
              <>
                <Link
                  href="/dashboard"
                  className="rounded-xl border bg-white/60 px-4 py-2 text-sm font-semibold hover:bg-white transition"
                >
                  Dashboard
                </Link>
                <Link
                  href="/profile"
                  className="hidden sm:inline rounded-xl border bg-white/60 px-4 py-2 text-sm font-semibold hover:bg-white transition"
                >
                  {user?.role ?? "user"}
                </Link>
                <button
                  onClick={() => void signOutDemo()}
                  className="rounded-xl px-4 py-2 text-sm font-semibold text-white shadow-sm"
                  style={{ background: "linear-gradient(90deg, var(--primary), var(--accent))" }}
                >
                  Dil
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="rounded-xl border bg-white/60 px-4 py-2 text-sm font-semibold hover:bg-white transition"
                >
                  Hyr
                </Link>
                <Link
                  href="/register"
                  className="rounded-xl px-4 py-2 text-sm font-semibold text-white shadow-sm"
                  style={{ background: "linear-gradient(90deg, var(--primary), var(--accent))" }}
                >
                  Regjistrohu
                </Link>
              </>
            )}
          </div>
        </div>

        {/* Mobile quick nav */}
        <div className="md:hidden px-4 pb-3">
          <div className="glass rounded-2xl px-3 py-2 flex items-center justify-between text-sm">
            {navItems.map((i) => (
              <Link
                key={i.href}
                href={i.href}
                className={`${isActive(pathname, i.href) ? "text-black" : "text-black/70"}`}
              >
                {i.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
