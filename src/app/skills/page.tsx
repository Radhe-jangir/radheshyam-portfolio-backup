"use client";

import React, { useMemo, useState } from "react";
import { PageBanner } from "@/components/PageBanner";
import { SkillsAnalyticsChart } from "@/components/SkillsAnalyticsChart";
import { useSite } from "@/components/SiteContext";
import type { SkillCategory } from "@/lib/types";

const CATEGORIES: ("All" | SkillCategory)[] = [
  "All",
  "Data Analytics",
  "AI & Machine Learning",
  "Full-Stack Development",
  "Tools & Platforms",
];

export default function SkillsPage() {
  const { site, triggerSfx } = useSite();
  const [selected, setSelected] = useState<"All" | SkillCategory>("All");

  const published = useMemo(
    () => site.skills.filter((s) => s.published).sort((a, b) => a.order - b.order),
    [site.skills],
  );

  const visibleCategories =
    selected === "All"
      ? CATEGORIES.filter((c): c is SkillCategory => c !== "All")
      : [selected];

  return (
    <div style={{ background: "var(--bg)" }}>
      <PageBanner
        eyebrow={`TECHNICAL SKILLS · ${published.length} LISTED`}
        title="Data first. AI & Full-Stack ready."
        subtitle="Proficiency levels are honest, editable placeholders configured in /admin — no inflated claims."
      />

      <section className="site-container py-14">
        <SkillsAnalyticsChart skills={site.skills} />

        {/* Category Tabs */}
        <div className="mt-14 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                triggerSfx("click");
                setSelected(cat);
              }}
              className={`rounded-full border px-4 py-2 font-mono-label text-[11px] uppercase tracking-wider transition ${
                selected === cat
                  ? "border-[var(--brand)] bg-[var(--brand)] text-white"
                  : "border-[var(--border)] bg-[var(--bg-raised)] hover:border-[var(--brand)]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-10 space-y-10">
          {visibleCategories.map((cat) => {
            const items = published.filter((s) => s.category === cat);
            if (!items.length) return null;
            const isData = cat === "Data Analytics";
            return (
              <div
                key={cat}
                className="rounded-3xl border p-6 md:p-8"
                style={{
                  background: isData
                    ? "color-mix(in srgb, var(--brand) 7%, var(--bg-raised))"
                    : "var(--bg-raised)",
                  borderColor: isData ? "var(--brand)" : "var(--border)",
                }}
              >
                <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="eyebrow" style={{ color: "var(--brand-strong)" }}>
                      {isData ? "PRIMARY FOCUS" : "TRACK"}
                    </p>
                    <h2 className="font-display mt-1 text-2xl font-extrabold">{cat}</h2>
                  </div>
                  <span className="font-mono-label text-xs opacity-60">
                    {items.length} skills
                  </span>
                </div>

                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((skill) => (
                    <div
                      key={skill.id}
                      className="rounded-2xl border p-4"
                      style={{ background: "var(--bg)", borderColor: "var(--border)" }}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold">{skill.name}</span>
                        <span className="font-mono-label text-[10px] uppercase tracking-wider opacity-65">
                          {skill.proficiencyLabel}
                        </span>
                      </div>
                      <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[var(--bg-sunken)]">
                        <div
                          className="h-full rounded-full transition-all duration-500"
                          style={{
                            width: `${Math.min(Math.max(skill.proficiencyValue, 0), 100)}%`,
                            background: isData ? "var(--brand)" : "var(--brand-strong)",
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
