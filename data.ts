import { and, count, desc, eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { orderEvents, orders, packages, type OrderStatus } from "@/db/schema";

export type PackageItem = {
  id: number;
  diamonds: number;
  title: string;
  price: number;
  tag: string | null;
  sortOrder: number;
  active: boolean;
};

const seedPackages: Array<Omit<PackageItem, "id">> = [
  { diamonds: 25, title: "25 Diamonds", price: 25, tag: "Starter", sortOrder: 1, active: true },
  { diamonds: 50, title: "50 Diamonds", price: 45, tag: null, sortOrder: 2, active: true },
  { diamonds: 100, title: "100 Diamonds", price: 85, tag: "Most Popular", sortOrder: 3, active: true },
  { diamonds: 310, title: "310 Diamonds", price: 240, tag: null, sortOrder: 4, active: true },
  { diamonds: 520, title: "520 Diamonds", price: 380, tag: null, sortOrder: 5, active: true },
  { diamonds: 1060, title: "1060 Diamonds", price: 780, tag: "Best Value", sortOrder: 6, active: true },
];

export async function ensurePackagesSeeded(): Promise<void> {
  const existing = await db.select({ id: packages.id }).from(packages).limit(1);
  if (existing.length > 0) return;

  await db
    .insert(packages)
    .values(seedPackages)
    .onConflictDoNothing({ target: packages.diamonds });
}

export async function getActivePackages(): Promise<PackageItem[]> {
  await ensurePackagesSeeded();
  return db
    .select()
    .from(packages)
    .where(eq(packages.active, true))
    .orderBy(packages.sortOrder);
}

export async function findPackageByDiamonds(diamonds: number): Promise<PackageItem | undefined> {
  await ensurePackagesSeeded();
  const rows = await db
    .select()
    .from(packages)
    .where(and(eq(packages.diamonds, diamonds), eq(packages.active, true)))
    .limit(1);
  return rows[0];
}

export type ShopStats = {
  totalOrders: number;
  completedOrders: number;
  diamondsDelivered: number;
  rating: number;
};

export async function getShopStats(): Promise<ShopStats> {
  const [totals] = await db
    .select({
      totalOrders: count(),
      diamonds: sql<number>`coalesce(sum(case when ${orders.status} = 'completed' then ${orders.diamonds} else 0 end), 0)`,
    })
    .from(orders);

  const [completed] = await db
    .select({ value: count() })
    .from(orders)
    .where(eq(orders.status, "completed"));

  const total = totals?.totalOrders ?? 0;
  const done = completed?.value ?? 0;

  return {
    totalOrders: total,
    completedOrders: done,
    diamondsDelivered: Number(totals?.diamonds ?? 0),
    rating: total > 0 ? Math.min(5, 4.3 + Math.min(0.7, done / Math.max(total, 1))) : 4.9,
  };
}

export function generateOrderCode(): string {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let suffix = "";
  for (let i = 0; i < 6; i += 1) {
    suffix += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return `FFBD-${suffix}`;
}

export async function isTrxIdUsed(trxId: string): Promise<boolean> {
  const rows = await db
    .select({ id: orders.id })
    .from(orders)
    .where(eq(orders.trxId, trxId))
    .limit(1);
  return rows.length > 0;
}

export async function createOrder(input: {
  playerUid: string;
  packageItem: PackageItem;
  paymentMethod: string;
  trxId: string;
  phone: string;
}): Promise<{ id: number; orderCode: string }> {
  for (let attempt = 0; attempt < 5; attempt += 1) {
    const orderCode = generateOrderCode();
    try {
      const inserted = await db
        .insert(orders)
        .values({
          orderCode,
          playerUid: input.playerUid,
          packageId: input.packageItem.id,
          diamonds: input.packageItem.diamonds,
          price: input.packageItem.price,
          paymentMethod: input.paymentMethod,
          trxId: input.trxId,
          phone: input.phone,
          status: "pending",
        })
        .returning({ id: orders.id, orderCode: orders.orderCode });

      const row = inserted[0];
      await db.insert(orderEvents).values({
        orderId: row.id,
        status: "pending",
        note: "Order received — waiting for payment verification",
      });
      return row;
    } catch (error) {
      const isUniqueViolation =
        typeof error === "object" &&
        error !== null &&
        "code" in error &&
        (error as { code?: string }).code === "23505";
      if (!isUniqueViolation) throw error;
    }
  }
  throw new Error("Could not allocate a unique order code");
}

export async function getOrderByCode(code: string) {
  const rows = await db
    .select()
    .from(orders)
    .where(eq(orders.orderCode, code.toUpperCase()))
    .limit(1);
  return rows[0];
}

export async function getOrderEvents(orderId: number) {
  return db
    .select()
    .from(orderEvents)
    .where(eq(orderEvents.orderId, orderId))
    .orderBy(desc(orderEvents.createdAt));
}

export type AdminOrder = Awaited<ReturnType<typeof listOrders>>[number];

export async function listOrders(filter?: {
  status?: OrderStatus | "all";
  query?: string;
}) {
  const conditions = [];
  if (filter?.status && filter.status !== "all") {
    conditions.push(eq(orders.status, filter.status));
  }
  if (filter?.query) {
    const q = `%${filter.query.toUpperCase()}%`;
    conditions.push(
      sql`(${orders.orderCode} ILIKE ${q} OR ${orders.trxId} ILIKE ${q} OR ${orders.phone} ILIKE ${q} OR ${orders.playerUid} ILIKE ${q})`,
    );
  }

  const where = conditions.length ? and(...conditions) : undefined;

  return db
    .select()
    .from(orders)
    .where(where)
    .orderBy(desc(orders.createdAt))
    .limit(200);
}

export async function updateOrderStatus(
  orderId: number,
  status: OrderStatus,
  note?: string | null,
) {
  const [updated] = await db
    .update(orders)
    .set({ status, adminNote: note ?? null, updatedAt: new Date() })
    .where(eq(orders.id, orderId))
    .returning();

  if (updated) {
    await db.insert(orderEvents).values({
      orderId: updated.id,
      status,
      note: note ?? `Status changed to ${status}`,
    });
  }
  return updated;
}
