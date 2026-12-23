import Link from "next/link";

export default function NotFound() {
  return (
    <main className="relative grid min-h-screen place-items-center px-4 py-16">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute left-1/3 top-1/4 h-80 w-80 rounded-full bg-violet/20 blur-[120px] animate-pulse-glow" />
      </div>

      <div className="text-center">
        <div className="animate-floaty text-6xl">💎</div>
        <p className="mt-6 font-display text-6xl font-black text-gradient-gold sm:text-8xl">
          404
        </p>
        <h1 className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl">
          পেজটি খুঁজে পাওয়া যায়নি
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm text-white/55">
          আপনি যে পেজটি খুঁজছেন সেটি সরানো হয়েছে বা ভুল ঠিকানা দিয়েছেন।
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="gold-btn sheen relative overflow-hidden rounded-xl px-7 py-3.5 font-display text-sm font-black"
          >
            🏠 হোমপেজে ফিরে যান
          </Link>
          <Link
            href="/#packages"
            className="rounded-xl border border-violet/50 bg-violet/10 px-7 py-3.5 font-display text-sm font-black text-white transition hover:bg-violet/20"
          >
            💎 প্যাকেজ দেখুন
          </Link>
        </div>
      </div>
    </main>
  );
}
