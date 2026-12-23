import Link from "next/link";
import Faq from "@/components/faq";
import OrderSection from "@/components/order-section";
import SiteHeader from "@/components/site-header";
import TrackOrder from "@/components/track-order";
import { getActivePackages, getShopStats } from "@/lib/data";
import { paymentMethods, siteConfig } from "@/lib/site";

export const dynamic = "force-dynamic";

const steps = [
  {
    icon: "🛒",
    title: "প্যাকেজ ও অর্ডার করুন",
    text: "পছন্দের ডায়মন্ড প্যাকেজ বেছে নিয়ে UID ও মোবাইল নম্বর দিন।",
  },
  {
    icon: "💸",
    title: "Send Money করুন",
    text: "আমাদের পেমেন্ট নম্বরে প্যাকেজের সমান টাকা পাঠিয়ে TrxID সংরক্ষণ করুন।",
  },
  {
    icon: "⚡",
    title: "ডায়মন্ড পান",
    text: "অর্ডার যাচাই হওয়ার পর কয়েক মিনিটেই UID তে ডায়মন্ড পৌঁছে যায়।",
  },
];

export default async function HomePage() {
  const [packages, stats] = await Promise.all([getActivePackages(), getShopStats()]);

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <SiteHeader />

      {/* Ambient background */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -left-40 top-10 h-[420px] w-[420px] rounded-full bg-violet/20 blur-[120px] animate-pulse-glow" />
        <div className="absolute right-0 top-1/3 h-[380px] w-[380px] rounded-full bg-gold/10 blur-[130px] animate-pulse-glow" />
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(169,112,255,0.16) 1px, transparent 0)",
            backgroundSize: "34px 34px",
          }}
        />
      </div>

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-45"
            style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}
            aria-hidden
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-void/70 via-void/85 to-void"
            aria-hidden
          />

          <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-14 text-center sm:px-6 sm:pt-20">
            <span className="animate-rise inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5 text-xs font-bold tracking-[0.2em] text-gold">
              🔥 FAST SERVICE · BEST PRICE · 24/7 SUPPORT
            </span>

            <h1 className="animate-rise mt-6 font-display text-4xl font-black leading-[1.05] tracking-tight text-gradient-gold sm:text-6xl lg:text-7xl">
              FREE FIRE TOP UP BD
            </h1>

            <p className="animate-rise mx-auto mt-5 max-w-2xl text-base text-white/70 sm:text-lg">
              {siteConfig.tagline} — bKash, Nagad ও Rocket পেমেন্ট সাপোর্ট সহ দ্রুত ও
              নির্ভরযোগ্য ডায়মন্ড ডেলিভারি।
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#packages"
                className="gold-btn sheen relative overflow-hidden rounded-xl px-7 py-3.5 font-display text-sm font-black tracking-wide"
              >
                💎 এখনই ডায়মন্ড কিনুন
              </a>
              <a
                href="#track"
                className="rounded-xl border border-violet/50 bg-violet/10 px-7 py-3.5 font-display text-sm font-black tracking-wide text-white transition hover:bg-violet/20"
              >
                🔎 অর্ডার ট্র্যাক করুন
              </a>
            </div>

            <div className="mx-auto mt-12 grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { label: "মোট অর্ডার", value: stats.totalOrders.toLocaleString("en-US") },
                { label: "সম্পন্ন ডেলিভারি", value: stats.completedOrders.toLocaleString("en-US") },
                { label: "ডায়মন্ড পৌঁছেছে", value: stats.diamondsDelivered.toLocaleString("en-US") },
                { label: "রেটিং", value: `⭐ ${stats.rating.toFixed(1)}` },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="panel rounded-2xl px-3 py-4 text-center sm:py-5"
                >
                  <p className="font-display text-xl font-black text-gold sm:text-2xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-[11px] tracking-wide text-white/50 sm:text-xs">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Payment marquee */}
          <div className="relative border-y border-violet/20 bg-void-2/60 py-3">
            <div className="flex w-max animate-marquee gap-8 text-sm font-semibold text-white/45">
              {[...paymentMethods, ...paymentMethods, ...paymentMethods].map(
                (item, index) => (
                  <span key={`${item.id}-${index}`} className="flex items-center gap-2">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    {item.label} · {item.hint}
                  </span>
                ),
              )}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="mb-10 text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-violet/40 bg-violet/10 px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-violet-2">
              ⚡ HOW IT WORKS
            </span>
            <h2 className="mt-4 font-display text-3xl font-black tracking-tight text-gradient-gold sm:text-4xl">
              তিন ধাপে ডায়মন্ড
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {steps.map((step, index) => (
              <div
                key={step.title}
                className="panel group relative overflow-hidden rounded-2xl p-6 transition hover:-translate-y-1"
              >
                <span className="absolute right-4 top-3 font-display text-5xl font-black text-white/5">
                  0{index + 1}
                </span>
                <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-violet/40 to-violet/10 text-2xl">
                  {step.icon}
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{step.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Packages + order form */}
        <div className="mx-auto max-w-6xl space-y-16 px-4 pb-16 sm:px-6">
          <OrderSection packages={packages} />
          <TrackOrder />
          <Faq />
        </div>

        {/* CTA band */}
        <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
          <div className="relative overflow-hidden rounded-3xl border border-gold/30 bg-gradient-to-br from-violet/30 via-panel to-void p-8 text-center sm:p-12">
            <div className="animate-floaty absolute -left-6 -top-6 text-6xl opacity-20">
              💎
            </div>
            <div className="animate-floaty absolute -bottom-8 -right-4 text-7xl opacity-15 [animation-delay:1.5s]">
              💎
            </div>
            <h2 className="relative font-display text-2xl font-black text-gradient-gold sm:text-4xl">
              এখনই আপনার UID তে ডায়মন্ড নিন
            </h2>
            <p className="relative mx-auto mt-3 max-w-xl text-sm text-white/65 sm:text-base">
              ২৪/৭ অর্ডার নেওয়া হয় এবং প্রতিটি অর্ডার হাতে-কলমে যাচাই করা হয়। যেকোনো
              সময় WhatsApp করে সাপোর্ট নিতে পারেন।
            </p>
            <div className="relative mt-7 flex flex-wrap justify-center gap-3">
              <a
                href="#order"
                className="gold-btn sheen relative overflow-hidden rounded-xl px-7 py-3.5 font-display text-sm font-black"
              >
                🛒 অর্ডার করুন
              </a>
              <a
                href={`https://wa.me/${siteConfig.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl border border-[#20c56a]/50 bg-[#20c56a]/15 px-7 py-3.5 font-display text-sm font-black text-white transition hover:bg-[#20c56a]/25"
              >
                💬 WhatsApp Support
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-violet/20 bg-void-2/70">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-gold to-gold-2 text-xl">
                💎
              </span>
              <span className="font-display text-lg font-black text-gradient-gold">
                {siteConfig.shortName}
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-white/50">
              {siteConfig.tagline}. আমরা ২৪/৭ অর্ডার নিই এবং দ্রুততম সময়ে ডায়মন্ড
              ডেলিভারি করি।
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.2em] text-gold">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-white/60">
              <li>
                <a href="#packages" className="transition hover:text-gold">
                  ডায়মন্ড প্যাকেজ
                </a>
              </li>
              <li>
                <a href="#order" className="transition hover:text-gold">
                  অর্ডার করুন
                </a>
              </li>
              <li>
                <a href="#track" className="transition hover:text-gold">
                  অর্ডার ট্র্যাক
                </a>
              </li>
              <li>
                <Link href="/admin" className="transition hover:text-gold">
                  Admin Dashboard
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.2em] text-gold">
              Support
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-white/60">
              <li>
                📞{" "}
                <a href={`tel:${siteConfig.paymentNumber}`} className="transition hover:text-gold">
                  {siteConfig.paymentNumber}
                </a>
              </li>
              <li>
                💬{" "}
                <a
                  href={`https://wa.me/${siteConfig.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-gold"
                >
                  WhatsApp
                </a>
              </li>
              <li>
                ✈️{" "}
                <a
                  href={`https://t.me/${siteConfig.telegram}`}
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-gold"
                >
                  Telegram
                </a>
              </li>
              <li>🕒 {siteConfig.hours}</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-violet/15 px-4 py-5 text-center text-xs text-white/40 sm:px-6">
          © {new Date().getFullYear()} {siteConfig.name}. সর্বস্বত্ব সংরক্ষিত।
          <p className="mt-1.5">
            Free Fire Top Up BD একটি স্বাধীন শপ এবং Garena বা Free Fire এর সাথে
            কোনোভাবে যুক্ত নয়। সব ট্রেডমার্কের মালিকানা সংশ্লিষ্ট প্রতিষ্ঠানের।
          </p>
        </div>
      </footer>
    </div>
  );
}
