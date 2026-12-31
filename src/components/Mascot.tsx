"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSite } from "./SiteContext";

const MESSAGES = [
  "Hi, I'm Radhe!",
  "Need a chart?",
  "Data → Insights",
  "Whoa, dizzy!",
  "Keep scrolling!",
];

export function Mascot({
  size = 44,
  variant = "sky",
  interactive = true,
  className = "",
}: {
  size?: number;
  variant?: "sky" | "cream" | "brand" | "footer";
  interactive?: boolean;
  className?: string;
}) {
  const { site, triggerSfx } = useSite();
  const [spinning, setSpinning] = useState(false);
  const [blinking, setBlinking] = useState(false);
  const [bubble, setBubble] = useState<string | null>(null);
  const [clickCount, setClickCount] = useState(0);

  const letter = (site.profile.mascotLetter || "r").slice(0, 1).toLowerCase();

  useEffect(() => {
    const id = setInterval(() => {
      setBlinking(true);
      setTimeout(() => setBlinking(false), 160);
    }, 3600 + Math.random() * 2000);
    return () => clearInterval(id);
  }, []);

  const handleClick = () => {
    if (!interactive) return;
    triggerSfx("click");
    setSpinning(true);
    const msg = MESSAGES[clickCount % MESSAGES.length];
    setClickCount((c) => c + 1);
    setBubble(msg);
    setTimeout(() => setSpinning(false), 680);
    setTimeout(() => setBubble(null), 1900);
  };

  const colors =
    variant === "sky"
      ? { bg: "#ffffff", fg: "#0b1733", eye: "#3f8fd6" }
      : variant === "brand"
        ? { bg: "#3f8fd6", fg: "#ffffff", eye: "#ffda3f" }
        : variant === "footer"
          ? { bg: "#ffffff", fg: "#0b1733", eye: "#2b6cb0" }
          : { bg: "var(--fg)", fg: "var(--bg)", eye: "var(--sun)" };

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${className}`}
      style={{ width: size, height: size }}
    >
      <AnimatePresence>
        {bubble && (
          <motion.div
            initial={{ opacity: 0, x: -6, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 6, scale: 0.9 }}
            className="pointer-events-none absolute left-full top-1/2 z-30 ml-2.5 -translate-y-1/2 whitespace-nowrap rounded-full bg-white px-3 py-1 font-mono-label text-[10px] font-semibold tracking-wider text-[#0b1733] shadow-lg"
          >
            {bubble}
          </motion.div>
        )}
      </AnimatePresence>
      <motion.button
        type="button"
        onClick={handleClick}
        aria-label={`${site.profile.brand} mascot`}
        animate={spinning ? { rotateY: 360, scale: [1, 1.15, 1] } : { rotateY: 0 }}
        transition={{ duration: 0.65, ease: "easeInOut" }}
        whileHover={interactive ? { scale: 1.08, rotate: -6 } : undefined}
        whileTap={interactive ? { scale: 0.94 } : undefined}
        className="relative flex h-full w-full items-center justify-center rounded-full shadow-md"
        style={{ background: colors.bg, color: colors.fg }}
      >
        <span
          className="font-display font-extrabold leading-none"
          style={{ fontSize: size * 0.62, transform: "translateY(-1px)" }}
        >
          {letter}
        </span>
        {/* Blinking playful eyes */}
        <span
          className="pointer-events-none absolute flex items-center justify-center gap-[3px]"
          style={{ top: size * 0.16, right: size * 0.16 }}
        >
          {[0, 1].map((i) => (
            <span
              key={i}
              className="rounded-full transition-transform duration-100"
              style={{
                width: Math.max(4, size * 0.11),
                height: Math.max(4, size * 0.11),
                background: colors.eye,
                transform: blinking ? "scaleY(0.15)" : "scaleY(1)",
              }}
            />
          ))}
        </span>
      </motion.button>
    </div>
  );
}

export function PaperPlane({
  size = 44,
  className = "",
  rotate = -12,
}: {
  size?: number;
  className?: string;
  rotate?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      style={{ transform: `rotate(${rotate}deg)` }}
      aria-hidden="true"
    >
      <path
        d="M58 8L6 29l20 7L58 8z"
        fill="#FFFFFF"
        stroke="#0B1733"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M58 8L26 36l4 18 10-12 18-34z"
        fill="#DCEEFF"
        stroke="#0B1733"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M26 36l14 6"
        stroke="#2B6CB0"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
