"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import Lenis from "lenis";
import { playSfx, startAmbientMusic, stopAmbientMusic } from "@/lib/audio";
import type { SiteData } from "@/lib/types";

export type PublicSiteData = Omit<SiteData, "messages">;

interface SiteContextValue {
  site: PublicSiteData;
  theme: "light" | "dark";
  toggleTheme: () => void;
  setTheme: (next: "light" | "dark") => void;
  soundsOn: boolean;
  toggleSounds: () => void;
  musicOn: boolean;
  toggleMusic: () => void;
  triggerSfx: (kind?: "click" | "hover" | "success" | "whoosh") => void;
  activeSection: { index: number; total: number; label: string };
  setActiveSection: (s: { index: number; total: number; label: string }) => void;
  scrollProgress: number;
}

const SiteContext = createContext<SiteContextValue | null>(null);

export function useSite(): SiteContextValue {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error("useSite must be used inside SiteProvider");
  return ctx;
}

export function SiteProvider({
  initialData,
  children,
}: {
  initialData: PublicSiteData;
  children: React.ReactNode;
}) {
  const [site] = useState<PublicSiteData>(initialData);
  const [theme, setThemeState] = useState<"light" | "dark">(
    initialData.appearance.defaultTheme || "light",
  );
  const [soundsOn, setSoundsOn] = useState(initialData.appearance.enableSounds);
  const [musicOn, setMusicOn] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState({
    index: 1,
    total: 7,
    label: "HOME",
  });

  // Load saved user theme preference on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem("radhe-theme") as "light" | "dark" | null;
      if (saved === "light" || saved === "dark") {
        setThemeState(saved);
      }
      const savedSfx = localStorage.getItem("radhe-sfx");
      if (savedSfx === "0") setSoundsOn(false);
    } catch {
      // ignore storage errors
    }
  }, []);

  // Apply theme & admin appearance tokens to :root
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-theme", theme);
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }

    const a = site.appearance;
    if (theme === "light") {
      root.style.setProperty("--brand", a.accentLight);
      root.style.setProperty("--brand-strong", a.accentStrong);
      root.style.setProperty("--hero-from", a.heroFrom);
      root.style.setProperty("--hero-mid", a.heroMid);
      root.style.setProperty("--hero-to", a.heroTo);
    } else {
      root.style.setProperty("--brand", a.accentDark);
      root.style.setProperty("--brand-strong", a.accentDark);
      root.style.setProperty("--hero-from", "#1c3868");
      root.style.setProperty("--hero-mid", "#13264b");
      root.style.setProperty("--hero-to", "#0b1733");
    }
    root.style.setProperty("--sun", a.sunColor);

    if (a.enableCustomCursor) {
      document.body.classList.add("custom-cursor");
    } else {
      document.body.classList.remove("custom-cursor");
    }
  }, [theme, site.appearance]);

  // Lenis smooth scroll & page scroll progress
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    const onScroll = () => {
      const max = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1,
      );
      const progress = Math.min(Math.max(window.scrollY / max, 0), 1);
      setScrollProgress(progress);
      document.documentElement.style.setProperty("--page", progress.toFixed(4));
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      lenis.destroy();
    };
  }, []);

  // Privacy-friendly visit tracking (once per browser session, never on /admin)
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.location.pathname.startsWith("/admin")) return;
    if (!site.settings.analyticsEnabled) return;
    try {
      if (sessionStorage.getItem("radhe-visit-counted")) return;
      sessionStorage.setItem("radhe-visit-counted", "1");
      fetch("/api/public/visit", { method: "POST" }).catch(() => {});
    } catch {
      // ignore
    }
  }, [site.settings.analyticsEnabled]);

  const setTheme = useCallback((next: "light" | "dark") => {
    setThemeState(next);
    try {
      localStorage.setItem("radhe-theme", next);
    } catch {
      // ignore
    }
  }, []);

  const triggerSfx = useCallback(
    (kind: "click" | "hover" | "success" | "whoosh" = "click") => {
      if (soundsOn) playSfx(kind);
    },
    [soundsOn],
  );

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const next = prev === "light" ? "dark" : "light";
      try {
        localStorage.setItem("radhe-theme", next);
      } catch {
        // ignore
      }
      return next;
    });
    if (soundsOn) playSfx("whoosh");
  }, [soundsOn]);

  const toggleSounds = useCallback(() => {
    setSoundsOn((prev) => {
      const next = !prev;
      try {
        localStorage.setItem("radhe-sfx", next ? "1" : "0");
      } catch {
        // ignore
      }
      if (next) playSfx("click");
      return next;
    });
  }, []);

  const toggleMusic = useCallback(() => {
    setMusicOn((prev) => {
      const next = !prev;
      if (next) {
        startAmbientMusic();
      } else {
        stopAmbientMusic();
      }
      return next;
    });
  }, []);

  useEffect(() => {
    return () => {
      stopAmbientMusic();
    };
  }, []);

  return (
    <SiteContext.Provider
      value={{
        site,
        theme,
        toggleTheme,
        setTheme,
        soundsOn,
        toggleSounds,
        musicOn,
        toggleMusic,
        triggerSfx,
        activeSection,
        setActiveSection,
        scrollProgress,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
}
