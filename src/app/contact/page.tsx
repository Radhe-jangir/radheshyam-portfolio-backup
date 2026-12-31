"use client";

import React, { useEffect, useState } from "react";
import { ArrowUpRight, CheckCircle2, Clock, Mail, MapPin, Send } from "lucide-react";
import { PageBanner } from "@/components/PageBanner";
import { useSite } from "@/components/SiteContext";

export default function ContactPage() {
  const { site, triggerSfx } = useSite();
  const [localTime, setLocalTime] = useState("");
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<"idle" | "submitting" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const update = () => {
      try {
        setLocalTime(
          new Intl.DateTimeFormat("en-IN", {
            timeZone: site.profile.timezone || "Asia/Kolkata",
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
          }).format(new Date()),
        );
      } catch {
        setLocalTime(new Date().toLocaleTimeString());
      }
    };
    update();
    const id = setInterval(update, 30000);
    return () => clearInterval(id);
  }, [site.profile.timezone]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");
    try {
      const res = await fetch("/api/public/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const json = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok) {
        setStatus("error");
        setErrorMsg(json.error || "Could not submit message.");
        return;
      }
      triggerSfx("success");
      setStatus("sent");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Please try again.");
    }
  };

  return (
    <div style={{ background: "var(--bg)" }}>
      <PageBanner
        eyebrow="CONTACT"
        title="Let's talk."
        subtitle="Open to Data Analytics, AI/ML & Full-Stack internships, collaborations, and interesting project ideas."
      />

      <section className="site-container py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Contact Details & Live Time */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border p-7" style={{ background: "var(--bg-sunken)", borderColor: "var(--border)" }}>
              <div className="inline-flex items-center gap-2 rounded-full border px-3 py-1" style={{ borderColor: "var(--border)" }}>
                <Clock className="h-3.5 w-3.5 text-[var(--brand)]" />
                <span className="font-mono-label text-[10px] uppercase tracking-wider">
                  {localTime || "—"} · IST (UTC+5:30)
                </span>
              </div>
              <h2 className="font-display mt-4 text-2xl font-extrabold">
                {site.profile.availabilityText}
              </h2>
              <div className="mt-5 space-y-3 text-sm" style={{ color: "var(--fg-muted)" }}>
                <p className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-[var(--brand)]" /> {site.profile.location}
                </p>
                {site.profile.email && (
                  <p className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-[var(--brand)]" />
                    <a href={`mailto:${site.profile.email}`} className="underline">
                      {site.profile.email}
                    </a>
                  </p>
                )}
              </div>
            </div>

            <div className="rounded-3xl border p-7" style={{ background: "var(--bg-raised)", borderColor: "var(--border)" }}>
              <p className="eyebrow mb-4" style={{ color: "var(--brand-strong)" }}>
                Verified Links
              </p>
              <div className="space-y-2.5">
                {site.profile.github && (
                  <a
                    href={site.profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-2xl border px-4 py-3 text-sm font-medium transition hover:border-[var(--brand)]"
                    style={{ borderColor: "var(--border)" }}
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-4 w-4 opacity-60" />
                  </a>
                )}
                {site.profile.portfolioDomain && (
                  <a
                    href={site.profile.portfolioDomain}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-2xl border px-4 py-3 text-sm font-medium transition hover:border-[var(--brand)]"
                    style={{ borderColor: "var(--border)" }}
                  >
                    <span>Portfolio ({site.profile.portfolioDomain.replace(/^https?:\/\//, "")})</span>
                    <ArrowUpRight className="h-4 w-4 opacity-60" />
                  </a>
                )}
                {site.profile.linkedin && (
                  <a
                    href={site.profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-2xl border px-4 py-3 text-sm font-medium transition hover:border-[var(--brand)]"
                    style={{ borderColor: "var(--border)" }}
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-4 w-4 opacity-60" />
                  </a>
                )}
                {site.profile.instagram && (
                  <a
                    href={site.profile.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-2xl border px-4 py-3 text-sm font-medium transition hover:border-[var(--brand)]"
                    style={{ borderColor: "var(--border)" }}
                  >
                    <span>Instagram</span>
                    <ArrowUpRight className="h-4 w-4 opacity-60" />
                  </a>
                )}
                {!site.profile.linkedin && !site.profile.email && (
                  <p className="text-xs opacity-60">
                    Additional links (Email, LinkedIn, WhatsApp, Instagram) can be added anytime inside /admin.
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Working Contact Form saved to Admin Inbox */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="space-y-5 rounded-3xl border p-7 shadow-sm md:p-9"
              style={{ background: "var(--bg-raised)", borderColor: "var(--border)" }}
            >
              <div>
                <p className="eyebrow" style={{ color: "var(--brand-strong)" }}>
                  Send a Message
                </p>
                <h2 className="font-display mt-1 text-2xl font-extrabold">
                  Goes straight to the admin inbox
                </h2>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider opacity-70">
                    Name *
                  </label>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full rounded-2xl border bg-[var(--bg)] px-4 py-3 text-sm outline-none focus:border-[var(--brand)]"
                    style={{ borderColor: "var(--border)" }}
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider opacity-70">
                    Email *
                  </label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full rounded-2xl border bg-[var(--bg)] px-4 py-3 text-sm outline-none focus:border-[var(--brand)]"
                    style={{ borderColor: "var(--border)" }}
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider opacity-70">
                  Subject
                </label>
                <input
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className="w-full rounded-2xl border bg-[var(--bg)] px-4 py-3 text-sm outline-none focus:border-[var(--brand)]"
                  style={{ borderColor: "var(--border)" }}
                  placeholder="Internship / Collaboration / Feedback"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider opacity-70">
                  Message *
                </label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full rounded-2xl border bg-[var(--bg)] px-4 py-3 text-sm outline-none focus:border-[var(--brand)]"
                  style={{ borderColor: "var(--border)" }}
                  placeholder="Share what you're working on..."
                />
              </div>

              {status === "error" && (
                <p className="rounded-xl bg-red-500/10 px-4 py-2.5 text-sm text-red-500">
                  {errorMsg}
                </p>
              )}

              {status === "sent" && (
                <div className="flex items-center gap-2 rounded-xl bg-emerald-500/10 px-4 py-3 text-sm text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>Message received! Thanks for reaching out.</span>
                </div>
              )}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="btn-pill btn-brand w-full py-3.5 sm:w-auto"
              >
                <Send className="h-4 w-4" />
                {status === "submitting" ? "Sending..." : "Send message"}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
