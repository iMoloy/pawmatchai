"use client";

import React from "react";
import Link from "next/link";
import PageShell from "@/components/ui/PageShell";
import {
  AnimatedCounter,
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";

const TEAM = [
  {
    name: "Moloy Rahman",
    role: "Founder & Full-Stack Developer",
    emoji: "👨‍💻",
    bio: "Passionate about combining AI with social good. Built PawMatch to help more pets find loving homes.",
  },
  {
    name: "Paws (AI)",
    role: "Chief Adoption Advisor",
    emoji: "🐾",
    bio: "An AI trained to understand pet adoption — here 24/7 to answer your questions and find your perfect match.",
  },
  {
    name: "The Community",
    role: "Shelter Partners & Volunteers",
    emoji: "❤️",
    bio: "Hundreds of shelters, fosters, and volunteers across the country who make every adoption possible.",
  },
];

const VALUES = [
  {
    icon: "🤝",
    title: "Responsible Adoption",
    description:
      "We believe every pet deserves a home that's the right fit. Our AI matching ensures both pet and family thrive together.",
  },
  {
    icon: "🧠",
    title: "AI for Good",
    description:
      "We use AI not to replace human connection, but to enhance it — helping people find the right companion faster.",
  },
  {
    icon: "🌍",
    title: "Community First",
    description:
      "We work with local shelters and rescues, amplifying their reach and helping more animals get the visibility they deserve.",
  },
  {
    icon: "🔒",
    title: "Safety & Trust",
    description:
      "Every listing is reviewed. Every adopter goes through a meet-and-greet. We don't rush the process — we perfect it.",
  },
];

export default function AboutPage() {
  return (
    <PageShell variant="hero">
      <section className="px-4 py-14 text-center sm:py-18">
        <Reveal className="mx-auto max-w-4xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-teal-100 bg-teal-50 px-4 py-1.5 text-sm font-semibold text-teal-700 shadow-sm">
            🐾 Our Mission
          </div>
          <h1 className="font-display mb-6 text-4xl font-semibold leading-tight text-slate-900 sm:text-5xl">
            Find the right pet,
            <br />
            <span className="italic text-teal-600">the smart way.</span>
          </h1>
          <p className="mx-auto max-w-2xl text-xl leading-relaxed text-slate-600">
            PawMatch AI is an AI-powered pet adoption platform that connects
            loving families with the perfect companion — using smart matching,
            real-time chat, and a community of trusted shelters.
          </p>
        </Reveal>
      </section>

      <section className="px-4 py-10">
        <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <h2 className="text-fluid-heading mb-6">Why we built this</h2>
            <div className="space-y-4 leading-relaxed text-slate-600">
              <p>
                Every year, millions of pets sit in shelters waiting for a
                family. At the same time, millions of people search for the
                perfect companion but struggle to find the right match. The
                problem isn&apos;t a lack of pets — it&apos;s a lack of
                connection.
              </p>
              <p>
                PawMatch AI was created to bridge that gap. By combining a
                modern browsing experience with AI-powered lifestyle matching,
                we help people find pets that truly fit their lives — not just
                ones that look cute in a photo.
              </p>
              <p>
                Our AI assistant <strong>&quot;Paws&quot;</strong> is available
                24/7 to answer questions about adoption, help you understand a
                pet&apos;s personality, and guide you through the entire
                process.
              </p>
            </div>
            <Link
              href="/ai-match"
              className="btn-gradient mt-8 inline-flex items-center gap-2 px-6 py-3 font-bold shadow-sm"
            >
              Try AI Matching
              <svg
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </Link>
          </Reveal>

          <StaggerContainer className="grid grid-cols-2 gap-4">
            <StaggerItem>
              <div className="rounded-3xl border border-teal-100 bg-teal-50 p-8 text-center">
                <div className="font-display mb-1 text-4xl font-semibold text-teal-700 sm:text-5xl">
                  <AnimatedCounter target={1200} suffix="+" />
                </div>
                <div className="text-sm font-medium text-teal-600">
                  Pets Adopted
                </div>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="rounded-3xl border border-coral-100 bg-coral-50 p-8 text-center">
                <div className="font-display mb-1 text-4xl font-semibold text-coral-500 sm:text-5xl">
                  <AnimatedCounter target={300} suffix="+" />
                </div>
                <div className="text-sm font-medium text-coral-500">
                  Active Listings
                </div>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="rounded-3xl border border-coral-100 bg-coral-50 p-8 text-center">
                <div className="font-display mb-1 text-4xl font-semibold text-coral-500 sm:text-5xl">
                  4.9★
                </div>
                <div className="text-sm font-medium text-coral-500">
                  Avg. Rating
                </div>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="rounded-3xl border border-slate-200 bg-slate-100 p-8 text-center">
                <div className="font-display mb-1 text-4xl font-semibold text-slate-700 sm:text-5xl">
                  <AnimatedCounter target={48} suffix="h" />
                </div>
                <div className="text-sm font-medium text-slate-600">
                  Avg. Match Time
                </div>
              </div>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      <section className="border-y border-white/50 bg-white/60 px-4 py-12 backdrop-blur-md">
        <div className="mx-auto max-w-6xl">
          <Reveal className="mb-8 text-center">
            <h2 className="text-fluid-heading mb-3">What we stand for</h2>
            <p className="mx-auto max-w-xl text-fluid-subheading text-slate-500">
              Four principles guide every feature we build and every partnership
              we make.
            </p>
          </Reveal>
          <StaggerContainer className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v) => (
              <StaggerItem key={v.title}>
                <div className="editorial-card h-full bg-slate-50 p-7">
                  <div className="mb-4 text-4xl">{v.icon}</div>
                  <h3 className="mb-2 text-lg font-bold text-slate-800">
                    {v.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-500">
                    {v.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <section className="px-4 py-12">
        <div className="mx-auto max-w-5xl">
          <Reveal className="mb-8 text-center">
            <h2 className="text-fluid-heading mb-3">
              The team behind PawMatch
            </h2>
            <p className="mx-auto max-w-xl text-fluid-subheading text-slate-500">
              Built by a developer who loves pets, powered by AI, and fuelled by
              community.
            </p>
          </Reveal>
          <StaggerContainer className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {TEAM.map((member) => (
              <StaggerItem key={member.name}>
                <div className="editorial-card h-full bg-white p-8 text-center">
                  <div className="mb-4 text-5xl">{member.emoji}</div>
                  <div className="font-display text-xl font-semibold text-slate-800">
                    {member.name}
                  </div>
                  <div className="mb-3 text-sm font-semibold text-teal-600">
                    {member.role}
                  </div>
                  <p className="text-sm leading-relaxed text-slate-500">
                    {member.bio}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <section className="bg-linear-to-r from-teal-600 to-teal-700 px-4 py-12 text-white">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-display mb-4 text-3xl font-semibold sm:text-4xl">
            Ready to find your perfect pet?
          </h2>
          <p className="mb-8 text-lg text-teal-100">
            Take our 2-minute lifestyle quiz and let our AI find your best
            matches.
          </p>
          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/ai-match"
              className="rounded-full bg-white px-8 py-4 font-bold text-teal-800 shadow-lg transition-colors hover:bg-slate-50"
            >
              ✨ Start AI Matching
            </Link>
            <Link
              href="/explore"
              className="rounded-full border border-white/20 bg-teal-500/30 px-8 py-4 font-bold text-white transition-colors hover:bg-teal-500/40"
            >
              Browse All Pets
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
