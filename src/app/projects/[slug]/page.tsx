"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink } from "lucide-react";
import { PageBanner } from "@/components/PageBanner";
import { ProjectMockup } from "@/components/ProjectMockup";
import { useSite } from "@/components/SiteContext";

export default function ProjectDetailPage() {
  const params = useParams<{ slug: string }>();
  const { site } = useSite();

  const published = useMemo(
    () => site.projects.filter((p) => p.published).sort((a, b) => a.order - b.order),
    [site.projects],
  );

  const project = published.find((p) => p.slug === params.slug);

  if (!project) {
    return (
      <div style={{ background: "var(--bg)" }}>
        <PageBanner eyebrow="PROJECT NOT FOUND" title="Nothing here yet." />
        <div className="site-container py-20 text-center">
          <Link href="/projects" className="btn-pill btn-brand">
            <ArrowLeft className="h-4 w-4" /> Back to projects
          </Link>
        </div>
      </div>
    );
  }

  const others = published.filter((p) => p.id !== project.id).slice(0, 3);

  return (
    <div style={{ background: "var(--bg)" }}>
      <PageBanner
        eyebrow={`${project.category} · ${project.status}`}
        title={project.title}
        subtitle={project.tagline || project.summary}
      >
        <div className="flex flex-wrap items-center gap-3">
          <Link href="/projects" className="btn-pill btn-glass">
            <ArrowLeft className="h-4 w-4" /> All Projects
          </Link>
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn-pill btn-light">
              Live Site <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noreferrer" className="btn-pill btn-glass">
              GitHub Repo <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </PageBanner>

      <section className="site-container py-14">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ProjectMockup project={project} />
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border p-6" style={{ background: "var(--bg-sunken)", borderColor: "var(--border)" }}>
              <p className="eyebrow opacity-60">Overview</p>
              <p className="mt-3 text-base leading-relaxed">{project.summary}</p>

              <div className="mt-6 grid grid-cols-2 gap-4 border-t pt-4 text-sm" style={{ borderColor: "var(--border)" }}>
                <div>
                  <p className="text-xs opacity-55">Status</p>
                  <p className="font-semibold">{project.status}</p>
                </div>
                <div>
                  <p className="text-xs opacity-55">Context</p>
                  <p className="font-semibold">{project.company}</p>
                </div>
                <div>
                  <p className="text-xs opacity-55">Year</p>
                  <p className="font-semibold">{project.year}</p>
                </div>
                <div>
                  <p className="text-xs opacity-55">Category</p>
                  <p className="font-semibold">{project.category}</p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border p-6" style={{ background: "var(--bg-raised)", borderColor: "var(--border)" }}>
              <p className="eyebrow mb-3" style={{ color: "var(--brand-strong)" }}>Tech Stack</p>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full px-3 py-1 font-mono-label text-[11px] uppercase tracking-wider"
                    style={{ background: "var(--bg-sunken)" }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Structured Case Study */}
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border p-7" style={{ background: "var(--bg-raised)", borderColor: "var(--border)" }}>
            <p className="eyebrow" style={{ color: "var(--brand-strong)" }}>01 · The Problem</p>
            <p className="mt-3 leading-relaxed" style={{ color: "var(--fg-muted)" }}>
              {project.problem || "Add problem details in /admin."}
            </p>
          </div>
          <div className="rounded-3xl border p-7" style={{ background: "var(--bg-raised)", borderColor: "var(--border)" }}>
            <p className="eyebrow" style={{ color: "var(--brand-strong)" }}>02 · Approach & Build</p>
            <p className="mt-3 leading-relaxed" style={{ color: "var(--fg-muted)" }}>
              {project.solution || "Add approach details in /admin."}
            </p>
          </div>
        </div>

        {project.outcomes.length > 0 && (
          <div className="mt-6 rounded-3xl border p-7" style={{ background: "var(--bg-sunken)", borderColor: "var(--border)" }}>
            <p className="eyebrow" style={{ color: "var(--brand-strong)" }}>03 · Key Highlights</p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {project.outcomes.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* More Projects */}
        {others.length > 0 && (
          <div className="mt-20">
            <h2 className="section-heading mb-8">More projects</h2>
            <div className="grid gap-6 md:grid-cols-3">
              {others.map((item) => (
                <Link
                  key={item.id}
                  href={`/projects/${item.slug}`}
                  className="rounded-3xl border p-6 transition hover:-translate-y-1 hover:shadow-lg"
                  style={{ background: "var(--bg-raised)", borderColor: "var(--border)" }}
                >
                  <p className="eyebrow opacity-60">{item.status}</p>
                  <h3 className="font-display mt-2 text-xl font-extrabold">{item.title}</h3>
                  <p className="mt-2 line-clamp-2 text-sm opacity-70">{item.summary}</p>
                  <span className="mt-4 inline-flex items-center gap-1 font-mono-label text-[11px] uppercase tracking-wider text-[var(--brand-strong)]">
                    View <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
