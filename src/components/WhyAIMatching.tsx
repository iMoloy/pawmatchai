"use client";

import React from "react";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "./ui/MotionPrimitives";

const features = [
  {
    id: 1,
    title: "Smart Matching",
    description:
      "Our AI analyzes your lifestyle and preferences to suggest compatible pets",
    icon: "🧠",
  },
  {
    id: 2,
    title: "Personality Analysis",
    description:
      "We consider behavioral traits and energy levels to ensure perfect harmony",
    icon: "🎭",
  },
  {
    id: 3,
    title: "Instant Recommendations",
    description:
      "Get personalized, ranked matches in seconds with custom AI explanations",
    icon: "⚡",
  },
  {
    id: 4,
    title: "Proven Success",
    description:
      "98% of our AI recommendation matches lead to happy long-term adoptions",
    icon: "🏆",
  },
];

export default function WhyAIMatching() {
  return (
    <section className="relative bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-12 text-center">
          <span className="mb-3 inline-block rounded-full border border-teal-200/80 bg-teal-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-teal-800">
            Why PawMatchAI
          </span>
          <h2 className="text-fluid-heading mb-3">Why AI Matching?</h2>
          <p className="mx-auto max-w-2xl text-fluid-subheading">
            Our intelligent system ensures better matches for happier families
          </p>
        </Reveal>

        <StaggerContainer className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <StaggerItem key={feature.id}>
              <div className="editorial-card group flex h-full flex-col p-7 text-center">
                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-50 shadow-inner transition-transform duration-300 group-hover:scale-105">
                  <span className="text-3xl">{feature.icon}</span>
                </div>
                <h3 className="mb-2 text-xl font-bold text-slate-800">
                  {feature.title}
                </h3>
                <p className="text-xs leading-relaxed text-slate-500">
                  {feature.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
