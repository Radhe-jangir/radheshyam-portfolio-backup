"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSite } from "./SiteContext";

export function IntroLoader() {
  const { site } = useSite();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!site.appearance.enableIntroLoader) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    try {
      if (sessionStorage.getItem("radhe-intro-seen")) return;
      sessionStorage.setItem("radhe-intro-seen", "1");
    } catch {
      return;
    }

    setVisible(true);
    const t = setTimeout(() => setVisible(false), 1850);
    return () => clearTimeout(t);
  }, [site.appearance.enableIntroLoader]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ y: "-100%", transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center"
          style={{ background: "var(--bg)" }}
          aria-hidden="true"
        >
          <svg
            width="280"
            height="100"
            viewBox="0 0 280 100"
            fill="none"
            className="overflow-visible"
          >
            <motion.path
              d="M28 74 C36 22, 62 12, 68 38 C72 56, 46 58, 36 52 L66 76 C78 52, 92 42, 102 68 C108 50, 126 42, 134 66 C140 24, 148 16, 152 72 C164 46, 184 44, 194 68 C210 56, 232 48, 252 60"
              stroke="var(--brand)"
              strokeWidth="5.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
            />
          </svg>
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.45 }}
            className="eyebrow mt-2"
            style={{ color: "var(--fg-muted)" }}
          >
            {site.profile.brandHandle} · DATA / AI / FULL-STACK
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
