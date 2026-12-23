"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import CopyButton from "@/components/copy-button";
import { formatDate, formatTaka, siteConfig, statusMeta } from "@/lib/site";

export type AdminOrderRow = {
  id: number;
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

const filters = [
  { id: "all", label: "সব" },
  { id: "pending", label: "Pending" },
  { id: "reviewing", label: "Reviewing" },
  { id: "completed", label: "Completed" },
  { id: "cancelled", label: "Cancelled" },
] as const;

export default function AdminDashboard({
  initialOrders,
}: {
  initialOrders: AdminOrderRow[];
}) {
  const router = useRouter();
  const [orders, setOrders] = useState<AdminOrderRow[]>(initialOrders);
  const [filter, setFilter] = useState<string>("all");
  const [query, setQuery] = useState("");
  const [busyId, setBusyId] = useState<number | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const stats = useMemo(() => {
    const total = orders.length;
    const pending = orders.filter((order) => order.status === "pending").length;
    const completed = orders.filter((order) => order.status === "completed").length;
    const revenue = orders
      .filter((order) => order.status === "completed")
      .reduce((sum, order) => sum + order.price, 0);
    return { total, pending, completed, revenue };
  }, [orders]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return orders.filter((order) => {
      const matchesFilter = filter === "all" || order.status === filter;
      if (!matchesFilter) return false;
      if (!q) return true;
      return (
        order.orderCode.toLowerCase().includes(q) ||
        order.trxId.toLowerCase().includes(q) ||
        order.phone.includes(q) ||
        order.playerUid.includes(q)
      );
    });
  }, [orders, filter, query]);

  async function changeStatus(orderId: number, status: string, note?: string) {
    setBusyId(orderId);
    setMessage(null);
    try {
      const response = await fetch(`/api/admin/orders/${orderId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status, note }),
      });
      const data = await response.json();
      if (!response.ok) {
        setMessage(data?.error ?? "স্ট্যাটাস আপডেট হয়নি।");
        return;
      }
      setOrders((current) =>
        current.map((order) =>
          order.id === orderId
            ? {
                ...order,
                status: data.order.status,
                adminNote: data.order.adminNote,
                updatedAt: data.order.updatedAt,
              }
            : order,
        ),
      );
      setMessage("✅ স্ট্যাটাস আপডেট হয়েছে");
    } catch {
      setMessage("⚠️ সার্ভারের সাথে সংযোগ করা যায়নি।");
    } finally {
      setBusyId(null);
    }
  }

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.refresh();
  }

  return (
    <div className="min-h-screen bg-void">
      <header className="sticky top-0 z-40 border-b border-violet/25 bg-void/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-gold to-gold-2 text-xl">
              💎
            </span>
            <div className="leading-tight">
              <p className="font-display text-sm font-black tracking-wide text-gradient-gold">
                ADMIN DASHBOARD
              </p>
              <p className="text-[11px] text-white/45">Free Fire Top Up BD</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <a
              href="/"
              className="rounded-xl border border-white/15 px-4 py-2 text-sm font-semibold text-white/70 transition hover:border-violet/60 hover:text-white"
            >
              🏠 সাইট
            </a>
            <button
              type="button"
              onClick={logout}
              className="rounded-xl border border-rose-400/40 bg-rose-500/10 px-4 py-2 text-sm font-semibold text-rose-200 transition hover:bg-rose-500/20"
            >
              লগআউট
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "মোট অর্ডার", value: stats.total, tone: "text-white" },
            { label: "Pending", value: stats.pending, tone: "text-amber-300" },
            { label: "Completed", value: stats.completed, tone: "text-emerald-300" },
            { label: "আয় (সম্পন্ন)", value: formatTaka(stats.revenue), tone: "text-gold" },
          ].map((item) => (
            <div key={item.label} className="panel rounded-2xl px-5 py-4">
              <p className="text-xs uppercase tracking-[0.18em] text-white/45">
                {item.label}
              </p>
              <p className={`mt-1.5 font-display text-2xl font-black ${item.tone}`}>
                {item.value}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1">
            {filters.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id)}
                className={`shrink-0 rounded-xl border px-4 py-2 text-sm font-semibold transition ${
                  filter === item.id
                    ? "border-gold/60 bg-gold/15 text-gold"
                    : "border-violet/25 bg-panel/60 text-white/60 hover:border-violet/60 hover:text-white"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Order ID, TrxID, UID বা ফোন দিয়ে খুঁজুন..."
            className="w-full rounded-xl border border-violet/35 bg-panel/70 px-4 py-2.5 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-gold/60 focus:ring-2 focus:ring-gold/15 lg:w-96"
          />
        </div>

        {message ? (
          <p className="mt-4 rounded-xl border border-violet/40 bg-violet/10 px-4 py-2.5 text-sm text-white/80">
            {message}
          </p>
        ) : null}

        <div className="mt-5 space-y-3">
          {visible.length === 0 ? (
            <div className="panel grid place-items-center rounded-2xl px-6 py-16 text-center">
              <div className="text-4xl">🗂️</div>
              <p className="mt-3 text-sm text-white/50">
                এই ফিল্টারে কোনো অর্ডার পাওয়া যায়নি।
              </p>
            </div>
          ) : (
            visible.map((order) => {
              const meta = statusMeta[order.status];
              return (
                <article
                  key={order.id}
                  className="panel rounded-2xl p-5 transition hover:border-violet/60"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-display text-lg font-black tracking-wider text-gold">
                          {order.orderCode}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold ${meta?.badge ?? ""}`}
                        >
                          <span className={`h-1.5 w-1.5 rounded-full ${meta?.dot ?? ""}`} />
                          {meta?.label ?? order.status}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-white/40">
                        {formatDate(order.createdAt)} · আপডেট: {formatDate(order.updatedAt)}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <CopyButton value={order.orderCode} label="Copy ID" className="text-xs" />
                      <a
                        href={`https://wa.me/88${order.phone.slice(1)}`}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-xl border border-[#20c56a]/40 bg-[#20c56a]/10 px-3 py-1.5 text-xs font-semibold text-emerald-200 transition hover:bg-[#20c56a]/20"
                      >
                        💬 কাস্টমার
                      </a>
                    </div>
                  </div>

                  <dl className="mt-4 grid grid-cols-2 gap-3 text-sm sm:grid-cols-3 lg:grid-cols-6">
                    {[
                      ["প্যাকেজ", `${order.diamonds} 💎`],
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
                        <dt className="text-[10px] uppercase tracking-wider text-white/40">
                          {label}
                        </dt>
                        <dd className="mt-0.5 truncate font-semibold text-white">{value}</dd>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    {(["pending", "reviewing", "completed", "cancelled"] as const).map(
                      (status) => (
                        <button
                          key={status}
                          type="button"
                          disabled={busyId === order.id || order.status === status}
                          onClick={() => changeStatus(order.id, status)}
                          className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition disabled:cursor-not-allowed disabled:opacity-40 ${
                            order.status === status
                              ? "border-gold/60 bg-gold/15 text-gold"
                              : "border-violet/30 bg-panel text-white/60 hover:border-violet/70 hover:text-white"
                          }`}
                        >
                          {statusMeta[status].label}
                        </button>
                      ),
                    )}
                    <input
                      defaultValue={order.adminNote ?? ""}
                      placeholder="অ্যাডমিন নোট লিখুন..."
                      className="min-w-[200px] flex-1 rounded-lg border border-violet/25 bg-void/60 px-3 py-1.5 text-xs text-white outline-none transition placeholder:text-white/25 focus:border-gold/50"
                      onBlur={(event) => {
                        const note = event.target.value.trim();
                        if (note !== (order.adminNote ?? "")) {
                          changeStatus(order.id, order.status, note);
                        }
                      }}
                    />
                  </div>
                </article>
              );
            })
          )}
        </div>

        <p className="mt-8 text-center text-xs text-white/35">
          পেমেন্ট নম্বর: {siteConfig.paymentNumber} · WhatsApp: {siteConfig.whatsapp}
        </p>
      </main>
    </div>
  );
}
