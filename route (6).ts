import { NextResponse } from "next/server";
import {
  createOrder,
  findPackageByDiamonds,
  isTrxIdUsed,
} from "@/lib/data";

export const dynamic = "force-dynamic";

type OrderPayload = {
  playerUid?: unknown;
  diamonds?: unknown;
  paymentMethod?: unknown;
  trxId?: unknown;
  phone?: unknown;
};

const PHONE_REGEX = /^01[3-9]\d{8}$/;

export async function POST(request: Request) {
  let body: OrderPayload;
  try {
    body = (await request.json()) as OrderPayload;
  } catch {
    return NextResponse.json({ error: "অনুরোধের ডেটা পড়া যায়নি।" }, { status: 400 });
  }

  const playerUid = String(body.playerUid ?? "").trim();
  const diamonds = Number(body.diamonds);
  const paymentMethod = String(body.paymentMethod ?? "").trim();
  const trxId = String(body.trxId ?? "").trim().toUpperCase();
  const phone = String(body.phone ?? "").replace(/[\s-]/g, "");

  if (!/^\d{6,12}$/.test(playerUid)) {
    return NextResponse.json(
      { error: "সঠিক Player UID দিন (৬-১২ ডিজিটের সংখ্যা)।" },
      { status: 400 },
    );
  }
  if (!Number.isFinite(diamonds)) {
    return NextResponse.json({ error: "একটি প্যাকেজ নির্বাচন করুন।" }, { status: 400 });
  }
  if (!["bKash", "Nagad", "Rocket"].includes(paymentMethod)) {
    return NextResponse.json({ error: "সঠিক পেমেন্ট মেথড নির্বাচন করুন।" }, { status: 400 });
  }
  if (!/^[A-Z0-9]{6,24}$/.test(trxId)) {
    return NextResponse.json(
      { error: "সঠিক Transaction ID (TrxID) দিন।" },
      { status: 400 },
    );
  }
  if (!PHONE_REGEX.test(phone)) {
    return NextResponse.json(
      { error: "সঠিক মোবাইল নম্বর দিন (যেমন 01851885592)।" },
      { status: 400 },
    );
  }

  const packageItem = await findPackageByDiamonds(diamonds);
  if (!packageItem) {
    return NextResponse.json({ error: "প্যাকেজটি এখন পাওয়া যাচ্ছে না।" }, { status: 400 });
  }

  if (await isTrxIdUsed(trxId)) {
    return NextResponse.json(
      { error: "এই Transaction ID আগেই ব্যবহৃত হয়েছে।" },
      { status: 409 },
    );
  }

  try {
    const order = await createOrder({
      playerUid,
      packageItem,
      paymentMethod,
      trxId,
      phone,
    });

    return NextResponse.json(
      {
        success: true,
        order: {
          id: order.id,
          orderCode: order.orderCode,
          playerUid,
          diamonds: packageItem.diamonds,
          price: packageItem.price,
          paymentMethod,
          trxId,
          phone,
          status: "pending",
          createdAt: new Date().toISOString(),
        },
      },
      { status: 201 },
    );
  } catch {
    return NextResponse.json(
      { error: "অর্ডারটি সংরক্ষণ করা যায়নি। আবার চেষ্টা করুন।" },
      { status: 500 },
    );
  }
}
