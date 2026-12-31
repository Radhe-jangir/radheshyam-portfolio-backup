import { NextResponse } from "next/server";
import { z } from "zod";
import {
  attachSessionCookie,
  clearSessionCookie,
  getAdminSession,
  getConfiguredAdminCredentials,
  signSessionToken,
  verifyAdminCredentials,
} from "@/lib/auth";
import { getStorageMode } from "@/lib/store";

export const dynamic = "force-dynamic";

const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export async function GET() {
  const session = await getAdminSession();
  const creds = getConfiguredAdminCredentials();
  if (!session) {
    return NextResponse.json({
      authenticated: false,
      storageMode: getStorageMode(),
      usingDefaultPassword: creds.usingDefault,
    });
  }

  return NextResponse.json({
    authenticated: true,
    email: session.email,
    storageMode: getStorageMode(),
    usingDefaultPassword: creds.usingDefault,
  });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = LoginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Enter a valid email and password." }, { status: 400 });
    }

    if (!verifyAdminCredentials(parsed.data.email, parsed.data.password)) {
      return NextResponse.json({ error: "Invalid admin credentials." }, { status: 401 });
    }

    const token = signSessionToken(parsed.data.email.trim().toLowerCase());
    const res = NextResponse.json({
      ok: true,
      email: parsed.data.email.trim().toLowerCase(),
      storageMode: getStorageMode(),
    });
    attachSessionCookie(res, token);
    return res;
  } catch (err) {
    console.error("POST /api/admin/auth failed:", err);
    return NextResponse.json({ error: "Login failed" }, { status: 500 });
  }
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  clearSessionCookie(res);
  return res;
}
