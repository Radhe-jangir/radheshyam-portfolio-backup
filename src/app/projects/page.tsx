"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink, Search } from "lucide-react";
import { PageBanner } from "@/components/PageBanner";
import { ProjectMockup } from "@/components/ProjectMockup";
import { useSite } from "@/components/SiteContext";

const STATUS_FILTERS = ["All", "Developed", "Ongoing", "Live / Ongoing", "Concept"];

export default function ProjectsPage() {
  const { site, triggerSfx } = useSite();
  const [statusFilter, setStatusFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [query, setQuery] = useState("");

  const published = useMemo(
    () =>
      [...site.projects]
        .filter((p) => p.published)
        .sort((a, b) => a.order - b.order),
    [site.projects],
  );

  const categories = useMemo(() => {
    const set = new Set<string>(["All"]);
    published.forEach((p) => set.add(p.category));
    return Array.from(set);
  }, [published]);

  const filtered = useMemo(() => {
    return published.filter((p) => {
      if (statusFilter !== "All") {
        if (statusFilter === "Concept") {
          if (!p.status.startsWith("Concept")) return false;
        } else if (p.status !== statusFilter) {
          return false;
        }
      }
      if (categoryFilter !== "All" && p.category !== categoryFilter) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        const hay = `${p.title} ${p.summary} ${p.category} ${p.stack.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [published, statusFilter, categoryFilter, query]);

  return (
    <div style={{ background: "var(--bg)" }}>
      <PageBanner
        eyebrow={`PROJECTS · ${published.length} PUBLISHED`}
        title="Builds, analytics & concepts."
        subtitle="Every project is clearly marked as Developed, Ongoing, Live / Ongoing, or Concept — zero guesswork."
      />

      <section className="site-container py-14">
        {/* Search & Filters */}
        <div className="mb-10 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {STATUS_FILTERS.map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => {
                    triggerSfx("click");
                    setStatusFilter(st);
                  }}
                  className={`rounded-full border px-4 py-2 font-mono-label text-[11px] uppercase tracking-wider transition ${
                    statusFilter === st
                      ? "border-[var(--brand)] bg-[var(--brand)] text-white"
                      : "border-[var(--border)] bg-[var(--bg-raised)] hover:border-[var(--brand)]"
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-72">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 opacity-45" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search title, stack, topic..."
                className="w-full rounded-full border bg-[var(--bg-raised)] py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[var(--brand)]"
                style={{ borderColor: "var(--border)" }}
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  triggerSfx("click");
                  setCategoryFilter(cat);
                }}
                className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                  categoryFilter === cat
                    ? "bg-[var(--fg)] text-[var(--bg)]"
                    : "bg-[var(--bg-sunken)] opacity-75 hover:opacity-100"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="rounded-3xl border p-12 text-center" style={{ borderColor: "var(--border)", background: "var(--bg-sunken)" }}>
            <p className="font-display text-xl font-bold">No matching projects</p>
            <p className="mt-2 text-sm opacity-70">Try clearing a filter or search term.</p>
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project) => (
              <article
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-[1.75rem] border p-4 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                style={{
                  background: "var(--bg-raised)",
                  borderColor: "var(--border)",
                }}
              >
                <Link href={`/projects/${project.slug}`} onClick={() => triggerSfx("click")}>
                  <ProjectMockup project={project} />
                </Link>

                <div className="flex flex-1 flex-col justify-between p-3 pt-5">
                  <div>
                    <p className="eyebrow" style={{ color: "var(--brand-strong)" }}>
                      {project.category}
                    </p>
                    <h2 className="font-display mt-2 text-2xl font-extrabold tracking-tight">
                      <Link href={`/projects/${project.slug}`} className="hover:underline">
                        {project.title}
                      </Link>
                    </h2>
                    <p className="mt-2 line-clamp-3 text-sm" style={{ color: "var(--fg-muted)" }}>
                      {project.summary}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full px-2.5 py-0.5 font-mono-label text-[10px] uppercase tracking-wider"
                          style={{ background: "var(--bg-sunken)" }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t pt-4" style={{ borderColor: "var(--border)" }}>
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 font-mono-label text-[11px] font-semibold uppercase tracking-wider hover:text-[var(--brand)]"
                    >
                      Details <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <div className="flex items-center gap-3">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-xs opacity-70 hover:opacity-100"
                        >
                          GitHub ↗
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-[var(--brand-strong)]"
                        >
                          Live <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
