"use client";

import React from "react";
import { useSite } from "./SiteContext";

export function PageBanner({
  eyebrow,
  title,
  subtitle,
  children,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
}) {
  const { site } = useSite();

  return (
    <section className="sky-band relative overflow-hidden pt-32 md:pt-36">
      <div className="sky-noise" />
      <div className="blueprint-grid pointer-events-none absolute inset-0 opacity-25" />
      {site.appearance.enableClouds && (
        <>
          <div className="cloud cloud-drift-1 -left-32 -top-12 hidden h-28 w-64 opacity-40 md:block" />
          <div className="cloud cloud-drift-2 -right-24 top-16 h-32 w-72 opacity-35 sm:opacity-50" />
        </>
      )}

      <div className="site-container relative z-10 pb-8">
        <span className="eyebrow text-[var(--sun)]">{eyebrow}</span>
        <h1 className="display-hero mt-4 max-w-4xl text-white" style={{ fontSize: "clamp(2.5rem, 1.2rem + 5vw, 5.2rem)" }}>
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 max-w-2xl text-base text-white/85 md:text-lg">
            {subtitle}
          </p>
        )}
        {children && <div className="mt-7">{children}</div>}
      </div>
      <div className="cloudbank relative z-10 -mb-px" />
    </section>
  );
}
