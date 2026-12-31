"use client";

import React, { useMemo } from "react";
import {
  Bar,
  BarChart,
  Cell,
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { SkillItem } from "@/lib/types";

const CATEGORY_COLORS: Record<string, string> = {
  "Data Analytics": "#3f8fd6",
  "AI & Machine Learning": "#2b6cb0",
  "Full-Stack Development": "#1f3b6d",
  "Tools & Platforms": "#5da3e3",
};

export function SkillsAnalyticsChart({ skills }: { skills: SkillItem[] }) {
  const published = useMemo(() => skills.filter((s) => s.published), [skills]);

  const categoryData = useMemo(() => {
    const groups = new Map<string, { count: number; totalLevel: number }>();
    for (const s of published) {
      const prev = groups.get(s.category) || { count: 0, totalLevel: 0 };
      groups.set(s.category, {
        count: prev.count + 1,
        totalLevel: prev.totalLevel + (s.proficiencyValue || 0),
      });
    }
    return Array.from(groups.entries()).map(([name, val]) => ({
      category: name.replace(" Development", "").replace(" & Machine Learning", " & ML"),
      fullCategory: name,
      count: val.count,
      avg: val.count ? Math.round(val.totalLevel / val.count) : 0,
      color: CATEGORY_COLORS[name] || "#3f8fd6",
    }));
  }, [published]);

  const dataAnalyticsTop = useMemo(
    () =>
      published
        .filter((s) => s.category === "Data Analytics")
        .sort((a, b) => a.order - b.order)
        .slice(0, 7)
        .map((s) => ({
          name: s.name.replace("Exploratory Data Analysis (EDA)", "EDA"),
          value: s.proficiencyValue,
          label: s.proficiencyLabel,
        })),
    [published],
  );

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Bar Chart: Skill Count & Focus by Domain */}
      <div
        className="rounded-3xl border p-6 md:p-7"
        style={{
          background: "var(--bg-raised)",
          borderColor: "var(--border)",
          boxShadow: "var(--shadow-sm)",
        }}
      >
        <div className="mb-4 flex items-center justify-between gap-2">
          <div>
            <p className="eyebrow" style={{ color: "var(--brand-strong)" }}>
              Domain Distribution
            </p>
            <h3 className="font-display mt-1 text-xl font-extrabold tracking-tight">
              Published Skills by Track
            </h3>
          </div>
          <span className="rounded-full border px-3 py-1 font-mono-label text-[10px] uppercase tracking-wider opacity-70" style={{ borderColor: "var(--border)" }}>
            Live Count
          </span>
        </div>

        <div className="h-[270px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={categoryData} margin={{ top: 10, right: 12, left: -18, bottom: 8 }}>
              <XAxis
                dataKey="category"
                tick={{ fontSize: 11, fill: "currentColor", opacity: 0.7 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                allowDecimals={false}
                tick={{ fontSize: 11, fill: "currentColor", opacity: 0.6 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                cursor={{ fill: "rgba(63, 143, 214, 0.08)" }}
                contentStyle={{
                  background: "var(--bg-raised)",
                  border: "1px solid var(--border)",
                  borderRadius: "14px",
                  fontSize: "12px",
                  color: "var(--fg)",
                }}
              />
              <Bar dataKey="count" radius={[10, 10, 4, 4]} name="Skills">
                {categoryData.map((entry) => (
                  <Cell key={entry.fullCategory} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Radar Chart: Data Analytics Core Spotlight */}
      <div
        className="rounded-3xl border p-6 md:p-7"
        style={{
          background: "var(--bg-raised)",
          borderColor: "var(--border)",
          boxShadow: "var(--shadow-sm)",
        }}
      >
        <div className="mb-4 flex items-center justify-between gap-2">
          <div>
            <p className="eyebrow" style={{ color: "var(--brand-strong)" }}>
              Primary Spotlight
            </p>
            <h3 className="font-display mt-1 text-xl font-extrabold tracking-tight">
              Data Analytics Profile
            </h3>
          </div>
          <span className="rounded-full bg-[var(--brand)] px-3 py-1 font-mono-label text-[10px] uppercase tracking-wider text-white">
            Editable in /admin
          </span>
        </div>

        <div className="h-[270px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={dataAnalyticsTop} outerRadius="72%">
              <PolarGrid stroke="rgba(63, 143, 214, 0.25)" />
              <PolarAngleAxis
                dataKey="name"
                tick={{ fontSize: 10.5, fill: "currentColor", opacity: 0.78 }}
              />
              <Radar
                name="Proficiency (Editable)"
                dataKey="value"
                stroke="#3f8fd6"
                fill="#3f8fd6"
                fillOpacity={0.28}
                strokeWidth={2}
              />
              <Tooltip
                contentStyle={{
                  background: "var(--bg-raised)",
                  border: "1px solid var(--border)",
                  borderRadius: "14px",
                  fontSize: "12px",
                  color: "var(--fg)",
                }}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
