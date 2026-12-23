import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getOrderEvents, updateOrderStatus } from "@/lib/data";
import type { OrderStatus } from "@/db/schema";

export const dynamic = "force-dynamic";

const VALID_STATUS: OrderStatus[] = ["pending", "reviewing", "completed", "cancelled"];

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const orderId = Number(id);
  if (!Number.isInteger(orderId)) {
    return NextResponse.json({ error: "Invalid order id" }, { status: 400 });
  }

  let body: { status?: unknown; note?: unknown };
  try {
    body = (await request.json()) as { status?: unknown; note?: unknown };
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const status = String(body.status ?? "") as OrderStatus;
  if (!VALID_STATUS.includes(status)) {
    return NextResponse.json({ error: "Invalid status" }, { status: 400 });
  }

  const note =
    body.note === undefined || body.note === null
      ? null
      : String(body.note).slice(0, 500);

  const updated = await updateOrderStatus(orderId, status, note);
  if (!updated) {
    return NextResponse.json({ error: "Order not found" }, { status: 404 });
  }

  const events = await getOrderEvents(orderId);

  return NextResponse.json({
    success: true,
    order: {
      id: updated.id,
      orderCode: updated.orderCode,
      status: updated.status,
      adminNote: updated.adminNote,
      updatedAt: updated.updatedAt.toISOString(),
    },
    events: events.map((event) => ({
      status: event.status,
      note: event.note,
      createdAt: event.createdAt.toISOString(),
    })),
  });
}
