"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import PageShell from "@/components/ui/PageShell";
import { Reveal } from "@/components/ui/MotionPrimitives";

const FAQ_ITEMS = [
  {
    q: "How does the AI matching work?",
    a: "Our AI analyzes your lifestyle, living situation, and preferences, then compares them against the traits and needs of available pets to find your perfect companion.",
  },
  {
    q: "What is the adoption fee?",
    a: "Adoption fees vary by pet and cover vaccinations, spaying/neutering, and a microchip. The specific fee is listed on each pet's profile.",
  },
  {
    q: "Can I return a pet if it's not a good fit?",
    a: "Yes, we have a return policy. However, we encourage working with our behaviorists first to resolve any transition issues. Our AI matching helps minimize mismatched adoptions.",
  },
  {
    q: "Do you adopt out-of-state?",
    a: "Currently, we only facilitate adoptions within a 100-mile radius of our partner shelters to ensure we can provide proper post-adoption support.",
  },
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <PageShell variant="editorial" mainClassName="py-14 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <Reveal className="mb-10 text-center">
          <div className="mb-3 text-4xl">🐾</div>
          <h1 className="text-fluid-heading mb-3">Help &amp; FAQ</h1>
          <p className="text-fluid-subheading">
            Everything you need to know about matching, fees, and adoption
          </p>
        </Reveal>

        <div className="space-y-4">
          {FAQ_ITEMS.map((item, idx) => (
            <Reveal key={item.q} delay={idx * 0.05}>
              <div className="editorial-card overflow-hidden">
                <button
                  onClick={() =>
                    setOpenIndex(openIndex === idx ? null : idx)
                  }
                  className="flex w-full items-center justify-between px-6 py-5 text-left transition-colors hover:bg-slate-50"
                >
                  <span className="pr-4 text-lg font-semibold text-slate-900">
                    {item.q}
                  </span>
                  <svg
                    className={`h-5 w-5 shrink-0 text-slate-400 transition-transform duration-200 ${
                      openIndex === idx ? "rotate-180 text-teal-600" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
                <AnimatePresence initial={false}>
                  {openIndex === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22 }}
                      className="overflow-hidden"
                    >
                      <p className="border-t border-slate-100 px-6 py-4 text-sm leading-relaxed text-slate-600">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </PageShell>
  );
}
