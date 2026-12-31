"use client";

import React from "react";
import Link from "next/link";
import { Award, Briefcase, ExternalLink, GraduationCap } from "lucide-react";
import { PageBanner } from "@/components/PageBanner";
import { useSite } from "@/components/SiteContext";

export default function ExperiencePage() {
  const { site } = useSite();

  const experiences = [...site.experience]
    .filter((e) => e.published)
    .sort((a, b) => a.order - b.order);

  const education = [...site.education].sort((a, b) => a.order - b.order);

  return (
    <div style={{ background: "var(--bg)" }}>
      <PageBanner
        eyebrow="EXPERIENCE & EDUCATION"
        title="Learning by building."
        subtitle="Verified roles, campus leadership, internships, and academic journey — updated directly via /admin."
      />

      <section className="site-container py-16">
        <div className="flex items-center gap-3">
          <Briefcase className="h-5 w-5 text-[var(--brand)]" />
          <h2 className="section-heading">Experience & Leadership</h2>
        </div>

        <div className="relative mt-10 space-y-6 border-l-2 pl-6 md:pl-10" style={{ borderColor: "var(--border-strong)" }}>
          {experiences.map((exp) => (
            <article
              key={exp.id}
              className="relative rounded-3xl border p-6 md:p-8"
              style={{ background: "var(--bg-raised)", borderColor: "var(--border)" }}
            >
              <span
                className="absolute -left-[33px] top-8 h-4 w-4 rounded-full border-4 md:-left-[49px]"
                style={{
                  background: "var(--brand)",
                  borderColor: "var(--bg)",
                }}
              />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="eyebrow" style={{ color: "var(--brand-strong)" }}>
                  {exp.endDate ? `${exp.startDate} — ${exp.endDate}` : exp.startDate}
                </span>
                <span
                  className="rounded-full px-3 py-1 font-mono-label text-[10px] uppercase tracking-wider"
                  style={{ background: "var(--bg-sunken)" }}
                >
                  {exp.status}
                </span>
              </div>
              <h3 className="font-display mt-2 text-2xl font-extrabold md:text-3xl">
                {exp.role}
              </h3>
              <p className="text-base font-medium opacity-75">
                {exp.organization} · {exp.location}
              </p>
              <p className="mt-4 leading-relaxed" style={{ color: "var(--fg-muted)" }}>
                {exp.summary}
              </p>

              {exp.bullets.length > 0 && (
                <ul className="mt-5 space-y-2 text-sm">
                  {exp.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--brand)]" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}

              {exp.achievement && (
                <div className="mt-5 inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-medium" style={{ background: "var(--bg-sunken)" }}>
                  <Award className="h-4 w-4 shrink-0 text-[var(--brand)]" />
                  <span>{exp.achievement}</span>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center gap-3">
                {exp.stack.map((t) => (
                  <span key={t} className="rounded-full border px-3 py-1 font-mono-label text-[10px] uppercase tracking-wider opacity-75" style={{ borderColor: "var(--border)" }}>
                    {t}
                  </span>
                ))}
                {exp.certificateUrl && (
                  <a href={exp.certificateUrl} target="_blank" rel="noreferrer" className="btn-pill btn-brand ml-auto py-2">
                    View Certificate <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* Education */}
        <div className="mt-20 flex items-center gap-3">
          <GraduationCap className="h-5 w-5 text-[var(--brand)]" />
          <h2 className="section-heading">Education</h2>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {education.map((ed) => (
            <div
              key={ed.id}
              className="flex flex-col justify-between rounded-3xl border p-6"
              style={{ background: "var(--bg-sunken)", borderColor: "var(--border)" }}
            >
              <div>
                <p className="eyebrow" style={{ color: "var(--brand-strong)" }}>
                  {ed.period}
                </p>
                <h3 className="font-display mt-2 text-xl font-extrabold">{ed.institution}</h3>
                <p className="mt-1 text-sm font-semibold">{ed.degree}</p>
                {ed.field && <p className="text-sm opacity-75">{ed.field}</p>}
                <p className="mt-3 text-sm" style={{ color: "var(--fg-muted)" }}>
                  {ed.notes}
                </p>
              </div>
              <div className="mt-5 flex items-center justify-between border-t pt-4 text-xs" style={{ borderColor: "var(--border)" }}>
                <span>{ed.location}</span>
                {ed.score && (
                  <span className="rounded-full bg-[var(--brand)] px-3 py-1 font-mono-label font-bold text-white">
                    {ed.score}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 text-center">
          <Link href="/certifications" className="btn-pill btn-outline">
            Check Certifications & Learning Track →
          </Link>
        </div>
      </section>
    </div>
  );
}
