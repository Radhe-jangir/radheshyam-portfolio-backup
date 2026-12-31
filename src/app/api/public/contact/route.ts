import { NextResponse } from "next/server";
import { z } from "zod";
import { appendContactMessage } from "@/lib/store";

const ContactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(120),
  email: z.string().trim().email("Please enter a valid email address.").max(180),
  subject: z.string().trim().max(180).optional().default(""),
  message: z.string().trim().min(10, "Please share at least 10 characters.").max(4000),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = ContactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid submission" },
        { status: 400 },
      );
    }

    const saved = await appendContactMessage(parsed.data);
    return NextResponse.json({ ok: true, id: saved.id }, { status: 201 });
  } catch (err) {
    console.error("POST /api/public/contact failed:", err);
    const msg = err instanceof Error && msgNeedsConfig(err.message)
      ? err.message
      : "Unable to send message right now.";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}

function msgNeedsConfig(message: string): boolean {
  return message.includes("Persistent storage is not configured");
}
