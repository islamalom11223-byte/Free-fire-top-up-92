import { NextResponse } from "next/server";
import { getOrderByCode, getOrderEvents } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = (url.searchParams.get("code") ?? "").trim().toUpperCase();
  const phone = (url.searchParams.get("phone") ?? "").replace(/[\s-]/g, "");

  if (!code || !/^\d{6,12}$/.test(phone)) {
    return NextResponse.json(
      { error: "অর্ডার আইডি এবং মোবাইল নম্বর দুটিই দিন।" },
      { status: 400 },
    );
  }

  const order = await getOrderByCode(code);
  if (!order || order.phone !== phone) {
    return NextResponse.json(
      { error: "এই তথ্য দিয়ে কোনো অর্ডার পাওয়া যায়নি।" },
      { status: 404 },
    );
  }

  const events = await getOrderEvents(order.id);

  return NextResponse.json({
    success: true,
    order: {
      id: order.id,
      orderCode: order.orderCode,
      playerUid: order.playerUid,
      diamonds: order.diamonds,
      price: order.price,
      paymentMethod: order.paymentMethod,
      trxId: order.trxId,
      phone: order.phone,
      status: order.status,
      adminNote: order.adminNote,
      createdAt: order.createdAt.toISOString(),
      updatedAt: order.updatedAt.toISOString(),
    },
    events: events.map((event) => ({
      status: event.status,
      note: event.note,
      createdAt: event.createdAt.toISOString(),
    })),
  });
}
