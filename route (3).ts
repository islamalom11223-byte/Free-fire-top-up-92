import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE,
  createSessionToken,
  passwordMatches,
} from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let password = "";
  try {
    const body = (await request.json()) as { password?: unknown };
    password = String(body.password ?? "");
  } catch {
    return NextResponse.json({ error: "অনুরোধের ডেটা পড়া যায়নি।" }, { status: 400 });
  }

  if (!password || !passwordMatches(password)) {
    return NextResponse.json({ error: "পাসওয়ার্ড সঠিক নয়।" }, { status: 401 });
  }

  const response = NextResponse.json({ success: true });
  response.cookies.set({
    name: ADMIN_COOKIE,
    value: createSessionToken(),
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 12,
  });
  return response;
}
