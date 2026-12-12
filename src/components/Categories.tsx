"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "./ui/MotionPrimitives";

const categories = [
  {
    id: 1,
    title: "Dogs",
    speciesParam: "Dog",
    description: "Loyal & energetic companions",
    count: "240+",
    emoji: "🐶",
  },
  {
    id: 2,
    title: "Cats",
    speciesParam: "Cat",
    description: "Independent & loving companions",
    count: "180+",
    emoji: "🐱",
  },
  {
    id: 3,
    title: "Small Pets",
    speciesParam: "",
    description: "Little bundles of pure joy",
    count: "95+",
    emoji: "🐰",
  },
  {
    id: 4,
    title: "Others",
    speciesParam: "",
    description: "Special rescue companions",
    count: "65+",
    emoji: "🐾",
  },
];

export default function Categories() {
  return (
    <section className="relative bg-white py-16 sm:py-20">
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-12 text-center">
          <span className="mb-3 inline-block rounded-full border border-teal-200/80 bg-teal-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-teal-800">
            Explore Categories
          </span>
          <h2 className="text-fluid-heading mb-3">Browse by Category</h2>
          <p className="mx-auto max-w-2xl text-fluid-subheading">
            Find your perfect companion by choosing from our popular categories
          </p>
        </Reveal>

        <StaggerContainer className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <StaggerItem key={category.id}>
              <Link
                href={
                  category.speciesParam
                    ? `/explore?species=${encodeURIComponent(category.speciesParam)}`
                    : "/explore"
                }
                className="block h-full"
              >
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 320, damping: 24 }}
                  className="editorial-card group flex h-full flex-col items-center p-8 text-center"
                >
                  <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-2xl bg-teal-50 text-4xl shadow-inner transition-transform duration-300 group-hover:scale-110">
                    {category.emoji}
                  </div>
                  <h3 className="mb-1 text-xl font-bold text-slate-800">
                    {category.title}
                  </h3>
                  <p className="mb-4 text-xs text-slate-500">
                    {category.description}
                  </p>
                  <span className="mt-auto inline-block rounded-full bg-teal-100/80 px-3 py-1 font-mono text-xs font-bold text-teal-800 transition-colors group-hover:bg-teal-600 group-hover:text-white">
                    {category.count} pets
                  </span>
                </motion.div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
