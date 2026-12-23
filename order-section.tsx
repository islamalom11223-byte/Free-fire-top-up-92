"use client";

import { useMemo, useRef, useState } from "react";
import CopyButton from "@/components/copy-button";
import { paymentMethods, siteConfig } from "@/lib/site";

export type PackageCard = {
  id: number;
  diamonds: number;
  title: string;
  price: number;
  tag: string | null;
};

type CreatedOrder = {
  orderCode: string;
  playerUid: string;
  diamonds: number;
  price: number;
  paymentMethod: string;
  trxId: string;
  phone: string;
};

export default function OrderSection({
  packages,
}: {
  packages: PackageCard[];
}) {
  const [selected, setSelected] = useState<PackageCard>(
    packages.find((item) => item.diamonds === 100) ?? packages[0],
  );
  const [uid, setUid] = useState("");
  const [trxId, setTrxId] = useState("");
  const [phone, setPhone] = useState("");
  const [method, setMethod] = useState<string>(paymentMethods[0].id);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [order, setOrder] = useState<CreatedOrder | null>(null);
  const formRef = useRef<HTMLDivElement>(null);

  const whatsappUrl = useMemo(() => {
    if (!order) return "#";
    const message = [
      "New Free Fire Top Up Order",
      `Order ID: ${order.orderCode}`,
      `UID: ${order.playerUid}`,
      `Package: ${order.diamonds} Diamonds`,
      `Price: Tk ${order.price}`,
      `Payment: ${order.paymentMethod}`,
      `TrxID: ${order.trxId}`,
      `Customer Phone: ${order.phone}`,
    ].join("\n");
    return `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`;
  }, [order]);

  function choosePackage(pkg: PackageCard) {
    setSelected(pkg);
    setError(null);
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (!/^\d{6,12}$/.test(uid.trim())) {
      setError("সঠিক Player UID দিন (৬-১২ ডিজিটের সংখ্যা)।");
      return;
    }
    if (!/^[A-Za-z0-9]{6,24}$/.test(trxId.trim())) {
      setError("সঠিক Transaction ID (TrxID) দিন।");
      return;
    }
    if (!/^01[3-9]\d{8}$/.test(phone.replace(/[\s-]/g, ""))) {
      setError("সঠিক মোবাইল নম্বর দিন (যেমন 01851885592)।");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          playerUid: uid.trim(),
          diamonds: selected.diamonds,
          paymentMethod: method,
          trxId: trxId.trim(),
          phone: phone.replace(/[\s-]/g, ""),
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data?.error ?? "অর্ডারটি সংরক্ষণ করা যায়নি।");
        return;
      }
      setOrder(data.order);
      setUid("");
      setTrxId("");
      setPhone("");
    } catch {
      setError("সার্ভারের সাথে সংযোগ করা যায়নি। আবার চেষ্টা করুন।");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <section id="packages" className="scroll-mt-24">
        <div className="mb-8 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-violet/40 bg-violet/10 px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-violet-2">
            💎 DIAMOND PACKAGES
          </span>
          <h2 className="mt-4 font-display text-3xl font-black tracking-tight text-gradient-gold sm:text-4xl">
            সব প্যাকেজ ও দাম
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-white/60 sm:text-base">
            অফিশিয়াল রেটের চেয়ে অনেক কম দামে ডায়মন্ড — প্যাকেজে ক্লিক করে সরাসরি
            অর্ডার ফর্মে যান।
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3">
          {packages.map((pkg) => {
            const isActive = selected.id === pkg.id;
            return (
              <article
                key={pkg.id}
                className={`group relative overflow-hidden rounded-2xl border p-5 transition-all duration-300 ${
                  isActive
                    ? "border-gold/70 bg-gradient-to-b from-gold/12 to-violet/10 shadow-[0_18px_50px_-24px_rgba(255,180,0,0.8)]"
                    : "border-violet/35 bg-gradient-to-b from-panel-2/80 to-panel/70 hover:-translate-y-1 hover:border-violet/70"
                }`}
              >
                {pkg.tag ? (
                  <span className="absolute right-3 top-3 rounded-full bg-gradient-to-r from-gold to-gold-2 px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-[#1a0b2b]">
                    {pkg.tag}
                  </span>
                ) : null}

                <div className="text-4xl transition group-hover:scale-110">💎</div>
                <h3 className="mt-3 font-display text-lg font-bold text-white">
                  {pkg.title}
                </h3>
                <p className="mt-1 text-xs text-white/45">সরাসরি UID তে ডেলিভারি</p>
                <p className="mt-3 font-display text-3xl font-black text-gradient-gold">
                  ৳{pkg.price.toLocaleString("en-US")}
                </p>
                <button
                  type="button"
                  onClick={() => choosePackage(pkg)}
                  className="gold-btn sheen relative mt-4 w-full overflow-hidden rounded-xl py-2.5 text-sm font-bold"
                >
                  Buy Now
                </button>
              </article>
            );
          })}
        </div>
      </section>

      <section id="order" ref={formRef} className="scroll-mt-24">
        <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
          <div className="panel rounded-3xl p-6 sm:p-8">
            <h2 className="font-display text-2xl font-black text-gradient-gold sm:text-3xl">
              🛒 অর্ডার ফর্ম
            </h2>
            <p className="mt-2 text-sm text-white/55">
              নিচের ফর্মটি পূরণ করে অর্ডার সাবমিট করুন — আমরা দ্রুত যাচাই করে ডায়মন্ড
              পাঠাব।
            </p>

            {order ? (
              <div className="mt-6 rounded-2xl border border-emerald-400/40 bg-emerald-500/10 p-5 sm:p-6">
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-emerald-500/20 text-xl">
                    ✅
                  </span>
                  <div>
                    <p className="font-display text-lg font-bold text-emerald-300">
                      অর্ডার সফলভাবে তৈরি হয়েছে
                    </p>
                    <p className="text-xs text-white/60">
                      পেমেন্ট যাচাইয়ের পর ডায়মন্ড পাঠানো হবে
                    </p>
                  </div>
                </div>

                <div className="mt-5 rounded-xl border border-white/10 bg-void/60 p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-white/45">
                    Your Order ID
                  </p>
                  <p className="mt-1 font-display text-2xl font-black tracking-wider text-gold">
                    {order.orderCode}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <CopyButton value={order.orderCode} label="Copy Order ID" />
                    <a
                      href={`#track`}
                      className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-4 py-2 text-sm font-semibold text-white/80 transition hover:border-violet/60 hover:text-white"
                    >
                      🔎 ট্র্যাক করুন
                    </a>
                  </div>
                </div>

                <ul className="mt-4 space-y-1.5 text-sm text-white/70">
                  <li>
                    UID: <span className="font-semibold text-white">{order.playerUid}</span>
                  </li>
                  <li>
                    প্যাকেজ:{" "}
                    <span className="font-semibold text-white">
                      {order.diamonds} ডায়মন্ড
                    </span>{" "}
                    · ৳{order.price}
                  </li>
                  <li>
                    পেমেন্ট:{" "}
                    <span className="font-semibold text-white">{order.paymentMethod}</span>{" "}
                    · TrxID {order.trxId}
                  </li>
                </ul>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-[#20c56a] py-3.5 font-bold text-white shadow-[0_14px_34px_-16px_rgba(32,197,106,0.9)] transition hover:bg-[#25d478]"
                >
                  📲 SEND ORDER TO ADMIN
                </a>

                <button
                  type="button"
                  onClick={() => setOrder(null)}
                  className="mt-3 w-full rounded-xl border border-white/15 py-2.5 text-sm font-semibold text-white/70 transition hover:border-white/30 hover:text-white"
                >
                  আরেকটি অর্ডার করুন
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                <div>
                  <label
                    htmlFor="uid"
                    className="mb-1.5 block text-sm font-semibold text-white/85"
                  >
                    Free Fire Player UID
                  </label>
                  <input
                    id="uid"
                    inputMode="numeric"
                    value={uid}
                    onChange={(event) => setUid(event.target.value)}
                    placeholder="যেমন: 123456789"
                    className="w-full rounded-xl border border-violet/40 bg-void/70 px-4 py-3 text-white outline-none transition placeholder:text-white/25 focus:border-gold/70 focus:ring-2 focus:ring-gold/20"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="package"
                      className="mb-1.5 block text-sm font-semibold text-white/85"
                    >
                      ডায়মন্ড প্যাকেজ
                    </label>
                    <select
                      id="package"
                      value={selected.diamonds}
                      onChange={(event) => {
                        const found = packages.find(
                          (item) => item.diamonds === Number(event.target.value),
                        );
                        if (found) setSelected(found);
                      }}
                      className="w-full appearance-none select-chevron rounded-xl border border-violet/40 bg-void/70 px-4 py-3 text-white outline-none transition focus:border-gold/70 focus:ring-2 focus:ring-gold/20"
                    >
                      {packages.map((pkg) => (
                        <option key={pkg.id} value={pkg.diamonds}>
                          {pkg.title} — ৳{pkg.price}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="payment"
                      className="mb-1.5 block text-sm font-semibold text-white/85"
                    >
                      পেমেন্ট মেথড
                    </label>
                    <select
                      id="payment"
                      value={method}
                      onChange={(event) => setMethod(event.target.value)}
                      className="w-full appearance-none select-chevron rounded-xl border border-violet/40 bg-void/70 px-4 py-3 text-white outline-none transition focus:border-gold/70 focus:ring-2 focus:ring-gold/20"
                    >
                      {paymentMethods.map((item) => (
                        <option key={item.id} value={item.id}>
                          {item.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="rounded-2xl border border-gold/30 bg-gold/[0.07] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-xs uppercase tracking-[0.18em] text-gold/80">
                        💰 পেমেন্ট নম্বর
                      </p>
                      <p className="mt-1 font-display text-2xl font-black tracking-wider text-gold">
                        {siteConfig.paymentNumber}
                      </p>
                    </div>
                    <CopyButton
                      value={siteConfig.paymentNumber}
                      label="Copy Number"
                      className="border-gold/40 bg-gold/10 text-gold hover:bg-gold/20"
                    />
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-white/60">
                    উপরের নম্বরে <strong>Send Money</strong> করে অর্ডার প্যাকেজের
                    সমান টাকা পাঠান, তারপর নিচে Transaction ID দিন।
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="trx"
                      className="mb-1.5 block text-sm font-semibold text-white/85"
                    >
                      Transaction ID (TrxID)
                    </label>
                    <input
                      id="trx"
                      value={trxId}
                      onChange={(event) => setTrxId(event.target.value.toUpperCase())}
                      placeholder="যেমন: 8N4K2LM9XZ"
                      className="w-full rounded-xl border border-violet/40 bg-void/70 px-4 py-3 text-white uppercase outline-none transition placeholder:text-white/25 focus:border-gold/70 focus:ring-2 focus:ring-gold/20"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="phone"
                      className="mb-1.5 block text-sm font-semibold text-white/85"
                    >
                      আপনার মোবাইল নম্বর
                    </label>
                    <input
                      id="phone"
                      inputMode="tel"
                      value={phone}
                      onChange={(event) => setPhone(event.target.value)}
                      placeholder="01XXXXXXXXX"
                      className="w-full rounded-xl border border-violet/40 bg-void/70 px-4 py-3 text-white outline-none transition placeholder:text-white/25 focus:border-gold/70 focus:ring-2 focus:ring-gold/20"
                    />
                  </div>
                </div>

                {error ? (
                  <p className="rounded-xl border border-rose-400/40 bg-rose-500/10 px-4 py-3 text-sm font-medium text-rose-300">
                    ⚠️ {error}
                  </p>
                ) : null}

                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-void/50 px-4 py-3">
                  <span className="text-sm text-white/60">সর্বমোট</span>
                  <span className="font-display text-xl font-black text-gradient-gold">
                    ৳{selected.price.toLocaleString("en-US")}
                  </span>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="gold-btn sheen relative w-full overflow-hidden rounded-xl py-3.5 font-display text-base font-black tracking-wide disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? "অর্ডার তৈরি হচ্ছে..." : "SUBMIT ORDER"}
                </button>

                <p className="text-center text-xs text-white/40">
                  অর্ডার নিশ্চিত করতে WhatsApp / Telegram এ অর্ডার আইডি পাঠান।
                </p>
              </form>
            )}
          </div>

          <aside className="space-y-5">
            <div className="panel rounded-3xl p-6">
              <h3 className="font-display text-lg font-bold text-white">
                ⚡ দ্রুত ডেলিভারি
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-white/70">
                {[
                  ["✅", "পেমেন্ট যাচাইয়ের পর ৫–৩০ মিনিটে ডায়মন্ড"],
                  ["✅", "সরাসরি আপনার Player UID তে ডেলিভারি"],
                  ["✅", "bKash, Nagad ও Rocket সাপোর্ট"],
                  ["✅", "সমস্যা হলে সম্পূর্ণ রিফান্ড"],
                ].map(([icon, text]) => (
                  <li key={text} className="flex items-start gap-2.5">
                    <span>{icon}</span>
                    <span>{text}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="panel rounded-3xl p-6">
              <h3 className="font-display text-lg font-bold text-white">
                🎧 কাস্টমার কেয়ার
              </h3>
              <p className="mt-2 text-sm text-white/60">
                অর্ডার বা ডায়মন্ড সম্পর্কিত যেকোনো প্রশ্নে যোগাযোগ করুন।
              </p>
              <div className="mt-4 grid gap-2.5">
                <a
                  href={`tel:${siteConfig.paymentNumber}`}
                  className="flex items-center gap-3 rounded-xl border border-violet/40 bg-violet/10 px-4 py-3 font-semibold text-white transition hover:bg-violet/20"
                >
                  📞 <span className="text-sm">কল করুন</span>
                  <span className="ml-auto text-sm text-violet-2">
                    {siteConfig.paymentNumber}
                  </span>
                </a>
                <a
                  href={`https://wa.me/${siteConfig.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-[#20c56a]/40 bg-[#20c56a]/10 px-4 py-3 font-semibold text-white transition hover:bg-[#20c56a]/20"
                >
                  💬 <span className="text-sm">WhatsApp সাপোর্ট</span>
                </a>
                <a
                  href={`https://t.me/${siteConfig.telegram}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-sky-400/40 bg-sky-400/10 px-4 py-3 font-semibold text-white transition hover:bg-sky-400/20"
                >
                  ✈️ <span className="text-sm">Telegram সাপোর্ট</span>
                </a>
              </div>
              <p className="mt-4 rounded-xl bg-void/60 px-4 py-2.5 text-xs text-white/50">
                সাপোর্ট সময়: {siteConfig.hours}
              </p>
            </div>

            <div className="rounded-3xl border border-amber-400/25 bg-amber-400/[0.07] p-5 text-xs leading-relaxed text-white/60">
              <p className="mb-1 font-semibold text-amber-300">⚠️ নিরাপত্তা টিপস</p>
              কখনোই কারো অ্যাকাউন্টের পাসওয়ার্ড বা OTP শেয়ার করবেন না। আমাদের প্রতিনিধি
              শুধুমাত্র আপনার UID ও TrxID চাইবে — পাসওয়ার্ড চাইলে সাথে সাথে ফোন করে নিশ্চিত করুন।
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
