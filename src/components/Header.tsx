"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Cpu,
  Home,
  LayoutGrid,
  Mail,
  Moon,
  Music,
  Sun,
  User,
  Volume2,
  VolumeX,
} from "lucide-react";
import { Mascot } from "./Mascot";
import { useSite } from "./SiteContext";

export function Header() {
  const pathname = usePathname();
  const {
    site,
    theme,
    toggleTheme,
    soundsOn,
    toggleSounds,
    musicOn,
    toggleMusic,
    triggerSfx,
    activeSection,
    scrollProgress,
  } = useSite();
  const [scrolled, setScrolled] = useState(false);

  const isHome = pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 90);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (pathname?.startsWith("/admin")) return null;

  const visibleNav = site.navigation.filter((n) => n.visible);
  const compactMode = scrolled && isHome;

  const mobileTabs = [
    { href: "/", label: "Home", icon: Home },
    { href: "/about", label: "About", icon: User },
    { href: "/experience", label: "Journey", icon: Briefcase },
    { href: "/skills", label: "Skills", icon: Cpu },
    { href: "/certifications", label: "Certs", icon: Award },
  ];

  return (
    <>
      {/* Desktop & Top Utility Header */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-7 md:pt-5">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-3">
          {/* Top-left mascot badge */}
          <div className="pointer-events-auto flex items-center gap-2.5">
            <Link
              href="/"
              onClick={() => triggerSfx("click")}
              className={`group flex items-center gap-2.5 rounded-full p-1 pr-3.5 transition-all duration-300 ${
                scrolled || !isHome
                  ? "nav-glass-scrolled"
                  : "bg-white/15 border border-white/30 backdrop-blur-md text-white"
              }`}
            >
              <Mascot size={36} variant={scrolled || !isHome ? "brand" : "sky"} interactive={false} />
              <div className="flex flex-col leading-none">
                <span className="font-display text-sm font-extrabold tracking-tight">
                  {site.profile.brand.toLowerCase()}
                </span>
                <span className="font-mono-label text-[9px] uppercase tracking-[0.16em] opacity-75">
                  {site.profile.brandHandle}
                </span>
              </div>
            </Link>
          </div>

          {/* Center Morphing Floating Glass Pill (Desktop) */}
          <nav
            aria-label="Primary Navigation"
            className={`pointer-events-auto relative hidden h-14 items-center overflow-hidden rounded-full px-2 transition-all duration-300 md:flex ${
              scrolled || !isHome ? "nav-glass-scrolled" : "nav-glass-top"
            }`}
          >
            <AnimatePresence mode="wait">
              {compactMode ? (
                <motion.div
                  key="tracker"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  className="flex items-center gap-4 px-4"
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full shadow-sm"
                    style={{
                      background: "var(--sun)",
                      boxShadow: "0 0 10px var(--sun)",
                    }}
                  />
                  <span className="eyebrow font-semibold">
                    {String(activeSection.index).padStart(2, "0")} /{" "}
                    {String(activeSection.total).padStart(2, "0")} — {activeSection.label}
                  </span>
                  <div className="h-4 w-px bg-current opacity-20" />
                  <Link
                    href="/projects"
                    onClick={() => triggerSfx("click")}
                    className="eyebrow opacity-80 transition hover:opacity-100"
                  >
                    Projects
                  </Link>
                  <Link
                    href="/contact"
                    onClick={() => triggerSfx("click")}
                    className="inline-flex shrink-0 whitespace-nowrap items-center gap-1 rounded-full px-3.5 py-1.5 font-mono-label text-[11px] font-semibold uppercase tracking-wider text-white transition hover:opacity-90"
                    style={{ background: "var(--brand)" }}
                  >
                    Let&apos;s talk <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                  </Link>
                </motion.div>
              ) : (
                <motion.div
                  key="links"
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.22 }}
                  className="flex items-center gap-1"
                >
                  {visibleNav.map((item) => {
                    const active = pathname === item.href || pathname?.startsWith(`${item.href}/`);
                    return (
                      <Link
                        key={item.id}
                        href={item.href}
                        onClick={() => triggerSfx("click")}
                        className={`rounded-full px-3.5 py-2 text-[13px] font-medium transition ${
                          active
                            ? scrolled || !isHome
                              ? "bg-[var(--brand)] text-white"
                              : "bg-white text-[#0b1733]"
                            : "hover:bg-white/15"
                        }`}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                  <Link
                    href="/contact"
                    onClick={() => triggerSfx("click")}
                    className={`ml-1 inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-full px-4 py-2 font-mono-label text-[11px] font-semibold uppercase tracking-wider transition hover:scale-[1.02] ${
                      scrolled || !isHome
                        ? "bg-[var(--brand)] text-white"
                        : "bg-white text-[#0b1733]"
                    }`}
                  >
                    Let&apos;s talk <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Bottom Blue Scroll Progress Bar */}
            {(scrolled || !isHome) && (
              <div className="absolute inset-x-0 bottom-0 h-[2.5px] bg-transparent">
                <div
                  className="h-full origin-left transition-transform duration-100"
                  style={{
                    background: "var(--brand)",
                    transform: `scaleX(${scrollProgress})`,
                  }}
                />
              </div>
            )}
          </nav>

          {/* Right Utility Controls (SFX, Music, Theme) */}
          <div className="pointer-events-auto flex items-center gap-2">
            {site.appearance.enableSounds && (
              <button
                type="button"
                onClick={toggleSounds}
                aria-label={soundsOn ? "Mute UI sounds" : "Enable UI sounds"}
                title={soundsOn ? "Sounds on" : "Sounds off"}
                className={`flex h-10 w-10 items-center justify-center rounded-full transition hover:scale-105 ${
                  scrolled || !isHome ? "nav-glass-scrolled" : "nav-glass-top"
                }`}
              >
                {soundsOn ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4 opacity-60" />}
              </button>
            )}
            {site.appearance.enableMusic && (
              <button
                type="button"
                onClick={toggleMusic}
                aria-label={musicOn ? "Stop ambient audio" : "Play ambient audio"}
                title={musicOn ? "Ambient audio playing" : "Play ambient audio"}
                className={`flex h-10 w-10 items-center justify-center rounded-full transition hover:scale-105 ${
                  scrolled || !isHome ? "nav-glass-scrolled" : "nav-glass-top"
                } ${musicOn ? "ring-2 ring-[var(--sun)]" : ""}`}
              >
                <Music className={`h-4 w-4 ${musicOn ? "text-[var(--sun)]" : ""}`} />
              </button>
            )}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle light and dark theme"
              title={theme === "dark" ? "Switch to Sky Light mode" : "Switch to Starry Night mode"}
              className={`flex h-10 w-10 items-center justify-center rounded-full transition hover:scale-105 ${
                scrolled || !isHome ? "nav-glass-scrolled" : "nav-glass-top"
              }`}
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4 text-[var(--sun)]" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Floating Bottom Dock */}
      <div className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex items-center justify-center gap-2 px-3 md:hidden">
        <Link
          href="/projects"
          onClick={() => triggerSfx("click")}
          aria-label="Projects"
          className="pointer-events-auto flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-[#0b1733]/85 text-white shadow-lg backdrop-blur-xl"
        >
          <LayoutGrid className="h-5 w-5" />
        </Link>

        <nav className="pointer-events-auto flex h-12 items-center gap-1 rounded-full border border-white/25 bg-[#0b1733]/85 px-2 text-white shadow-lg backdrop-blur-xl">
          {mobileTabs.map((tab) => {
            const Icon = tab.icon;
            const active =
              tab.href === "/" ? pathname === "/" : pathname?.startsWith(tab.href);
            return (
              <Link
                key={tab.href}
                href={tab.href}
                onClick={() => triggerSfx("click")}
                className={`flex h-9 items-center gap-1.5 rounded-full px-2.5 text-xs font-medium transition ${
                  active ? "bg-white text-[#0b1733] px-3.5" : "text-white/80"
                }`}
              >
                <Icon className="h-4 w-4" />
                {active && <span>{tab.label}</span>}
              </Link>
            );
          })}
        </nav>

        <Link
          href="/contact"
          onClick={() => triggerSfx("click")}
          aria-label="Contact"
          className="pointer-events-auto flex h-12 w-12 items-center justify-center rounded-full text-white shadow-lg"
          style={{ background: "var(--brand)" }}
        >
          <Mail className="h-5 w-5" />
        </Link>
      </div>
    </>
  );
}
