"use client";

import React from "react";
import type { ProjectItem } from "@/lib/types";
import { BarChart3, Brain, Code2, Leaf, Sparkles, Compass } from "lucide-react";

export function ProjectMockup({ project }: { project: ProjectItem }) {
  const accent = project.accentColor || "#3f8fd6";
  const categoryLower = project.category.toLowerCase();

  const Icon = categoryLower.includes("data") || categoryLower.includes("analytics")
    ? BarChart3
    : categoryLower.includes("sustain")
      ? Leaf
      : categoryLower.includes("career")
        ? Compass
        : categoryLower.includes("ai")
          ? Brain
          : categoryLower.includes("student")
            ? Sparkles
            : Code2;

  return (
    <div className="shot-frame w-full">
      <div className="shot-frame-bar justify-between">
        <div className="flex items-center gap-1.5">
          <span className="shot-dot bg-[#ff5f57]" />
          <span className="shot-dot bg-[#febc2e]" />
          <span className="shot-dot bg-[#28c840]" />
        </div>
        <span className="truncate font-mono-label text-[10px] tracking-wider opacity-55">
          {project.liveUrl
            ? project.liveUrl.replace(/^https?:\/\//, "")
            : `${project.slug}.preview`}
        </span>
        <span
          className="rounded-full px-2 py-0.5 font-mono-label text-[9px] uppercase tracking-wider text-white"
          style={{ background: accent }}
        >
          {project.status}
        </span>
      </div>

      {project.thumbnailUrl ? (
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#fff9f1]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={project.thumbnailUrl}
            alt={`${project.title} preview`}
            className="h-full w-full object-contain"
          />
        </div>
      ) : (
        <div
          className="relative flex aspect-[16/9] w-full flex-col justify-between overflow-hidden p-5 md:p-7"
          style={{
            background: `linear-gradient(135deg, color-mix(in srgb, ${accent} 14%, var(--bg-raised)) 0%, var(--bg-sunken) 100%)`,
          }}
        >
          {/* Decorative blueprint grid */}
          <div
            className="pointer-events-none absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(63,143,214,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(63,143,214,0.12) 1px, transparent 1px)",
              backgroundSize: "34px 34px",
            }}
          />

          <div className="relative z-10 flex items-center justify-between">
            <div
              className="flex h-11 w-11 items-center justify-center rounded-2xl text-white shadow-md"
              style={{ background: accent }}
            >
              <Icon className="h-5 w-5" />
            </div>
            <span className="font-mono-label text-[10px] uppercase tracking-[0.14em] opacity-60">
              {project.company} · {project.year}
            </span>
          </div>

          <div className="relative z-10 my-auto py-4">
            <p className="font-mono-label text-[10px] uppercase tracking-[0.15em]" style={{ color: accent }}>
              {project.category}
            </p>
            <h4 className="font-display mt-1 text-2xl font-extrabold tracking-tight md:text-3xl">
              {project.title}
            </h4>
            {project.tagline && (
              <p className="mt-1 text-sm opacity-75">{project.tagline}</p>
            )}
          </div>

          {/* Minimal abstract chart bars hinting at analytics identity */}
          <div className="relative z-10 flex items-end gap-2">
            {[36, 58, 44, 72, 64, 88, 52, 76, 62].map((h, idx) => (
              <div
                key={idx}
                className="flex-1 rounded-t-md transition-all"
                style={{
                  height: `${Math.round(h * 0.55)}px`,
                  background: idx === 5 ? accent : `color-mix(in srgb, ${accent} 32%, transparent)`,
                }}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
