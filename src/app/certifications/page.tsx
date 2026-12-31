"use client";

import React from "react";
import Link from "next/link";
import { Award, Clock, ExternalLink, FileCheck2 } from "lucide-react";
import { PageBanner } from "@/components/PageBanner";
import { useSite } from "@/components/SiteContext";

export default function CertificationsPage() {
  const { site } = useSite();

  const sorted = [...site.certificates].sort((a, b) => a.order - b.order);
  // Strictly show verified certificate cards only when actually published AND file uploaded
  const verified = sorted.filter((c) => c.published && Boolean(c.fileUrl));
  const pendingOrLearning = sorted.filter((c) => !c.published || !c.fileUrl);

  return (
    <div style={{ background: "var(--bg)" }}>
      <PageBanner
        eyebrow="CERTIFICATIONS & LEARNING"
        title="Verified credentials only."
        subtitle="Certificate previews and downloads appear automatically once real PDFs or images are uploaded via /admin."
      />

      <section className="site-container py-16">
        <div className="flex items-center gap-3">
          <FileCheck2 className="h-5 w-5 text-[var(--brand)]" />
          <h2 className="section-heading">Uploaded & Verified ({verified.length})</h2>
        </div>

        {verified.length === 0 ? (
          <div
            className="mt-6 rounded-3xl border p-8 text-center"
            style={{ background: "var(--bg-sunken)", borderColor: "var(--border)" }}
          >
            <Award className="mx-auto h-10 w-10 text-[var(--brand)] opacity-70" />
            <p className="font-display mt-3 text-xl font-bold">
              No certificate files uploaded yet
            </p>
            <p className="mx-auto mt-2 max-w-md text-sm" style={{ color: "var(--fg-muted)" }}>
              Per portfolio policy, certificate cards are only displayed publicly once verified files (PDF/image) are uploaded through the admin dashboard.
            </p>
            <Link href="/admin" className="btn-pill btn-brand mt-5">
              Upload in /admin
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {verified.map((cert) => (
              <article
                key={cert.id}
                className="flex flex-col overflow-hidden rounded-3xl border"
                style={{ background: "var(--bg-raised)", borderColor: "var(--border)" }}
              >
                {cert.fileUrl.toLowerCase().endsWith(".pdf") ? (
                  <div className="flex h-44 items-center justify-center" style={{ background: "var(--bg-sunken)" }}>
                    <FileCheck2 className="h-12 w-12 text-[var(--brand)]" />
                  </div>
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={cert.fileUrl}
                    alt={cert.title}
                    className="h-44 w-full object-cover"
                  />
                )}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="eyebrow" style={{ color: "var(--brand-strong)" }}>
                      {cert.category}
                    </p>
                    <h3 className="font-display mt-2 text-xl font-bold">{cert.title}</h3>
                    <p className="mt-1 text-sm opacity-75">
                      {cert.issuer}
                      {cert.issueDate ? ` · ${cert.issueDate}` : ""}
                    </p>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <a
                      href={cert.fileUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-pill btn-brand py-2"
                    >
                      Open File <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                    {cert.credentialUrl && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-pill btn-outline py-2"
                      >
                        Verify ↗
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Honest Learning Track (no fake files) */}
        {pendingOrLearning.length > 0 && (
          <div className="mt-16">
            <div className="flex items-center gap-3">
              <Clock className="h-5 w-5 text-[var(--brand)]" />
              <h2 className="font-display text-2xl font-extrabold md:text-3xl">
                Additional Learning & Verification Queue
              </h2>
            </div>
            <p className="mt-2 text-sm" style={{ color: "var(--fg-muted)" }}>
              Tracked honestly — certificate files are not displayed until uploaded in /admin.
            </p>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {pendingOrLearning.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-4 rounded-2xl border p-5"
                  style={{ background: "var(--bg-raised)", borderColor: "var(--border)" }}
                >
                  <div>
                    <h3 className="font-display font-bold">{item.title}</h3>
                    <p className="text-xs opacity-65">
                      {item.issuer} · {item.category}
                    </p>
                  </div>
                  <span
                    className="shrink-0 rounded-full px-3 py-1 font-mono-label text-[10px] uppercase tracking-wider"
                    style={{ background: "var(--bg-sunken)" }}
                  >
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
