"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, PenSquare } from "lucide-react";
import { PageBanner } from "@/components/PageBanner";
import { useSite } from "@/components/SiteContext";

export default function BlogPage() {
  const { site } = useSite();
  const posts = site.blogPosts.filter((p) => p.published);

  return (
    <div style={{ background: "var(--bg)" }}>
      <PageBanner
        eyebrow="NOTES & WRITING"
        title="Blog & Experiments."
        subtitle="CMS-powered notes on Data Analytics, AI projects, and lessons learned while building."
      />

      <section className="site-container py-16">
        {posts.length === 0 ? (
          <div
            className="rounded-3xl border p-12 text-center"
            style={{ background: "var(--bg-sunken)", borderColor: "var(--border)" }}
          >
            <PenSquare className="mx-auto h-10 w-10 text-[var(--brand)] opacity-75" />
            <h2 className="font-display mt-4 text-2xl font-extrabold">
              First articles coming soon
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm" style={{ color: "var(--fg-muted)" }}>
              Write, edit, and publish Markdown or plain-text blog posts directly from the /admin dashboard.
            </p>
            <Link href="/admin" className="btn-pill btn-brand mt-6">
              Open CMS in /admin
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <Link
                key={post.id}
                href={`/blog/${post.slug}`}
                className="flex flex-col justify-between rounded-3xl border p-6 transition hover:-translate-y-1 hover:shadow-lg"
                style={{ background: "var(--bg-raised)", borderColor: "var(--border)" }}
              >
                <div>
                  <p className="eyebrow opacity-60">
                    {post.date} · {post.readTime}
                  </p>
                  <h2 className="font-display mt-3 text-2xl font-extrabold">{post.title}</h2>
                  <p className="mt-2 text-sm" style={{ color: "var(--fg-muted)" }}>
                    {post.excerpt}
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1 font-mono-label text-[11px] uppercase tracking-wider text-[var(--brand-strong)]">
                  Read article <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
