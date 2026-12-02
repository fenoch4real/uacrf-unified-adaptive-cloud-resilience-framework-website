import { NextResponse } from "next/server";
import { createSignedSessionToken, SESSION_COOKIE_NAME, verifyPasscode } from "@/lib/auth";

export async function POST(req: Request) {
  const body = (await req.json()) as { passcode?: string; operatorName?: string };
  if (!body.passcode || !verifyPasscode(body.passcode)) {
    return NextResponse.json({ error: "Invalid operator passcode." }, { status: 401 });
  }
  const token = createSignedSessionToken(body.operatorName?.trim() || "UACRF Lead Architect");
  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 12 * 60 * 60,
  });
  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.delete(SESSION_COOKIE_NAME);
  return res;
}
