"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { ArrowRight, Download, MapPin } from "lucide-react";
import { PageBanner } from "@/components/PageBanner";
import { useSite } from "@/components/SiteContext";
import { computeDynamicStats } from "@/lib/stats";

export default function AboutPage() {
  const { site } = useSite();
  const stats = useMemo(() => computeDynamicStats(site), [site]);

  return (
    <div style={{ background: "var(--bg)" }}>
      <PageBanner
        eyebrow="ABOUT ME"
        title={site.profile.fullName}
        subtitle={site.profile.role}
      >
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs text-white backdrop-blur-md">
            <MapPin className="h-3.5 w-3.5" /> {site.profile.location}
          </span>
          {site.profile.resumeUrl && (
            <a href={site.profile.resumeUrl} download className="btn-pill btn-light py-2.5">
              <Download className="h-4 w-4" /> Download Resume
            </a>
          )}
        </div>
      </PageBanner>

      <section className="site-container py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-[2rem] border shadow-xl" style={{ borderColor: "var(--border)" }}>
              {site.profile.portraitUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={site.profile.portraitUrl}
                  alt={site.profile.fullName}
                  className="aspect-[4/5] w-full object-cover"
                />
              ) : (
                <div
                  className="flex aspect-[4/5] flex-col items-center justify-center p-10 text-center text-white"
                  style={{
                    background: "linear-gradient(155deg, var(--hero-from) 0%, var(--hero-mid) 55%, var(--sky-900) 100%)",
                  }}
                >
                  <div className="flex h-28 w-28 items-center justify-center rounded-full border-2 border-white/40 bg-white/10">
                    <span className="font-display text-6xl font-extrabold">
                      {site.profile.fullName.charAt(0)}
                    </span>
                  </div>
                  <p className="font-display mt-5 text-2xl font-bold">{site.profile.brand}</p>
                  <p className="mt-1 font-mono-label text-[11px] uppercase tracking-widest text-white/75">
                    Replace portrait via /admin
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="space-y-6 lg:col-span-7">
            <span className="eyebrow" style={{ color: "var(--brand-strong)" }}>
              THE STORY
            </span>
            <h2 className="section-heading">
              {site.profile.aboutLeadStart}{" "}
              <span style={{ color: "var(--fg-muted)", fontWeight: 500 }}>
                {site.profile.aboutLeadAccent}
              </span>
            </h2>
            <div className="space-y-4 text-base leading-relaxed md:text-lg" style={{ color: "var(--fg-muted)" }}>
              {site.profile.bioParagraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-4 border-y py-6" style={{ borderColor: "var(--border-strong)" }}>
              <div>
                <p className="font-display text-4xl font-extrabold">{stats.publishedProjects}</p>
                <p className="eyebrow mt-1 opacity-65">Projects</p>
              </div>
              <div>
                <p className="font-display text-4xl font-extrabold">{stats.publishedSkills}</p>
                <p className="eyebrow mt-1 opacity-65">Skills</p>
              </div>
              <div>
                <p className="font-display text-4xl font-extrabold">{stats.publishedExperience}</p>
                <p className="eyebrow mt-1 opacity-65">Experience</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link href="/projects" className="btn-pill btn-brand">
                Browse projects <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/contact" className="btn-pill btn-outline">
                Get in touch
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
