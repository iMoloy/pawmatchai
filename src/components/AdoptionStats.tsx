"use client";

import React from "react";
import { AmbientBackground } from "./ui/AmbientBackground";
import {
  AnimatedCounter,
  StaggerContainer,
  StaggerItem,
} from "./ui/MotionPrimitives";

const stats = [
  {
    id: 1,
    target: 12500,
    suffix: "+",
    label: "Pets Adopted",
    icon: "❤️",
  },
  {
    id: 2,
    target: 3200,
    suffix: "+",
    label: "Active Listings",
    icon: "📋",
  },
  {
    id: 3,
    target: 24,
    suffix: " hrs",
    label: "Avg. Match Time",
    icon: "⏱️",
  },
  {
    id: 4,
    target: 98,
    suffix: "%",
    label: "Success Rate",
    icon: "⭐",
  },
];

export default function AdoptionStats() {
  return (
    <section className="relative overflow-hidden border-y border-slate-200 py-14 sm:py-16">
      <AmbientBackground variant="editorial" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <StaggerContainer className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <StaggerItem key={stat.id}>
              <div className="editorial-card p-6 text-center">
                <div className="mb-3 flex justify-center">
                  <span className="text-4xl">{stat.icon}</span>
                </div>
                <div className="font-display mb-1 text-4xl font-semibold text-slate-800 md:text-5xl">
                  <AnimatedCounter target={stat.target} suffix={stat.suffix} />
                </div>
                <div className="font-medium text-slate-500">{stat.label}</div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
