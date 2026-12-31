"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  ExternalLink,
  Mail,
  MessageCircle,
} from "lucide-react";
import { Mascot, PaperPlane } from "./Mascot";
import { ProjectMockup } from "./ProjectMockup";
import { SkillsAnalyticsChart } from "./SkillsAnalyticsChart";
import { useSite } from "./SiteContext";
import { computeDynamicStats } from "@/lib/stats";
import type { SectionKey } from "@/lib/types";

const STARS = Array.from({ length: 34 }, (_, i) => ({
  top: `${(i * 29) % 88}%`,
  left: `${(i * 47 + 11) % 96}%`,
  size: (i % 3) + 2,
  delay: `${(i % 5) * 0.7}s`,
}));

const FIREFLIES = Array.from({ length: 8 }, (_, i) => ({
  top: `${16 + ((i * 19) % 62)}%`,
  left: `${8 + ((i * 23) % 82)}%`,
  delay: `${i * 0.9}s`,
}));

const MARQUEE_ITEMS = [
  "Python",
  "SQL",
  "Excel",
  "Exploratory Data Analysis",
  "Google Gemini",
  "Generative AI",
  "React.js",
  "Next.js",
  "Express.js",
  "IGNTU",
  "Google Student Ambassador",
  "Bluestock Fintech",
  "1M1B",
];

export function HomeJourney() {
  const { site, theme, triggerSfx, setActiveSection } = useSite();
  const stats = useMemo(() => computeDynamicStats(site), [site]);

  const publishedProjects = useMemo(
    () =>
      [...site.projects]
        .filter((p) => p.published)
        .sort((a, b) => a.order - b.order),
    [site.projects],
  );

  const publishedExperience = useMemo(
    () =>
      [...site.experience]
        .filter((e) => e.published)
        .sort((a, b) => a.order - b.order),
    [site.experience],
  );

  const sortedEducation = useMemo(
    () => [...site.education].sort((a, b) => a.order - b.order),
    [site.education],
  );

  // Combined journey timeline (experience + education)
  const timelineStops = useMemo(() => {
    const expStops = publishedExperience.map((e) => ({
      id: e.id,
      period: e.endDate ? `${e.startDate} — ${e.endDate}` : e.startDate,
      title: e.organization,
      role: e.role,
      description: e.summary,
      meta: e.achievement,
      tags: e.stack,
      badge: e.status,
    }));
    const eduStops = sortedEducation.map((ed) => ({
      id: ed.id,
      period: ed.period,
      title: ed.institution,
      role: `${ed.degree}${ed.field ? ` · ${ed.field}` : ""}`,
      description: ed.notes || ed.location,
      meta: ed.score ? `Score: ${ed.score}` : ed.status,
      tags: [ed.status, ed.location].filter(Boolean),
      badge: "Education",
    }));
    return [...expStops, ...eduStops];
  }, [publishedExperience, sortedEducation]);

  const [workIndex, setWorkIndex] = useState(0);
  const [activeStop, setActiveStop] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const currentProject = publishedProjects[workIndex] || publishedProjects[0];

  const handleNextWork = () => {
    if (!publishedProjects.length) return;
    triggerSfx("click");
    setWorkIndex((i) => (i + 1) % publishedProjects.length);
  };

  const handlePrevWork = () => {
    if (!publishedProjects.length) return;
    triggerSfx("click");
    setWorkIndex((i) => (i - 1 + publishedProjects.length) % publishedProjects.length);
  };

  // Keyboard arrows for Selected Work deck
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === "ArrowRight") setWorkIndex((i) => (publishedProjects.length ? (i + 1) % publishedProjects.length : 0));
      if (e.key === "ArrowLeft")
        setWorkIndex((i) =>
          publishedProjects.length ? (i - 1 + publishedProjects.length) % publishedProjects.length : 0,
        );
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [publishedProjects.length]);

  // Active section scroll spy for morphing top pill
  useEffect(() => {
    const tracked: { id: string; index: number; label: string }[] = [
      { id: "hero", index: 1, label: "HOME" },
      { id: "about", index: 2, label: "ABOUT" },
      { id: "work", index: 3, label: "SELECTED WORK" },
      { id: "experience", index: 4, label: "JOURNEY" },
      { id: "skills", index: 5, label: "CAPABILITIES" },
      { id: "hire", index: 6, label: "FOCUS AREAS" },
      { id: "contact", index: 7, label: "CONTACT" },
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        const found = tracked.find((t) => t.id === visible.target.id);
        if (found) setActiveSection({ index: found.index, total: 7, label: found.label });
      },
      { threshold: [0.2, 0.5] },
    );

    tracked.forEach((t) => {
      const el = document.getElementById(t.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [setActiveSection]);

  // Scroll parallax for Depth Portrait Interlude
  const depthRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: depthProgress } = useScroll({
    target: depthRef,
    offset: ["start end", "end start"],
  });
  const textBackX = useTransform(depthProgress, [0, 1], ["-6%", "6%"]);
  const textFrontX = useTransform(depthProgress, [0, 1], ["6%", "-6%"]);
  const portraitScale = useTransform(depthProgress, [0.15, 0.55, 0.9], [0.92, 1.03, 0.98]);

  const paintRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: paintProgress } = useScroll({
    target: paintRef,
    offset: ["start 85%", "center 40%"],
  });
  const paintStroke = useTransform(paintProgress, [0, 1], [0, 1]);

  const copyEmail = async () => {
    if (!site.profile.email) return;
    try {
      await navigator.clipboard.writeText(site.profile.email);
      triggerSfx("success");
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // ignore
    }
  };

  // Ordered visible sections controlled by /admin
  const orderedSections = site.sections.filter((s) => s.visible);

  const sectionMeta = (key: SectionKey) => site.sections.find((s) => s.key === key);

  const snapshotCards = [
    {
      num: "01",
      tag: "Portfolio",
      metric: String(stats.publishedProjects),
      title: "Published projects",
      sub: `${stats.completedProjects} developed · ${stats.ongoingProjects} ongoing · ${stats.conceptProjects} concepts`,
      tone: "sky",
    },
    {
      num: "02",
      tag: "Technical Stack",
      metric: String(stats.publishedSkills),
      title: "Skills & tools tracked",
      sub: "Data Analytics first, backed by AI/ML & Full-Stack",
      tone: "brand",
    },
    {
      num: "03",
      tag: "Experience",
      metric: String(stats.publishedExperience),
      title: "Roles & programs",
      sub: "Google Student Ambassador, Bluestock Fintech, 1M1B",
      tone: "white",
    },
    {
      num: "04",
      tag: "Secondary (JNV Churu)",
      metric: "87.2%",
      title: "Class X academic score",
      sub: "Jawahar Navodaya Vidyalaya, Churu",
      tone: "white",
    },
    {
      num: "05",
      tag: "Higher Secondary",
      metric: "73%",
      title: "Class XII Science (PCM)",
      sub: "Physics, Chemistry & Mathematics foundation",
      tone: "sky",
    },
    {
      num: "06",
      tag: "University (IGNTU)",
      metric: "2027",
      title: "Expected BCA graduation",
      sub: "Currently in 5th Semester · Amarkantak, MP",
      tone: "brand",
    },
  ];

  const renderSection = (key: SectionKey) => {
    switch (key) {
      case "hero":
        return (
          <section
            key="hero"
            id="hero"
            className="sky-band relative flex min-h-[100svh] flex-col justify-between overflow-hidden pt-28"
          >
            <div className="sky-noise" />
            <div className="blueprint-grid pointer-events-none absolute inset-0 opacity-35" />

            {/* Night stars & fireflies when in dark mode */}
            {theme === "dark" && site.appearance.enableParticles && (
              <div className="pointer-events-none absolute inset-0 overflow-hidden">
                {STARS.map((st, idx) => (
                  <span
                    key={idx}
                    className="star"
                    style={{
                      top: st.top,
                      left: st.left,
                      width: st.size,
                      height: st.size,
                      animationDelay: st.delay,
                    }}
                  />
                ))}
                {FIREFLIES.map((ff, idx) => (
                  <span
                    key={idx}
                    className="firefly"
                    style={{ top: ff.top, left: ff.left, animationDelay: ff.delay }}
                  />
                ))}
              </div>
            )}

            {/* Drifting fluffy CSS clouds (kept clear of center text on mobile) */}
            {site.appearance.enableClouds && (
              <>
                <div className="cloud cloud-drift-1 -left-32 top-24 hidden h-32 w-72 opacity-65 md:block lg:opacity-80" />
                <div className="cloud cloud-drift-2 -right-28 top-32 hidden h-40 w-80 opacity-65 md:block lg:opacity-80" />
                <div className="cloud cloud-drift-3 -left-24 bottom-24 h-24 w-56 opacity-35 md:left-[12%] md:opacity-60" />
                <div className="cloud cloud-drift-1 -right-24 bottom-28 h-28 w-64 opacity-35 md:right-[10%] md:opacity-60" />
              </>
            )}

            {/* Left rotated vertical tag */}
            <div className="pointer-events-none absolute left-5 top-1/2 z-10 hidden -translate-y-1/2 xl:block">
              <p className="eyebrow origin-left -rotate-90 text-white/65">
                {site.profile.verticalTag}
              </p>
            </div>

            {/* Center Hero Content */}
            <div className="site-container relative z-10 my-auto flex flex-col items-center pt-12 pb-16 text-center md:py-12">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 backdrop-blur-md"
              >
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{
                    background: "var(--sun)",
                    boxShadow: "0 0 12px var(--sun)",
                  }}
                />
                <span className="eyebrow text-white/95">{site.profile.heroEyebrow}</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="display-hero max-w-5xl text-white drop-shadow-sm"
              >
                <span>{site.profile.headlineStart}</span>{" "}
                <span className="hero-light block sm:inline">
                  {site.profile.headlineLight}
                </span>{" "}
                <span className="block">{site.profile.headlineEnd}</span>
              </motion.h1>

              {/* Blueprint Horizontal Ruler Divider */}
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.8, delay: 0.25 }}
                className="relative my-8 h-px w-full max-w-md bg-white/45"
              >
                <span className="absolute -top-1.5 left-0 h-3 w-px bg-white/70" />
                <span className="absolute -top-1.5 left-1/2 h-3 w-px bg-white/70" />
                <span className="absolute -top-1.5 right-0 h-3 w-px bg-white/70" />
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.32 }}
                className="max-w-2xl text-base text-white/90 md:text-lg"
              >
                {site.profile.subheadline}
              </motion.p>

              {/* Hero CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="mt-8 flex flex-wrap items-center justify-center gap-3.5"
              >
                <a
                  href="#work"
                  onClick={() => triggerSfx("click")}
                  className="btn-pill btn-light"
                >
                  See the work <ArrowRight className="h-4 w-4" />
                </a>
                {site.profile.resumeUrl ? (
                  <a
                    href={site.profile.resumeUrl}
                    download
                    onClick={() => triggerSfx("click")}
                    className="btn-pill btn-glass"
                  >
                    <Download className="h-4 w-4" /> Download CV
                  </a>
                ) : (
                  <Link
                    href="/skills"
                    onClick={() => triggerSfx("click")}
                    className="btn-pill btn-glass"
                  >
                    Explore data skills
                  </Link>
                )}
              </motion.div>

              {/* Interactive Mascot & Paper Airplane Flight Pair */}
              <div className="mt-14 mb-6 flex items-center gap-5 md:mb-0">
                <Mascot size={58} variant="sky" />
                <svg width="92" height="28" viewBox="0 0 92 28" fill="none" aria-hidden="true">
                  <path
                    d="M4 22 C26 4, 58 26, 86 8"
                    stroke="rgba(255,255,255,0.75)"
                    strokeWidth="2"
                    className="flight-trail"
                  />
                </svg>
                <motion.div
                  animate={{ y: [0, -8, 0], rotate: [-10, -4, -10] }}
                  transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
                >
                  <PaperPlane size={46} rotate={-10} />
                </motion.div>
              </div>
            </div>

            {/* Layered Cloudbank Bottom Transition */}
            <div className="cloudbank relative z-10 -mb-px mt-6" />
          </section>
        );

      case "depth":
        return (
          <section
            key="depth"
            ref={depthRef}
            className="relative overflow-hidden py-24 md:py-36"
            style={{ background: "var(--bg)" }}
          >
            <div className="site-container relative flex min-h-[420px] flex-col items-center justify-center">
              {/* Back solid giant name layer */}
              <motion.p
                style={{ x: textBackX }}
                className="pointer-events-none select-none whitespace-nowrap font-display text-[clamp(3.6rem,11vw,10rem)] font-extrabold leading-none tracking-[-0.04em] opacity-90"
              >
                {site.profile.fullName}
              </motion.p>

              {/* Cutout Portrait (or clean replaceable blueprint emblem) */}
              <motion.div
                style={{ scale: portraitScale }}
                className="relative z-10 -my-12 flex h-[280px] w-[240px] items-center justify-center overflow-hidden rounded-[2rem] border shadow-2xl md:-my-20 md:h-[360px] md:w-[300px]"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.65 }}
              >
                {site.profile.portraitUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={site.profile.portraitUrl}
                    alt={site.profile.fullName}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div
                    className="flex h-full w-full flex-col items-center justify-between p-6 text-center text-white"
                    style={{
                      background:
                        "linear-gradient(155deg, var(--hero-from) 0%, var(--hero-mid) 55%, var(--sky-900) 100%)",
                    }}
                  >
                    <span className="eyebrow text-white/75">
                      {site.profile.brandHandle}
                    </span>
                    <div className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-white/40 bg-white/10 backdrop-blur-md">
                      <span className="font-display text-5xl font-extrabold leading-none">
                        {site.profile.fullName.charAt(0)}
                      </span>
                    </div>
                    <div className="pt-8">
                      <p className="font-display text-lg font-bold">
                        {site.profile.brand}
                      </p>
                      <p className="font-mono-label text-[10px] uppercase tracking-widest text-white/70">
                        Upload photo in /admin
                      </p>
                    </div>
                  </div>
                )}
              </motion.div>

              {/* Foreground outline stroke name layer */}
              <motion.p
                style={{ x: textFrontX }}
                aria-hidden="true"
                className="text-stroke-paper pointer-events-none relative z-20 -mt-12 select-none whitespace-nowrap font-display text-[clamp(3.6rem,11vw,10rem)] font-extrabold leading-none tracking-[-0.04em] md:-mt-16"
              >
                {site.profile.fullName}
              </motion.p>

              <p
                className="mt-10 max-w-xl text-center font-display text-xl font-bold tracking-tight md:text-2xl"
                style={{ color: "var(--fg)" }}
              >
                {site.profile.depthStatement}
              </p>
            </div>
          </section>
        );

      case "about":
        return (
          <section
            key="about"
            id="about"
            ref={paintRef}
            className="relative py-[var(--section-y)]"
            style={{ background: "var(--bg)" }}
          >
            {/* Scroll-driven paint-brush stroke divider */}
            <div className="pointer-events-none absolute inset-x-0 top-0 overflow-hidden">
              <svg viewBox="0 0 1440 90" className="h-14 w-full md:h-20" preserveAspectRatio="none">
                <motion.path
                  d="M-20 55 C240 10, 480 85, 760 40 C1020 2, 1240 72, 1460 32"
                  stroke="var(--brand)"
                  strokeWidth="12"
                  strokeLinecap="round"
                  fill="none"
                  opacity="0.22"
                  style={{ pathLength: paintStroke }}
                />
              </svg>
            </div>

            <div className="site-container">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <span className="eyebrow" style={{ color: "var(--brand-strong)" }}>
                  + {sectionMeta("about")?.eyebrow || "02 / 07 ABOUT"}
                </span>
                {site.appearance.showHandwrittenNotes && (
                  <span className="hand-note -rotate-3">
                    {sectionMeta("about")?.note || "always learning & shipping"}
                  </span>
                )}
              </div>

              <h2 className="section-heading mt-6 max-w-4xl">
                {site.profile.aboutLeadStart}{" "}
                <span style={{ color: "var(--fg-muted)", fontWeight: 500 }}>
                  {site.profile.aboutLeadAccent}
                </span>
              </h2>

              <div className="mt-10 grid gap-8 md:grid-cols-12">
                <div className="space-y-4 text-base leading-relaxed md:col-span-7 md:text-lg" style={{ color: "var(--fg-muted)" }}>
                  {site.profile.bioParagraphs.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                  <div className="pt-2">
                    <Link href="/about" onClick={() => triggerSfx("click")} className="btn-pill btn-outline">
                      Read full profile <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>

                {/* Live Availability & University Card */}
                <div
                  className="flex flex-col justify-between rounded-3xl border p-6 md:col-span-5"
                  style={{
                    background: "var(--bg-sunken)",
                    borderColor: "var(--border)",
                  }}
                >
                  <div>
                    <div className="inline-flex items-center gap-2 rounded-full border px-3 py-1" style={{ borderColor: "var(--border)" }}>
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{
                          background: site.profile.availableForWork ? "#22c55e" : "#f59e0b",
                        }}
                      />
                      <span className="font-mono-label text-[10px] uppercase tracking-wider">
                        {site.profile.availableForWork ? "Available" : "Focused"}
                      </span>
                    </div>
                    <p className="mt-4 font-display text-xl font-bold leading-snug">
                      {site.profile.availabilityText}
                    </p>
                  </div>

                  <div className="mt-6 space-y-2 border-t pt-4 text-sm" style={{ borderColor: "var(--border)" }}>
                    <div className="flex justify-between gap-4">
                      <span className="opacity-60">Location</span>
                      <span className="font-medium">{site.profile.location}</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="opacity-60">Education</span>
                      <span className="font-medium text-right">BCA · IGNTU (5th Sem)</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="opacity-60">Graduation</span>
                      <span className="font-medium">May 2027 (Expected)</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Dynamic 3-Column Stat Bar (Zero Invented Numbers!) */}
              <div
                className="mt-14 grid grid-cols-1 divide-y border-y-[1.5px] sm:grid-cols-3 sm:divide-x sm:divide-y-0"
                style={{ borderColor: "var(--border-strong)" }}
              >
                {[
                  {
                    value: stats.publishedProjects,
                    label: "Published Projects",
                    note: "Live count from project system",
                  },
                  {
                    value: stats.publishedSkills,
                    label: "Technologies & Skills",
                    note: "Data, AI/ML, Full-Stack & tools",
                  },
                  {
                    value: stats.publishedExperience,
                    label: "Experience Entries",
                    note: "Ambassador, internships & programs",
                  },
                ].map((item) => (
                  <div key={item.label} className="px-4 py-8 sm:px-8">
                    <p className="font-display text-5xl font-extrabold tracking-tight md:text-6xl">
                      {item.value}
                    </p>
                    <p className="eyebrow mt-2" style={{ color: "var(--brand-strong)" }}>
                      {item.label}
                    </p>
                    <p className="mt-1 text-xs" style={{ color: "var(--fg-subtle)" }}>
                      {item.note}
                    </p>
                  </div>
                ))}
              </div>

              {/* Infinite Grayscale Marquee Belt */}
              <div className="mt-12">
                <p className="eyebrow mb-4 opacity-55">CORE STACK & COMMUNITIES</p>
                <div className="marquee-mask overflow-hidden py-3">
                  <div className="marquee-track flex items-center gap-10">
                    {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
                      <span
                        key={idx}
                        className="font-display whitespace-nowrap text-xl font-bold opacity-55 transition hover:opacity-100 md:text-2xl"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
        );

      case "work":
        return (
          <section
            key="work"
            id="work"
            className="sky-band relative overflow-hidden py-[var(--section-y)]"
          >
            <div className="sky-noise" />
            <div className="blueprint-grid pointer-events-none absolute inset-0 opacity-25" />

            <div className="site-container relative z-10">
              <div className="mx-auto max-w-3xl text-center">
                <span className="eyebrow text-white/85">
                  {sectionMeta("work")?.eyebrow || "[WORK]"}
                </span>
                <h2 className="section-heading mt-3 text-white">
                  {sectionMeta("work")?.title || "Projects built around data, AI, and real problems."}
                </h2>
                <p className="mt-3 text-white/80">
                  {sectionMeta("work")?.subtitle}
                </p>
              </div>

              {currentProject && (
                <div className="mt-12">
                  <div className="grid items-center gap-8 rounded-[2rem] border border-white/25 bg-white/10 p-5 backdrop-blur-xl md:p-8 lg:grid-cols-12">
                    <div className="lg:col-span-7">
                      <ProjectMockup project={currentProject} />
                    </div>

                    <div className="flex flex-col justify-between text-white lg:col-span-5">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono-label text-xs uppercase tracking-[0.16em] text-[var(--sun)]">
                            {String(workIndex + 1).padStart(2, "0")} /{" "}
                            {String(publishedProjects.length).padStart(2, "0")}
                          </span>
                          <span className="rounded-full border border-white/30 px-3 py-1 font-mono-label text-[10px] uppercase tracking-wider">
                            {currentProject.status}
                          </span>
                        </div>

                        <p className="eyebrow mt-5 text-white/75">{currentProject.category}</p>
                        <h3 className="font-display mt-2 text-3xl font-extrabold tracking-tight md:text-4xl">
                          {currentProject.title}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-white/85 md:text-base">
                          {currentProject.summary}
                        </p>

                        <div className="mt-5 flex flex-wrap gap-2">
                          {currentProject.stack.slice(0, 6).map((tech) => (
                            <span
                              key={tech}
                              className="rounded-full bg-white/15 px-3 py-1 font-mono-label text-[10px] uppercase tracking-wider text-white"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-8 flex flex-wrap items-center gap-3">
                        <Link
                          href={`/projects/${currentProject.slug}`}
                          onClick={() => triggerSfx("click")}
                          className="btn-pill btn-light"
                        >
                          Read case study <ArrowRight className="h-4 w-4" />
                        </Link>
                        {currentProject.githubUrl && (
                          <a
                            href={currentProject.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="btn-pill btn-glass"
                          >
                            GitHub <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>

                      <div className="mt-6 flex items-center justify-between border-t border-white/20 pt-5">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={handlePrevWork}
                            aria-label="Previous project"
                            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white transition hover:bg-white hover:text-[#0b1733]"
                          >
                            <ArrowLeft className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={handleNextWork}
                            aria-label="Next project"
                            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white transition hover:bg-white hover:text-[#0b1733]"
                          >
                            <ArrowRight className="h-4 w-4" />
                          </button>
                        </div>
                        <Link
                          href="/projects"
                          className="eyebrow underline decoration-white/40 underline-offset-4 hover:decoration-white"
                        >
                          Browse all ({publishedProjects.length}) →
                        </Link>
                      </div>
                    </div>
                  </div>

                  {/* Clickable Thumbnail Strip */}
                  <div className="mt-5 flex gap-2.5 overflow-x-auto pb-2">
                    {publishedProjects.map((proj, idx) => (
                      <button
                        key={proj.id}
                        type="button"
                        onClick={() => {
                          triggerSfx("click");
                          setWorkIndex(idx);
                        }}
                        className={`shrink-0 rounded-full border px-4 py-2 font-mono-label text-[11px] uppercase tracking-wider transition ${
                          idx === workIndex
                            ? "border-white bg-white text-[#0b1733] font-semibold"
                            : "border-white/25 bg-white/10 text-white/85 hover:bg-white/20"
                        }`}
                      >
                        {String(idx + 1).padStart(2, "0")} · {proj.title}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>
        );

      case "experience":
        return (
          <section
            key="experience"
            id="experience"
            className="relative overflow-hidden py-[var(--section-y)] text-white"
            style={{
              background: "linear-gradient(180deg, #12264b 0%, #0b1733 100%)",
            }}
          >
            {site.appearance.enableParticles && (
              <div className="pointer-events-none absolute inset-0 overflow-hidden">
                {STARS.slice(0, 18).map((st, idx) => (
                  <span
                    key={idx}
                    className="star"
                    style={{
                      top: st.top,
                      left: st.left,
                      width: st.size,
                      height: st.size,
                      animationDelay: st.delay,
                    }}
                  />
                ))}
              </div>
            )}

            <div className="site-container relative z-10">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <span className="eyebrow text-[var(--sun)]">
                    {sectionMeta("experience")?.eyebrow || "04 / 07 JOURNEY"}
                  </span>
                  <h2 className="section-heading mt-3 text-white">
                    {sectionMeta("experience")?.title || "How I got here"}
                  </h2>
                  <p className="mt-2 max-w-xl text-white/75">
                    {sectionMeta("experience")?.subtitle}
                  </p>
                </div>
                {site.appearance.showHandwrittenNotes && (
                  <span className="hand-note text-[#9fd3fa]">
                    {sectionMeta("experience")?.note || "every stop counts"}
                  </span>
                )}
              </div>

              {/* Dotted Flight Path Scrubber */}
              <div className="relative mt-12">
                <div className="relative flex items-center justify-between gap-2 overflow-x-auto pb-4">
                  <div className="pointer-events-none absolute left-4 right-4 top-5 border-t-2 border-dashed border-white/25" />
                  {timelineStops.map((stop, idx) => (
                    <button
                      key={stop.id}
                      type="button"
                      onClick={() => {
                        triggerSfx("click");
                        setActiveStop(idx);
                      }}
                      className="group relative z-10 flex shrink-0 flex-col items-center gap-2 px-3"
                    >
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-full border-2 font-mono-label text-xs font-bold transition ${
                          idx === activeStop
                            ? "border-[var(--sun)] bg-[var(--sun)] text-[#0b1733] scale-110"
                            : "border-white/35 bg-[#13264b] text-white/80 group-hover:border-white"
                        }`}
                      >
                        {idx === activeStop ? (
                          <PaperPlane size={22} rotate={8} />
                        ) : (
                          String(idx + 1).padStart(2, "0")
                        )}
                      </div>
                      <span className="max-w-[120px] truncate text-center font-mono-label text-[10px] uppercase tracking-wider text-white/75">
                        {stop.title}
                      </span>
                    </button>
                  ))}
                </div>

                {/* Active Stop Spotlight */}
                {timelineStops[activeStop] && (
                  <motion.div
                    key={timelineStops[activeStop].id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="mt-6 rounded-3xl border border-white/20 bg-white/8 p-7 backdrop-blur-lg md:p-10"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="eyebrow text-[var(--sun)]">
                        {timelineStops[activeStop].period}
                      </span>
                      <span className="rounded-full border border-white/25 px-3 py-1 font-mono-label text-[10px] uppercase tracking-wider">
                        {timelineStops[activeStop].badge}
                      </span>
                    </div>
                    <h3 className="font-display mt-3 text-3xl font-extrabold tracking-tight">
                      {timelineStops[activeStop].title}
                    </h3>
                    <p className="mt-1 text-lg text-[#9fd3fa]">
                      {timelineStops[activeStop].role}
                    </p>
                    <p className="mt-4 max-w-3xl text-white/85">
                      {timelineStops[activeStop].description}
                    </p>
                    {timelineStops[activeStop].meta && (
                      <p className="mt-4 text-sm font-medium text-[var(--sun)]">
                        ★ {timelineStops[activeStop].meta}
                      </p>
                    )}
                    <div className="mt-6 flex flex-wrap gap-2">
                      {timelineStops[activeStop].tags.map((t) => (
                        <span
                          key={t}
                          className="rounded-full bg-white/12 px-3 py-1 font-mono-label text-[10px] uppercase tracking-wider"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                )}

                <div className="mt-8 flex justify-end">
                  <Link href="/experience" className="btn-pill btn-glass">
                    View full timeline & credentials <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </section>
        );

      case "numbers":
        return (
          <section
            key="numbers"
            className="torn-edge-top relative py-[var(--section-y)]"
            style={{ background: "var(--bg-sunken)" }}
          >
            <div className="site-container">
              <div className="grid gap-12 lg:grid-cols-12">
                {/* Sticky Left Heading */}
                <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
                  <span className="eyebrow" style={{ color: "var(--brand-strong)" }}>
                    {sectionMeta("numbers")?.eyebrow || "AT A GLANCE"}
                  </span>
                  <h2 className="section-heading mt-3">
                    {sectionMeta("numbers")?.title || "What the work is built on."}
                  </h2>
                  <p className="mt-4 max-w-md" style={{ color: "var(--fg-muted)" }}>
                    {sectionMeta("numbers")?.subtitle}
                  </p>
                  {site.appearance.showHandwrittenNotes && (
                    <div className="mt-6 flex items-center gap-3">
                      <span className="hand-note -rotate-3">
                        {sectionMeta("numbers")?.note || "verified & dynamic"}
                      </span>
                      <svg width="42" height="24" viewBox="0 0 42 24" fill="none" aria-hidden="true">
                        <path
                          d="M2 18 C14 4, 28 4, 38 14 M32 15 L39 14 L36 7"
                          stroke="var(--brand-strong)"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  )}
                </div>

                {/* Perspective Tilted Card Tunnel */}
                <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
                  {snapshotCards.map((card, i) => {
                    const bg =
                      card.tone === "sky"
                        ? "var(--sky-100)"
                        : card.tone === "brand"
                          ? "var(--brand)"
                          : "var(--bg-raised)";
                    const fg =
                      card.tone === "brand"
                        ? "#ffffff"
                        : card.tone === "sky"
                          ? "#0b1733"
                          : "var(--fg)";

                    return (
                      <motion.div
                        key={card.num}
                        initial={{ opacity: 0, y: 24, rotateX: 8 }}
                        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.5, delay: i * 0.05 }}
                        whileHover={{ y: -5, rotate: i % 2 === 0 ? -0.6 : 0.6 }}
                        className="relative overflow-hidden rounded-3xl border p-6 shadow-md"
                        style={{
                          background: bg,
                          color: fg,
                          borderColor: "var(--border)",
                        }}
                      >
                        <span className="pointer-events-none absolute -right-2 -top-4 font-display text-7xl font-extrabold opacity-10">
                          {card.num}
                        </span>
                        <p className="eyebrow opacity-70">{card.tag}</p>
                        <p className="font-display mt-4 text-5xl font-extrabold tracking-tight">
                          {card.metric}
                        </p>
                        <p className="mt-2 font-display text-lg font-bold">{card.title}</p>
                        <p className="mt-1 text-xs opacity-75">{card.sub}</p>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>
        );

      case "skills":
        return (
          <section
            key="skills"
            id="skills"
            className="relative py-[var(--section-y)]"
            style={{ background: "var(--bg)" }}
          >
            <div className="site-container">
              <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <span className="eyebrow" style={{ color: "var(--brand-strong)" }}>
                    {sectionMeta("skills")?.eyebrow || "05 / 07 CAPABILITIES"}
                  </span>
                  <h2 className="section-heading mt-3 max-w-3xl">
                    {sectionMeta("skills")?.title}
                  </h2>
                  <p className="mt-2 max-w-2xl" style={{ color: "var(--fg-muted)" }}>
                    {sectionMeta("skills")?.subtitle}
                  </p>
                </div>
                <Link href="/skills" onClick={() => triggerSfx("click")} className="btn-pill btn-brand">
                  Explore all {stats.publishedSkills} skills <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <SkillsAnalyticsChart skills={site.skills} />
            </div>
          </section>
        );

      case "hire":
        return (
          <section
            key="hire"
            id="hire"
            className="relative py-[var(--section-y)]"
            style={{ background: "var(--bg-sunken)" }}
          >
            <div className="site-container">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <span className="eyebrow" style={{ color: "var(--brand-strong)" }}>
                    + {sectionMeta("hire")?.eyebrow || "06 / 07 FOCUS"}
                  </span>
                  <h2 className="section-heading mt-3">
                    {sectionMeta("hire")?.title || "What I love building."}
                  </h2>
                </div>
                {site.appearance.showHandwrittenNotes && (
                  <span className="hand-note -rotate-2">
                    {sectionMeta("hire")?.note || "yes, the one replying is really me"}
                  </span>
                )}
              </div>

              {/* Alternating 3-Card Focus Grid (sky / white / ink) */}
              <div className="mt-10 grid gap-6 md:grid-cols-3">
                {site.services.map((srv) => {
                  const isSky = srv.theme === "sky";
                  const isInk = srv.theme === "ink";
                  return (
                    <motion.div
                      key={srv.id}
                      whileHover={{ y: -6 }}
                      className="flex flex-col justify-between rounded-[2rem] border p-7 shadow-md"
                      style={{
                        background: isSky
                          ? "var(--sky-100)"
                          : isInk
                            ? "var(--ink-2)"
                            : "var(--bg-raised)",
                        color: isSky ? "#0b1733" : isInk ? "#fff9f1" : "var(--fg)",
                        borderColor: isInk ? "rgba(255,255,255,0.12)" : "var(--border)",
                      }}
                    >
                      <div>
                        <p className="eyebrow opacity-70">{srv.eyebrow}</p>
                        <h3 className="font-display mt-3 text-2xl font-extrabold tracking-tight">
                          {srv.title}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed opacity-80">
                          {srv.description}
                        </p>
                      </div>
                      <ul className="mt-6 space-y-2 border-t border-current/15 pt-4 text-sm">
                        {srv.deliverables.map((d) => (
                          <li key={d} className="flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand)]" />
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  );
                })}
              </div>

              {/* 3 Staggered Puffy Cloud Process Steps */}
              <div className="mt-20">
                <h3 className="section-heading text-center">
                  From raw <span style={{ color: "var(--brand)" }}>data</span> to shipped app.
                </h3>

                <div className="relative mt-12 grid gap-6 md:grid-cols-3">
                  <div className="pointer-events-none absolute left-16 right-16 top-1/2 hidden -translate-y-1/2 border-t-2 border-dashed opacity-30 md:block" style={{ borderColor: "var(--brand)" }} />
                  {site.processSteps.map((step, i) => (
                    <div
                      key={step.id}
                      className={`relative z-10 rounded-[2.5rem] border p-7 shadow-lg ${
                        i === 1 ? "md:translate-y-6" : ""
                      }`}
                      style={{
                        background: "var(--bg-raised)",
                        borderColor: "var(--border)",
                      }}
                    >
                      <span className="eyebrow" style={{ color: "var(--brand-strong)" }}>
                        {step.step}
                      </span>
                      <h4 className="font-display mt-2 text-xl font-extrabold tracking-tight">
                        {step.title}
                      </h4>
                      <p className="mt-2 text-sm" style={{ color: "var(--fg-muted)" }}>
                        {step.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        );

      case "contact":
        return (
          <section
            key="contact"
            id="contact"
            className="sky-band relative overflow-hidden pt-28 pb-16"
          >
            <div className="sky-noise" />
            {site.appearance.enableClouds && (
              <>
                <div className="cloud cloud-drift-2 -left-24 top-10 h-32 w-72 opacity-75" />
                <div className="cloud cloud-drift-1 -right-24 top-16 h-36 w-80 opacity-75" />
              </>
            )}

            <div className="site-container relative z-10 text-center text-white">
              <span className="eyebrow text-[var(--sun)]">
                {sectionMeta("contact")?.eyebrow || "07 / 07 CONTACT"}
              </span>
              <h2 className="display-hero mt-4 text-white">
                {sectionMeta("contact")?.title || "Let's build the next thing."}
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-base text-white/85 md:text-lg">
                {sectionMeta("contact")?.subtitle}
              </p>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
                <Link
                  href="/contact"
                  onClick={() => triggerSfx("click")}
                  className="btn-pill btn-light"
                >
                  <Mail className="h-4 w-4" /> Send a message
                </Link>

                {site.profile.email && (
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="btn-pill btn-glass"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-4 w-4" /> Copied email
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" /> Copy {site.profile.email}
                      </>
                    )}
                  </button>
                )}

                {site.profile.whatsapp && (
                  <a
                    href={`https://wa.me/${site.profile.whatsapp.replace(/\D/g, "")}`}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-pill btn-glass"
                  >
                    <MessageCircle className="h-4 w-4" /> WhatsApp <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}

                {site.profile.github && (
                  <a
                    href={site.profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-pill btn-glass"
                  >
                    GitHub <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          </section>
        );

      default:
        return null;
    }
  };

  return <>{orderedSections.map((sec) => renderSection(sec.key))}</>;
}
