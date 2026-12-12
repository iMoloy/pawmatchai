"use client";

import React from "react";
import { motion } from "framer-motion";

export type BackgroundVariant = "hero" | "editorial" | "warm" | "subtle";

interface AmbientBackgroundProps {
  variant?: BackgroundVariant;
  className?: string;
}

const VARIANT_CLASSES: Record<BackgroundVariant, string> = {
  hero: "bg-linear-to-br from-teal-50 via-white to-slate-100",
  editorial: "bg-linear-to-br from-teal-50/90 via-slate-50 to-slate-100",
  warm: "bg-linear-to-br from-teal-50/70 via-white to-coral-50/40",
  subtle: "bg-slate-50",
};

export function AmbientBackground({
  variant = "editorial",
  className = "",
}: AmbientBackgroundProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${VARIANT_CLASSES[variant]} ${className}`}
    >
      {/* Organic Soft Aura Wash — Top Right Teal */}
      <motion.div
        animate={{
          scale: [1, 1.07, 1],
          x: [0, 14, 0],
          y: [0, -10, 0],
        }}
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -top-36 -right-28 h-[520px] w-[520px] rounded-full opacity-60 blur-[105px]"
        style={{
          background:
            "radial-gradient(circle at center, rgba(20, 184, 166, 0.25) 0%, rgba(15, 118, 110, 0.08) 55%, transparent 78%)",
        }}
      />

      {/* Organic Soft Aura Wash — Bottom Left Coral (#ff6a52) */}
      <motion.div
        animate={{
          scale: [1, 1.09, 1],
          x: [0, -16, 0],
          y: [0, 12, 0],
        }}
        transition={{
          duration: 19,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1.5,
        }}
        className="absolute -bottom-40 -left-28 h-[500px] w-[500px] rounded-full opacity-45 blur-[110px]"
        style={{
          background:
            "radial-gradient(circle at center, rgba(255, 106, 82, 0.22) 0%, rgba(255, 106, 82, 0.06) 55%, transparent 80%)",
        }}
      />

      {/* Bespoke Organic SVG Contour Ribbons (Teal + Coral, no grid/mesh) */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.4]"
        preserveAspectRatio="none"
        viewBox="0 0 1440 900"
        fill="none"
      >
        <path
          d="M-120 260C180 140 460 360 790 230C1080 116 1270 190 1560 95"
          stroke="url(#ribbonTeal)"
          strokeWidth="1.5"
        />
        <path
          d="M-90 680C240 580 510 770 860 640C1150 532 1320 620 1540 540"
          stroke="url(#ribbonCoral)"
          strokeWidth="1.25"
        />
        <defs>
          <linearGradient
            id="ribbonTeal"
            x1="0"
            y1="0"
            x2="1440"
            y2="0"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#0F766E" stopOpacity="0" />
            <stop offset="0.35" stopColor="#0F766E" stopOpacity="0.18" />
            <stop offset="0.7" stopColor="#14B8A6" stopOpacity="0.14" />
            <stop offset="1" stopColor="#0F766E" stopOpacity="0" />
          </linearGradient>
          <linearGradient
            id="ribbonCoral"
            x1="0"
            y1="0"
            x2="1440"
            y2="0"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#FF6A52" stopOpacity="0" />
            <stop offset="0.4" stopColor="#FF6A52" stopOpacity="0.18" />
            <stop offset="0.75" stopColor="#FF6A52" stopOpacity="0.1" />
            <stop offset="1" stopColor="#FF6A52" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      {/* Subtle Corner Organic Paw Silhouette Watermark */}
      {variant === "hero" && (
        <svg
          className="absolute right-[7%] top-[14%] h-44 w-44 rotate-12 text-teal-700 opacity-[0.04]"
          viewBox="0 0 120 120"
          fill="currentColor"
        >
          <ellipse cx="32" cy="38" rx="10" ry="13" transform="rotate(-18 32 38)" />
          <ellipse cx="56" cy="26" rx="10" ry="14" transform="rotate(-5 56 26)" />
          <ellipse cx="80" cy="32" rx="10" ry="13" transform="rotate(14 80 32)" />
          <ellipse cx="96" cy="54" rx="9" ry="12" transform="rotate(28 96 54)" />
          <path d="M58 52c-16 0-29 14-29 29 0 11 9 18 19 18 5 0 9-2 13-2s8 2 13 2c10 0 18-7 18-18 0-15-17-29-34-29z" />
        </svg>
      )}
    </div>
  );
}

interface SectionWaveProps {
  fillClass?: string;
  flip?: boolean;
  className?: string;
}

export function SectionWave({
  fillClass = "fill-white",
  flip = false,
  className = "",
}: SectionWaveProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none w-full overflow-hidden leading-none ${
        flip ? "rotate-180" : ""
      } ${className}`}
    >
      <svg
        viewBox="0 0 1440 72"
        fill="none"
        preserveAspectRatio="none"
        className="relative block h-10 w-full sm:h-14"
      >
        <path
          d="M0,36 C280,76 520,2 840,34 C1120,62 1280,18 1440,32 L1440,72 L0,72 Z"
          className={fillClass}
        />
      </svg>
    </div>
  );
}
