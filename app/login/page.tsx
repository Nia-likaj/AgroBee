"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAuth } from "@/components/auth/AuthProvider";

export default function LoginPage() {
  const router = useRouter();
  const { signInDemo, isLoading } = useAuth();
  const [email, setEmail] = useState("");

  const onLogin = async () => {
    await signInDemo(email || "user@demo.com");
    router.push("/dashboard");
  };

  return (
    <main className="min-h-[70vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md glass rounded-3xl p-6">
        <h1 className="text-xl font-semibold text-[color:var(--primary-dark)]">Hyr në AgroBee</h1>
        <p className="mt-1 text-sm text-black/70">Shiko favorites dhe feed-in e blogut.</p>

        <div className="mt-6 space-y-3">
          <input
            className="w-full rounded-xl border bg-white/70 p-3 outline-none"
            placeholder="Email (p.sh. admin@demo.com për admin)"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button
            className="w-full rounded-xl p-3 text-sm font-semibold text-white disabled:opacity-60"
            style={{ background: "linear-gradient(90deg, var(--primary), var(--accent))" }}
            onClick={() => void onLogin()}
            disabled={isLoading}
            type="button"
          >
            Hyr (demo)
          </button>
        </div>

        <div className="mt-4 text-sm text-black/70">
          Nuk ke llogari? <Link className="underline" href="/register">Regjistrohu</Link>
        </div>

        <div className="mt-3 text-xs text-black/55">
          Tip: përdor <b>admin@demo.com</b> që të hysh në panelin Admin (demo).
        </div>
      </div>
    </main>
  );
}
