"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { AmbientBackground, SectionWave } from "./ui/AmbientBackground";

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function Hero() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    router.push(
      trimmed ? `/explore?search=${encodeURIComponent(trimmed)}` : "/explore"
    );
  };

  return (
    <section className="relative overflow-hidden pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28">
      <AmbientBackground variant="hero" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Content */}
          <div className="space-y-7 lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
              className="inline-flex items-center gap-2 rounded-full border border-teal-200/80 bg-white/90 px-4 py-1.5 text-xs font-semibold tracking-wide text-teal-800 shadow-2xs backdrop-blur-sm"
            >
              <span>✨</span>
              <span>Intelligent Lifestyle Pet Matching</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: EDITORIAL_EASE }}
              className="space-y-4"
            >
              <h1 className="font-display text-[2.45rem] font-semibold leading-[1.08] tracking-tight text-slate-900 sm:text-5xl lg:text-[3.5rem]">
                Find Your Perfect{" "}
                <span className="relative inline-block italic text-teal-700">
                  Pet Match
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 220 14"
                    fill="none"
                    className="absolute -bottom-1.5 left-0 w-full"
                  >
                    <path
                      d="M3 10.5C58 3.5 148 2 217 9.5"
                      stroke="#FF6A52"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeOpacity="0.7"
                    />
                  </svg>
                </span>{" "}
                with AI
              </h1>
              <p className="max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                Discover your ideal companion through our intelligent matching
                system. Browse thousands of pets waiting for their forever
                homes.
              </p>
            </motion.div>

            {/* Search Bar */}
            <motion.form
              onSubmit={handleSearch}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: EDITORIAL_EASE }}
              className="relative max-w-md"
            >
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by breed, location, or name..."
                className="w-full rounded-full border border-slate-300 bg-white/95 px-6 py-4 pr-14 text-sm text-slate-900 shadow-md shadow-teal-900/5 transition-all focus:border-teal-500 focus:outline-none focus:ring-4 focus:ring-teal-500/15"
              />
              <button
                type="submit"
                aria-label="Search pets"
                className="btn-gradient absolute right-2 top-1/2 -translate-y-1/2 p-2.5"
              >
                <span className="px-1 text-lg leading-none">🔍</span>
              </button>
            </motion.form>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: EDITORIAL_EASE }}
              className="flex flex-col gap-4 pt-1 sm:flex-row"
            >
              <Link
                href="/ai-match"
                className="btn-gradient px-8 py-4 text-center text-sm font-semibold shadow-lg hover:shadow-xl"
              >
                Find My Match with AI
              </Link>
              <Link
                href="/explore"
                className="btn-coral px-8 py-4 text-center text-sm font-semibold shadow-sm"
              >
                Explore Pets
              </Link>
            </motion.div>
          </div>

          {/* Right Image Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.15, ease: EDITORIAL_EASE }}
            className="relative lg:col-span-6"
          >
            <div
              aria-hidden="true"
              className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-linear-to-tr from-teal-200/45 via-slate-100 to-coral-200/40 blur-2xl"
            />

            <div className="relative overflow-hidden rounded-3xl border border-white/80 bg-white p-2.5 shadow-2xl shadow-teal-950/10">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
                <img
                  src="https://images.unsplash.com/photo-1450778869180-41d0601e046e?auto=format&fit=crop&q=85&w=1200"
                  alt="Happy dog looking out"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-103"
                />
                <div className="absolute inset-0 bg-linear-to-t from-slate-900/45 via-transparent to-transparent" />

                {/* Floating Match Preview Card */}
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{
                    duration: 4.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 rounded-2xl border border-white/50 bg-white/92 p-3.5 shadow-lg backdrop-blur-md sm:right-auto sm:min-w-[285px]"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-xl shadow-inner">
                      ✨
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-teal-700">
                        AI Compatibility
                      </p>
                      <p className="text-sm font-bold text-slate-800">
                        Apartment &amp; Family Friendly
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full bg-teal-100 px-3 py-1 font-mono text-xs font-bold text-teal-800">
                    98%
                  </span>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Organic Wave Transition */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <SectionWave fillClass="fill-white" />
      </div>
    </section>
  );
}
