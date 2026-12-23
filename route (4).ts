import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { listOrders } from "@/lib/data";
import type { OrderStatus } from "@/db/schema";

export const dynamic = "force-dynamic";

const VALID_STATUS: OrderStatus[] = ["pending", "reviewing", "completed", "cancelled"];

export async function GET(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const url = new URL(request.url);
  const statusParam = (url.searchParams.get("status") ?? "all").toLowerCase();
  const query = (url.searchParams.get("q") ?? "").trim();

  const status =
    statusParam === "all" ? "all" : VALID_STATUS.includes(statusParam as OrderStatus)
      ? (statusParam as OrderStatus)
      : "all";

  const rows = await listOrders({ status, query });

  return NextResponse.json({
    success: true,
    orders: rows.map((row) => ({
      id: row.id,
      orderCode: row.orderCode,
      playerUid: row.playerUid,
      diamonds: row.diamonds,
      price: row.price,
      paymentMethod: row.paymentMethod,
      trxId: row.trxId,
      phone: row.phone,
      status: row.status,
      adminNote: row.adminNote,
      createdAt: row.createdAt.toISOString(),
      updatedAt: row.updatedAt.toISOString(),
    })),
  });
}
