import { NextResponse } from "next/server";
import { getPublicSiteData } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const data = await getPublicSiteData();
    return NextResponse.json(data, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (err) {
    console.error("GET /api/public/site failed:", err);
    return NextResponse.json({ error: "Failed to load site data" }, { status: 500 });
  }
}
