"use client";

import React from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";

export interface PetForComparison {
  id: string | number;
  name: string;
  breed: string;
  species?: string;
  age: string | number;
  size?: string;
  energyLevel?: string;
  apartmentFriendly?: boolean;
  goodWithKids?: boolean;
  groomingNeed?: string;
  image?: string;
  fee?: number | string;
}

interface PetComparatorProps {
  isOpen: boolean;
  onClose: () => void;
  selectedPets: PetForComparison[];
  onRemovePet: (id: string | number) => void;
}

export default function PetComparator({
  isOpen,
  onClose,
  selectedPets,
  onRemovePet,
}: PetComparatorProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-900/60 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: "spring", stiffness: 340, damping: 28 }}
            className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between bg-linear-to-r from-teal-600 to-emerald-600 p-6 text-white">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl">⚖️</span>
                  <h2 className="font-display text-xl font-semibold">
                    Side-by-Side Pet Comparator
                  </h2>
                </div>
                <p className="mt-1 text-xs text-teal-100">
                  Compare traits, energy, and living compatibility before
                  adopting
                </p>
              </div>
              <button
                onClick={onClose}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition hover:bg-white/20"
              >
                ✕
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6">
              {selectedPets.length === 0 ? (
                <div className="py-12 text-center">
                  <span className="text-4xl">🐾</span>
                  <h3 className="mt-3 text-lg font-semibold text-slate-800">
                    No pets selected for comparison
                  </h3>
                  <p className="mx-auto mt-1 max-w-md text-sm text-slate-500">
                    Click &quot;Compare&quot; on pet cards in Explore or Pets
                    page to add up to 3 pets here.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                  {selectedPets.map((pet) => (
                    <div
                      key={pet.id}
                      className="relative flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50 p-4 shadow-sm transition hover:shadow-md"
                    >
                      <button
                        onClick={() => onRemovePet(pet.id)}
                        className="absolute right-3 top-3 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-coral-100 text-xs font-bold text-coral-600 transition hover:bg-coral-200"
                        title="Remove from comparison"
                      >
                        ✕
                      </button>

                      <div>
                        <div className="relative mb-4 aspect-4/3 overflow-hidden rounded-xl bg-slate-200">
                          {pet.image ? (
                            <Image
                              src={pet.image}
                              alt={pet.name}
                              fill
                              className="object-cover"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center text-3xl">
                              🐶
                            </div>
                          )}
                        </div>

                        <h3 className="font-display text-xl font-semibold text-slate-900">
                          {pet.name}
                        </h3>
                        <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-teal-600">
                          {pet.breed}
                        </p>

                        <div className="space-y-3 text-sm">
                          <div className="flex justify-between border-b border-slate-200 pb-2">
                            <span className="text-slate-500">Age:</span>
                            <span className="font-medium text-slate-800">
                              {pet.age} yrs
                            </span>
                          </div>
                          <div className="flex justify-between border-b border-slate-200 pb-2">
                            <span className="text-slate-500">Size:</span>
                            <span className="font-medium text-slate-800">
                              {pet.size || "Medium"}
                            </span>
                          </div>
                          <div className="flex justify-between border-b border-slate-200 pb-2">
                            <span className="text-slate-500">Energy Level:</span>
                            <span className="font-medium text-coral-500">
                              {pet.energyLevel || "Moderate"}
                            </span>
                          </div>
                          <div className="flex justify-between border-b border-slate-200 pb-2">
                            <span className="text-slate-500">
                              Apartment Friendly:
                            </span>
                            <span
                              className={`font-semibold ${
                                pet.apartmentFriendly !== false
                                  ? "text-teal-700"
                                  : "text-coral-500"
                              }`}
                            >
                              {pet.apartmentFriendly !== false
                                ? "✓ Highly Suitable"
                                : "⚡ Needs Space"}
                            </span>
                          </div>
                          <div className="flex justify-between border-b border-slate-200 pb-2">
                            <span className="text-slate-500">Kid Friendly:</span>
                            <span className="font-semibold text-teal-700">
                              {pet.goodWithKids !== false
                                ? "✓ Yes"
                                : "⚠️ Supervised"}
                            </span>
                          </div>
                          <div className="flex justify-between pb-2">
                            <span className="text-slate-500">
                              Adoption Fee:
                            </span>
                            <span className="font-bold text-teal-700">
                              ${pet.fee || 120}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between border-t border-slate-200 bg-slate-100 p-4 text-xs text-slate-500">
              <span>Comparing {selectedPets.length} of 3 maximum pets</span>
              <button
                onClick={onClose}
                className="btn-gradient px-5 py-2 font-medium"
              >
                Close Comparator
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
