"use client";

import React from "react";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "./ui/MotionPrimitives";

const steps = [
  {
    id: 1,
    stepNum: "01",
    title: "Browse Pets",
    description:
      "Explore hundreds of verified pets available for adoption near you",
    icon: "🔍",
  },
  {
    id: 2,
    stepNum: "02",
    title: "Get AI Matches",
    description:
      "Our neural matching engine analyzes your lifestyle to recommend compatible pets",
    icon: "✨",
  },
  {
    id: 3,
    stepNum: "03",
    title: "Chat with Paws",
    description:
      "Ask questions, get instant advice, and interact with our AI adoption assistant",
    icon: "💬",
  },
  {
    id: 4,
    stepNum: "04",
    title: "Meet & Adopt",
    description:
      "Submit your request online and schedule a meet-and-greet with shelter hosts",
    icon: "🤝",
  },
];

export default function HowItWorks() {
  return (
    <section className="relative bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-12 text-center">
          <span className="mb-3 inline-block rounded-full border border-teal-200/80 bg-teal-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-teal-800">
            Simple Process
          </span>
          <h2 className="text-fluid-heading mb-3">How It Works</h2>
          <p className="mx-auto max-w-2xl text-fluid-subheading">
            Finding your perfect pet companion has never been easier
          </p>
        </Reveal>

        <StaggerContainer className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <StaggerItem key={step.id}>
              <div className="editorial-card group relative flex h-full flex-col p-8 text-center">
                <span className="absolute right-5 top-5 font-mono text-xs font-bold text-slate-300">
                  {step.stepNum}
                </span>
                <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-teal-50 shadow-inner transition-transform duration-300 group-hover:scale-105">
                  <span className="text-4xl">{step.icon}</span>
                </div>
                <h3 className="mb-2 text-xl font-bold text-slate-800">
                  {step.title}
                </h3>
                <p className="text-xs leading-relaxed text-slate-500">
                  {step.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
