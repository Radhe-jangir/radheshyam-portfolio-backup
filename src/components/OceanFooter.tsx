"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mascot, PaperPlane } from "./Mascot";
import { useSite } from "./SiteContext";

export function OceanFooter() {
  const pathname = usePathname();
  const { site, triggerSfx } = useSite();
  const [localTime, setLocalTime] = useState("");

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: site.profile.timezone || "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(new Date());
        setLocalTime(formatted);
      } catch {
        setLocalTime(new Date().toLocaleTimeString());
      }
    };
    updateClock();
    const id = setInterval(updateClock, 30000);
    return () => clearInterval(id);
  }, [site.profile.timezone]);

  if (pathname?.startsWith("/admin")) return null;

  const brandWord = site.profile.brand.toLowerCase();
  const restWord = brandWord.slice(1);
  const visibleFooterLinks = site.footerLinks.filter((l) => l.visible);

  return (
    <footer className="relative overflow-hidden text-white">
      {/* Multi-layered Animated Ocean Wave Band */}
      <div className="relative h-28 w-full overflow-hidden bg-[var(--hero-to)] md:h-36">
        {/* Back Wave */}
        <div className="ocean-wave-track-slow absolute bottom-6 left-0 h-20 opacity-55">
          {[0, 1].map((i) => (
            <svg
              key={i}
              viewBox="0 0 1200 100"
              preserveAspectRatio="none"
              className="h-full w-1/2"
            >
              <path
                d="M0 45 C150 10, 300 80, 450 45 C600 10, 750 80, 900 45 C1050 10, 1150 60, 1200 45 L1200 100 L0 100 Z"
                fill="var(--sea-top)"
              />
            </svg>
          ))}
        </div>

        {/* Mid Wave */}
        <div className="ocean-wave-track absolute bottom-2 left-0 h-20 opacity-85">
          {[0, 1].map((i) => (
            <svg
              key={i}
              viewBox="0 0 1200 100"
              preserveAspectRatio="none"
              className="h-full w-1/2"
            >
              <path
                d="M0 50 C180 85, 360 15, 600 50 C840 85, 1020 15, 1200 50 L1200 100 L0 100 Z"
                fill="var(--sea-mid)"
              />
            </svg>
          ))}
        </div>

        {/* Front Wave */}
        <div className="ocean-wave-track-slow absolute -bottom-1 left-0 h-16">
          {[0, 1].map((i) => (
            <svg
              key={i}
              viewBox="0 0 1200 100"
              preserveAspectRatio="none"
              className="h-full w-1/2"
            >
              <path
                d="M0 40 C200 5, 400 75, 600 40 C800 5, 1000 75, 1200 40 L1200 100 L0 100 Z"
                fill="var(--sea-deep)"
              />
            </svg>
          ))}
        </div>
      </div>

      {/* Deep Sea Giant Wordmark & Footer Meta */}
      <div
        className="relative pb-24 pt-12 md:pb-12 md:pt-16"
        style={{
          background: "linear-gradient(180deg, var(--sea-deep) 0%, var(--sea-floor) 100%)",
        }}
      >
        <div className="site-container">
          <div className="relative flex items-center justify-center py-8 md:py-14">
            <div className="relative inline-flex items-center gap-1 md:gap-2">
              <div className="hidden sm:block">
                <Mascot size={112} variant="footer" />
              </div>
              <div className="block sm:hidden">
                <Mascot size={62} variant="footer" />
              </div>
              <span className="font-display text-[clamp(4rem,16vw,13rem)] font-extrabold leading-none tracking-[-0.05em] text-white">
                {restWord || "adhe"}
              </span>
              <PaperPlane
                size={52}
                rotate={-18}
                className="pointer-events-none absolute -top-6 right-2 hidden md:block"
              />
            </div>
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-6 border-t border-white/15 pt-8 md:flex-row md:items-center">
            <div className="space-y-1">
              <p className="text-sm text-white/85">
                © {new Date().getFullYear()} {site.profile.fullName} ({site.profile.brandHandle})
              </p>
              <p className="font-mono-label text-[11px] uppercase tracking-[0.14em] text-white/60">
                Local time ({site.profile.location}): {localTime || "—"} · IST (UTC+5:30)
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-white/80">
              {visibleFooterLinks.map((link) => (
                <Link
                  key={link.id}
                  href={link.href}
                  onClick={() => triggerSfx("click")}
                  className="transition hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
              {site.profile.github && (
                <a
                  href={site.profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-white"
                >
                  GitHub ↗
                </a>
              )}
              {site.profile.linkedin && (
                <a
                  href={site.profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-white"
                >
                  LinkedIn ↗
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
