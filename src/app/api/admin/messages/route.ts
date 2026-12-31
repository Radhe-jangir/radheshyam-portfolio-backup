import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { getSiteData, saveSiteData } from "@/lib/store";

export async function PATCH(req: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id, read } = (await req.json()) as { id?: string; read?: boolean };
  if (!id) return NextResponse.json({ error: "Missing message id" }, { status: 400 });

  const data = await getSiteData();
  data.messages = data.messages.map((m) => (m.id === id ? { ...m, read: Boolean(read) } : m));
  await saveSiteData(data);
  return NextResponse.json({ ok: true, messages: data.messages });
}

export async function DELETE(req: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing message id" }, { status: 400 });

  const data = await getSiteData();
  data.messages = data.messages.filter((m) => m.id !== id);
  await saveSiteData(data);
  return NextResponse.json({ ok: true, messages: data.messages });
}
