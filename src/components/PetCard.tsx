"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

interface Pet {
  id: string | number;
  _id?: string;
  name: string;
  breed: string;
  species?: string;
  age: string | number;
  location: string;
  fee?: number | string;
  image?: string;
  sex?: string;
  vaccinated?: boolean;
}

interface PetCardProps {
  pet: Pet;
  aiReason?: string;
  onLike?: (id: string | number) => void;
  onDislike?: (id: string | number) => void;
  isCompared?: boolean;
  onToggleCompare?: (pet: Pet) => void;
}

export default function PetCard({
  pet,
  aiReason,
  onLike,
  onDislike,
  isCompared = false,
  onToggleCompare,
}: PetCardProps) {
  const petId = pet.id || pet._id;

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 320, damping: 24 }}
      className={`editorial-card group flex h-full flex-col overflow-hidden ${
        aiReason ? "ring-2 ring-teal-500/30" : ""
      }`}
    >
      {/* Image */}
      <div className="relative aspect-4/3 overflow-hidden bg-slate-100">
        {pet.image ? (
          <img
            src={pet.image}
            alt={pet.name}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <span className="text-4xl">📷</span>
          </div>
        )}

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-linear-to-t from-slate-900/20 to-transparent" />

        {/* Compare Toggle Pill (when enabled) */}
        {onToggleCompare && (
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              onToggleCompare(pet);
            }}
            className={`absolute left-3 top-3 rounded-full border px-2.5 py-1 text-[11px] font-bold shadow-sm backdrop-blur-sm transition-all ${
              isCompared
                ? "border-teal-600 bg-teal-600 text-white"
                : "border-white/70 bg-white/90 text-slate-700 hover:border-teal-300 hover:text-teal-700"
            }`}
            aria-label={
              isCompared ? "Remove from compare" : "Add to compare"
            }
          >
            {isCompared ? "✓ Comparing" : "⚖️ Compare"}
          </button>
        )}

        {/* Badges */}
        <div className="absolute right-3 top-3 flex gap-1">
          {pet.sex && (
            <span
              className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold shadow-sm backdrop-blur-sm ${
                pet.sex === "Male"
                  ? "border-teal-200 bg-teal-50/95 text-teal-700"
                  : "border-coral-200 bg-coral-50/95 text-coral-600"
              }`}
            >
              {pet.sex}
            </span>
          )}
          {pet.vaccinated && (
            <span className="rounded-full border border-teal-200 bg-teal-50/95 px-2.5 py-0.5 text-xs font-semibold text-teal-800 shadow-sm backdrop-blur-sm">
              Vaccinated
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex grow flex-col justify-between p-5">
        <div>
          <div className="mb-1 text-xs font-semibold uppercase tracking-wider text-teal-600">
            {pet.breed} {pet.species ? `• ${pet.species}` : ""}
          </div>

          <h3 className="mb-2 text-xl font-bold text-slate-800 transition-colors group-hover:text-teal-700">
            {pet.name}
          </h3>

          <div className="mb-4 flex items-center gap-2 text-sm text-slate-500">
            <span className="flex items-center gap-1">
              <span className="text-xs">🎂</span>
              {typeof pet.age === "number"
                ? `${pet.age} ${pet.age === 1 ? "year" : "years"}`
                : pet.age}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1 truncate">
              <span className="text-xs">📍</span>
              {pet.location}
            </span>
          </div>
        </div>

        {/* AI Reason Blurb */}
        {aiReason && (
          <div className="mt-2 mb-3 rounded-xl border border-teal-100/70 bg-linear-to-r from-teal-50 to-slate-50 p-4">
            <div className="flex items-start gap-3">
              <span className="text-lg text-teal-600">✨</span>
              <p className="flex-1 text-sm italic leading-relaxed text-slate-700">
                &quot;{aiReason}&quot;
              </p>
            </div>
            {(onLike || onDislike) && (
              <div className="mt-3 flex justify-end gap-2 border-t border-teal-100/60 pt-3">
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    if (onDislike && petId !== undefined) onDislike(petId);
                  }}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-400 shadow-sm transition-colors hover:border-coral-200 hover:bg-coral-50 hover:text-coral-500"
                  aria-label="Not a good match"
                >
                  <span className="text-base">👎</span>
                </button>
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    if (onLike && petId !== undefined) onLike(petId);
                  }}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-400 shadow-sm transition-colors hover:border-teal-200 hover:bg-teal-50 hover:text-teal-600"
                  aria-label="Good match"
                >
                  <span className="text-base">👍</span>
                </button>
              </div>
            )}
          </div>
        )}

        {/* Footer Row */}
        <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-4">
          <div>
            <p className="text-xs font-medium uppercase text-slate-400">
              Adoption Fee
            </p>
            <p className="font-mono text-lg font-bold text-teal-800">
              ${pet.fee || "100"}
            </p>
          </div>
          <Link
            href={`/pets/${petId}`}
            className="btn-gradient px-4 py-2.5 text-sm font-semibold"
          >
            View Details
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
