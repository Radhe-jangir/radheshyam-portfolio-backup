"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { PageBanner } from "@/components/PageBanner";
import { useSite } from "@/components/SiteContext";

export default function BlogPostPage() {
  const params = useParams<{ slug: string }>();
  const { site } = useSite();
  const post = site.blogPosts.find((b) => b.slug === params.slug && b.published);

  if (!post) {
    return (
      <div style={{ background: "var(--bg)" }}>
        <PageBanner eyebrow="ARTICLE NOT FOUND" title="Not published yet." />
        <div className="site-container py-20 text-center">
          <Link href="/blog" className="btn-pill btn-brand">
            <ArrowLeft className="h-4 w-4" /> Back to blog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div style={{ background: "var(--bg)" }}>
      <PageBanner
        eyebrow={`${post.date} · ${post.readTime}`}
        title={post.title}
        subtitle={post.excerpt}
      >
        <Link href="/blog" className="btn-pill btn-glass">
          <ArrowLeft className="h-4 w-4" /> Back to blog
        </Link>
      </PageBanner>

      <article className="site-container max-w-3xl py-16">
        <div className="space-y-5 text-base leading-relaxed whitespace-pre-wrap md:text-lg" style={{ color: "var(--fg)" }}>
          {post.content}
        </div>
      </article>
    </div>
  );
}
