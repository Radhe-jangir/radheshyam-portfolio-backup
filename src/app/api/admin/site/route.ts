import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { getSiteData, getStorageMode, saveSiteData } from "@/lib/store";
import type { SiteData } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const data = await getSiteData();
    return NextResponse.json({
      data,
      storageMode: getStorageMode(),
    });
  } catch (err) {
    console.error("GET /api/admin/site failed:", err);
    return NextResponse.json({ error: "Failed to read site data" }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await req.json()) as SiteData;
    if (!body || typeof body !== "object" || !body.profile) {
      return NextResponse.json({ error: "Invalid site payload" }, { status: 400 });
    }

    const saved = await saveSiteData(body);
    return NextResponse.json({ ok: true, data: saved, storageMode: getStorageMode() });
  } catch (err) {
    console.error("PUT /api/admin/site failed:", err);
    const msg = err instanceof Error ? err.message : "Failed to save site data";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
