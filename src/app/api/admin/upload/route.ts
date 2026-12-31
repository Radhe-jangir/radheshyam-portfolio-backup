import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import {
  getSupabaseServerClient,
  isSupabaseConfigured,
  SUPABASE_STORAGE_BUCKET,
} from "@/lib/supabase";

const ALLOWED_EXTENSIONS = new Set([
  ".png",
  ".jpg",
  ".jpeg",
  ".webp",
  ".gif",
  ".svg",
  ".pdf",
  ".ico",
]);

const MAX_BYTES = 8 * 1024 * 1024; // 8 MB

export async function POST(req: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await req.formData();
    const file = formData.get("file");
    const folder = String(formData.get("folder") || "general")
      .toLowerCase()
      .replace(/[^a-z0-9_-]/g, "");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    if (file.size > MAX_BYTES) {
      return NextResponse.json({ error: "File exceeds 8 MB limit" }, { status: 400 });
    }

    const ext = path.extname(file.name).toLowerCase();
    if (!ALLOWED_EXTENSIONS.has(ext)) {
      return NextResponse.json(
        { error: `Unsupported file type (${ext || "unknown"}). Allowed: images, SVG, PDF, ICO.` },
        { status: 400 },
      );
    }

    const safeBase = path
      .basename(file.name, ext)
      .toLowerCase()
      .replace(/[^a-z0-9-_]/g, "-")
      .slice(0, 40);
    const filename = `${safeBase || "asset"}-${crypto.randomBytes(4).toString("hex")}${ext}`;
    const bytes = Buffer.from(await file.arrayBuffer());

    if (isSupabaseConfigured()) {
      const supabase = getSupabaseServerClient();
      if (supabase) {
        const storagePath = `${folder || "general"}/${filename}`;
        const { error } = await supabase.storage
          .from(SUPABASE_STORAGE_BUCKET)
          .upload(storagePath, bytes, {
            contentType: file.type || "application/octet-stream",
            upsert: false,
          });
        if (error) {
          return NextResponse.json({ error: error.message }, { status: 500 });
        }
        const { data: urlData } = supabase.storage
          .from(SUPABASE_STORAGE_BUCKET)
          .getPublicUrl(storagePath);
        return NextResponse.json({
          ok: true,
          url: urlData.publicUrl,
          filename,
          storage: "supabase",
        });
      }
    }

    if (process.env.VERCEL && !isSupabaseConfigured()) {
      return NextResponse.json(
        {
          error:
            "File uploads on Vercel require Supabase Storage. Add your Supabase env vars in Vercel and run supabase/schema.sql.",
        },
        { status: 503 },
      );
    }

    const targetDir = path.join(process.cwd(), "public", "uploads", folder || "general");
    await fs.mkdir(targetDir, { recursive: true });
    await fs.writeFile(path.join(targetDir, filename), bytes);

    return NextResponse.json({
      ok: true,
      url: `/uploads/${folder || "general"}/${filename}`,
      filename,
      storage: "local",
    });
  } catch (err) {
    console.error("POST /api/admin/upload failed:", err);
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}
