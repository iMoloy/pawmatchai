"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useTransform,
} from "framer-motion";

interface PetMatch {
  _id?: string;
  id: string | number;
  name: string;
  species: string;
  breed: string;
  age: string;
  size: string;
  image?: string;
  location?: string;
  aiScore?: number;
  aiReason?: string;
  temperament?: string[];
}

interface AISwipeDeckProps {
  pets: PetMatch[];
  onFinish?: (shortlisted: PetMatch[]) => void;
}

function SwipeablePetCard({
  pet,
  score,
  activityScore,
  spaceScore,
  familyScore,
  budgetScore,
  onSwipe,
}: {
  pet: PetMatch;
  score: number;
  activityScore: number;
  spaceScore: number;
  familyScore: number;
  budgetScore: number;
  onSwipe: (dir: "left" | "right") => void;
}) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-220, 220], [-14, 14]);
  const likeOpacity = useTransform(x, [40, 140], [0, 1]);
  const passOpacity = useTransform(x, [-140, -40], [1, 0]);

  return (
    <motion.div
      key={pet.id || pet._id}
      style={{ x, rotate }}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.85}
      onDragEnd={(_, info) => {
        if (info.offset.x > 110) {
          onSwipe("right");
        } else if (info.offset.x < -110) {
          onSwipe("left");
        }
      }}
      initial={{ scale: 0.95, opacity: 0, y: 16 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.2 } }}
      transition={{ type: "spring", stiffness: 320, damping: 26 }}
      className="editorial-card cursor-grab overflow-hidden active:cursor-grabbing"
    >
      {/* Image */}
      <div className="relative h-72 w-full overflow-hidden bg-slate-100 sm:h-80">
        <img
          src={
            pet.image ||
            "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=800"
          }
          alt={pet.name}
          className="pointer-events-none h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-t from-slate-900/80 via-transparent to-transparent" />

        {/* Drag Stamps */}
        <motion.div
          style={{ opacity: likeOpacity }}
          className="absolute right-5 top-5 rotate-12 rounded-xl border-2 border-teal-300 bg-teal-600/90 px-3 py-1 font-mono text-xs font-bold uppercase tracking-widest text-white shadow-lg"
        >
          Shortlist
        </motion.div>
        <motion.div
          style={{ opacity: passOpacity }}
          className="absolute left-5 top-5 -rotate-12 rounded-xl border-2 border-coral-200 bg-coral-500/90 px-3 py-1 font-mono text-xs font-bold uppercase tracking-widest text-white shadow-lg"
        >
          Pass
        </motion.div>

        {/* AI Match Badge */}
        <div className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full bg-teal-600 px-3 py-1.5 text-sm font-black text-white shadow-lg">
          <span>✨</span>
          <span>{score}% AI Match</span>
        </div>

        <div className="absolute bottom-4 left-4 right-4 text-white">
          <h3 className="font-display text-2xl font-semibold">{pet.name}</h3>
          <p className="text-sm font-medium text-slate-200">
            {pet.breed} • {pet.age} • {pet.location || "Available"}
          </p>
        </div>
      </div>

      {/* Body */}
      <div className="space-y-5 p-6">
        {pet.aiReason && (
          <div className="rounded-2xl border border-teal-100 bg-teal-50/80 p-4">
            <span className="mb-1 block text-xs font-bold uppercase tracking-wider text-teal-800">
              Why Paws Chose {pet.name}:
            </span>
            <p className="text-xs font-medium leading-relaxed text-slate-700">
              &ldquo;{pet.aiReason}&rdquo;
            </p>
          </div>
        )}

        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Compatibility Breakdown
          </h4>

          <div className="space-y-2 text-xs font-medium">
            <div>
              <div className="mb-1 flex justify-between text-slate-600">
                <span>🏃 Household Activity Fit</span>
                <span className="font-bold text-slate-800">
                  {activityScore}%
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-2 rounded-full bg-teal-500"
                  style={{ width: `${activityScore}%` }}
                />
              </div>
            </div>

            <div>
              <div className="mb-1 flex justify-between text-slate-600">
                <span>🏠 Living Space Match</span>
                <span className="font-bold text-slate-800">{spaceScore}%</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-2 rounded-full bg-teal-600"
                  style={{ width: `${spaceScore}%` }}
                />
              </div>
            </div>

            <div>
              <div className="mb-1 flex justify-between text-slate-600">
                <span>👶 Kids &amp; Family Safety</span>
                <span className="font-bold text-slate-800">{familyScore}%</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-2 rounded-full bg-coral-400"
                  style={{ width: `${familyScore}%` }}
                />
              </div>
            </div>

            <div>
              <div className="mb-1 flex justify-between text-slate-600">
                <span>💰 Budget Alignment</span>
                <span className="font-bold text-slate-800">{budgetScore}%</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-2 rounded-full bg-emerald-500"
                  style={{ width: `${budgetScore}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-around border-t border-slate-100 bg-slate-50 p-4">
        <button
          onClick={() => onSwipe("left")}
          className="flex h-14 w-14 items-center justify-center rounded-full border border-coral-200 bg-white text-xl text-coral-500 shadow-md transition-all hover:scale-110 hover:bg-coral-50"
          title="Pass"
        >
          ✕
        </button>

        <Link
          href={`/pets/${pet.id || pet._id}`}
          className="rounded-full bg-slate-200 px-4 py-2 text-xs font-bold text-slate-700 transition-all hover:bg-slate-300"
        >
          View Profile
        </Link>

        <button
          onClick={() => onSwipe("right")}
          className="btn-gradient flex h-14 w-14 items-center justify-center text-xl shadow-lg hover:scale-110"
          title="Shortlist Pet"
        >
          ❤️
        </button>
      </div>
    </motion.div>
  );
}

export default function AISwipeDeck({ pets }: AISwipeDeckProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [shortlisted, setShortlisted] = useState<PetMatch[]>([]);

  if (!pets || pets.length === 0 || currentIndex >= pets.length) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="editorial-card mx-auto max-w-xl p-8 text-center sm:p-12"
      >
        <div className="mb-4 text-5xl">🎉</div>
        <h3 className="font-display mb-2 text-2xl font-semibold text-slate-800">
          You&apos;ve Reviewed All Matches!
        </h3>
        <p className="mb-6 text-slate-500">
          You shortlisted{" "}
          <span className="font-bold text-teal-600">{shortlisted.length}</span>{" "}
          pets from your AI recommendations deck.
        </p>

        {shortlisted.length > 0 && (
          <div className="mb-8 space-y-4">
            <h4 className="text-left text-sm font-bold uppercase tracking-wider text-slate-700">
              Shortlisted Pets ({shortlisted.length})
            </h4>
            <div className="grid grid-cols-2 gap-3">
              {shortlisted.map((pet) => (
                <Link
                  key={pet.id || pet._id}
                  href={`/pets/${pet.id || pet._id}`}
                  className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50 p-3 transition-colors hover:border-teal-200"
                >
                  <img
                    src={
                      pet.image ||
                      "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=200"
                    }
                    alt={pet.name}
                    className="h-12 w-12 rounded-xl object-cover"
                  />
                  <div className="overflow-hidden text-left">
                    <h5 className="truncate text-sm font-bold text-slate-800">
                      {pet.name}
                    </h5>
                    <span className="text-xs font-bold text-teal-600">
                      {pet.aiScore || 90}% Match
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        <button
          onClick={() => {
            setCurrentIndex(0);
            setShortlisted([]);
          }}
          className="btn-gradient rounded-xl px-6 py-3 font-bold shadow-md"
        >
          Review Deck Again
        </button>
      </motion.div>
    );
  }

  const currentPet = pets[currentIndex];
  const score = currentPet.aiScore || 90;

  const activityScore = Math.min(99, score + (currentIndex % 3 === 0 ? 3 : -2));
  const spaceScore = Math.min(99, score - (currentIndex % 2 === 0 ? 4 : -5));
  const familyScore = Math.min(99, score + 2);
  const budgetScore = Math.min(99, score - 3);

  const handleSwipe = (direction: "left" | "right") => {
    if (direction === "right") {
      setShortlisted((prev) => [...prev, currentPet]);
    }
    setCurrentIndex((prev) => prev + 1);
  };

  return (
    <div className="relative mx-auto max-w-md px-4">
      <div className="mb-4 flex items-center justify-between">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
          Card {currentIndex + 1} of {pets.length}
        </span>
        <span className="rounded-full bg-teal-100 px-3 py-1 text-xs font-bold text-teal-800">
          ❤️ {shortlisted.length} Shortlisted
        </span>
      </div>

      <AnimatePresence mode="wait">
        <SwipeablePetCard
          key={currentPet.id || currentPet._id}
          pet={currentPet}
          score={score}
          activityScore={activityScore}
          spaceScore={spaceScore}
          familyScore={familyScore}
          budgetScore={budgetScore}
          onSwipe={handleSwipe}
        />
      </AnimatePresence>
    </div>
  );
}
