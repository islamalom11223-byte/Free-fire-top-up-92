"use client";

import { useState } from "react";
import { formatDate, formatTaka, statusMeta } from "@/lib/site";

type TrackedOrder = {
  orderCode: string;
  playerUid: string;
  diamonds: number;
  price: number;
  paymentMethod: string;
  trxId: string;
  phone: string;
  status: string;
  adminNote: string | null;
  createdAt: string;
  updatedAt: string;
};

type TrackedEvent = {
  status: string;
  note: string | null;
  createdAt: string;
};

export default function TrackOrder() {
  const [code, setCode] = useState("");
  const [phone, setPhone] = useState("");
  const [order, setOrder] = useState<TrackedOrder | null>(null);
  const [events, setEvents] = useState<TrackedEvent[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setOrder(null);
    setEvents([]);

    if (!code.trim() || !phone.trim()) {
      setError("অর্ডার আইডি ও মোবাইল নম্বর দুটিই দিন।");
      return;
    }

    setLoading(true);
    try {
      const params = new URLSearchParams({
        code: code.trim().toUpperCase(),
        phone: phone.replace(/[\s-]/g, ""),
      });
      const response = await fetch(`/api/orders/track?${params.toString()}`);
      const data = await response.json();
      if (!response.ok) {
        setError(data?.error ?? "অর্ডারটি খুঁজে পাওয়া যায়নি।");
        return;
      }
      setOrder(data.order);
      setEvents(data.events ?? []);
    } catch {
      setError("সার্ভারের সাথে সংযোগ করা যায়নি। আবার চেষ্টা করুন।");
    } finally {
      setLoading(false);
    }
  }

  const meta = order ? statusMeta[order.status] : null;

  return (
    <section id="track" className="scroll-mt-24">
      <div className="panel overflow-hidden rounded-3xl">
        <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-violet/40 bg-violet/10 px-3 py-1 text-xs font-semibold tracking-[0.18em] text-violet-2">
              🔎 ORDER TRACKING
            </span>
            <h2 className="mt-4 font-display text-2xl font-black text-gradient-gold sm:text-3xl">
              অর্ডার ট্র্যাক করুন
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/60">
              অর্ডার তৈরির সময় পাওয়া <strong className="text-white/80">Order ID</strong>{" "}
              এবং আপনার মোবাইল নম্বর দিয়ে অর্ডারের বর্তমান অবস্থা জানুন।
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              <div>
                <label
                  htmlFor="track-code"
                  className="mb-1.5 block text-sm font-semibold text-white/85"
                >
                  Order ID
                </label>
                <input
                  id="track-code"
                  value={code}
                  onChange={(event) => setCode(event.target.value.toUpperCase())}
                  placeholder="FFBD-XXXXXX"
                  className="w-full rounded-xl border border-violet/40 bg-void/70 px-4 py-3 uppercase tracking-wider text-white outline-none transition placeholder:text-white/25 focus:border-gold/70 focus:ring-2 focus:ring-gold/20"
                />
              </div>
              <div>
                <label
                  htmlFor="track-phone"
                  className="mb-1.5 block text-sm font-semibold text-white/85"
                >
                  মোবাইল নম্বর
                </label>
                <input
                  id="track-phone"
                  inputMode="tel"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  placeholder="01XXXXXXXXX"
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
                {loading ? "খোঁজা হচ্ছে..." : "TRACK ORDER"}
              </button>
            </form>
          </div>

          <div>
            {!order ? (
              <div className="grid h-full min-h-[240px] place-items-center rounded-2xl border border-dashed border-violet/30 bg-void/40 p-8 text-center">
                <div>
                  <div className="text-4xl">📦</div>
                  <p className="mt-3 text-sm text-white/50">
                    অর্ডারের তথ্য দেখতে বাম দিকের ফর্মে Order ID ও মোবাইল নম্বর দিন।
                  </p>
                </div>
              </div>
            ) : (
              <div className="rounded-2xl border border-violet/30 bg-void/50 p-5 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-display text-xl font-black tracking-wider text-gold">
                      {order.orderCode}
                    </p>
                    <p className="mt-1 text-xs text-white/45">
                      অর্ডার সময়: {formatDate(order.createdAt)}
                    </p>
                  </div>
                  {meta ? (
                    <span
                      className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-bold ${meta.badge}`}
                    >
                      <span className={`h-2 w-2 rounded-full ${meta.dot}`} />
                      {meta.label}
                    </span>
                  ) : null}
                </div>

                {meta ? (
                  <p className="mt-3 text-sm text-white/70">{meta.description}</p>
                ) : null}

                <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">
                  {[
                    ["প্যাকেজ", `${order.diamonds} ডায়মন্ড`],
                    ["প্রাইস", formatTaka(order.price)],
                    ["UID", order.playerUid],
                    ["পেমেন্ট", order.paymentMethod],
                    ["TrxID", order.trxId],
                    ["ফোন", order.phone],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="rounded-xl border border-white/8 bg-white/[0.03] px-3 py-2"
                    >
                      <dt className="text-[11px] uppercase tracking-wider text-white/40">
                        {label}
                      </dt>
                      <dd className="mt-0.5 truncate font-semibold text-white">{value}</dd>
                    </div>
                  ))}
                </dl>

                {order.adminNote ? (
                  <p className="mt-4 rounded-xl border border-sky-400/30 bg-sky-400/10 px-4 py-3 text-sm text-sky-200">
                    📌 {order.adminNote}
                  </p>
                ) : null}

                <div className="mt-5">
                  <p className="mb-3 text-xs uppercase tracking-[0.18em] text-white/40">
                    Status timeline
                  </p>
                  <ol className="space-y-3 border-l border-violet/30 pl-5">
                    {events.map((event, index) => {
                      const eventMeta = statusMeta[event.status];
                      return (
                        <li key={`${event.status}-${index}`} className="relative">
                          <span
                            className={`absolute -left-[26px] top-1.5 h-3 w-3 rounded-full ring-4 ring-void ${eventMeta?.dot ?? "bg-white/40"}`}
                          />
                          <p className="text-sm font-semibold text-white">
                            {eventMeta?.label ?? event.status}
                          </p>
                          <p className="text-xs text-white/50">
                            {event.note ?? "—"} · {formatDate(event.createdAt)}
                          </p>
                        </li>
                      );
                    })}
                  </ol>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
