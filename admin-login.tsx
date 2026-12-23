"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function AdminLogin() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data?.error ?? "লগইন করা যায়নি।");
        return;
      }
      router.refresh();
    } catch {
      setError("সার্ভারের সাথে সংযোগ করা যায়নি।");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="grid min-h-screen place-items-center px-4 py-12">
      <div className="relative w-full max-w-md">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 rounded-full bg-violet/25 blur-[110px]" />
        </div>

        <div className="panel rounded-3xl p-8">
          <div className="text-center">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-gold to-gold-2 text-2xl shadow-[0_14px_30px_-12px_rgba(255,180,0,0.9)]">
              💎
            </span>
            <h1 className="mt-5 font-display text-2xl font-black text-gradient-gold">
              Admin Dashboard
            </h1>
            <p className="mt-2 text-sm text-white/55">
              অর্ডার ম্যানেজ করতে পাসওয়ার্ড দিন
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-7 space-y-4">
            <div>
              <label
                htmlFor="admin-password"
                className="mb-1.5 block text-sm font-semibold text-white/85"
              >
                পাসওয়ার্ড
              </label>
              <input
                id="admin-password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-violet/40 bg-void/70 px-4 py-3 text-white outline-none transition placeholder:text-white/25 focus:border-gold/70 focus:ring-2 focus:ring-gold/20"
              />
            </div>

            {error ? (
              <p className="rounded-xl border border-rose-400/40 bg-rose-500/10 px-4 py-3 text-sm font-medium text-rose-300">
                ⚠️ {error}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={loading}
              className="gold-btn sheen relative w-full overflow-hidden rounded-xl py-3 font-display text-sm font-black tracking-wide disabled:opacity-60"
            >
              {loading ? "যাচাই হচ্ছে..." : "LOGIN"}
            </button>
          </form>

          <p className="mt-6 rounded-xl bg-void/60 px-4 py-3 text-center text-xs text-white/40">
            ডিফল্ট পাসওয়ার্ড: <code className="text-gold">admin123</code> — এনভায়রনমেন্ট
            ভ্যারিয়েবল দিয়ে বদলান।
          </p>
        </div>
      </div>
    </main>
  );
}
