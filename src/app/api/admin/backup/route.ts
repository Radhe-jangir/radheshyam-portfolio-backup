import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { getSiteData, saveSiteData } from "@/lib/store";
import type { SiteData } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function GET() {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const data = await getSiteData();
  return new NextResponse(JSON.stringify(data, null, 2), {
    headers: {
      "Content-Type": "application/json",
      "Content-Disposition": `attachment; filename="radhe-portfolio-backup-${new Date().toISOString().slice(0, 10)}.json"`,
    },
  });
}

export async function POST(req: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const incoming = (await req.json()) as Partial<SiteData>;
    if (!incoming || !incoming.profile || !Array.isArray(incoming.projects)) {
      return NextResponse.json({ error: "Invalid backup JSON format" }, { status: 400 });
    }
    const saved = await saveSiteData(incoming as SiteData);
    return NextResponse.json({ ok: true, data: saved });
  } catch (err) {
    console.error("Backup restore failed:", err);
    return NextResponse.json({ error: "Restore failed" }, { status: 500 });
  }
}
