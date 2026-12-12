"use client";

import React, { useState } from "react";
import axios from "axios";
import { AnimatePresence, motion } from "framer-motion";
import PageShell from "@/components/ui/PageShell";
import PetCard from "@/components/PetCard";
import AISwipeDeck from "@/components/AISwipeDeck";

const QUIZ_STEPS = [
  {
    id: "livingSpace",
    question: "What best describes your living space?",
    options: [
      { value: "Apartment", label: "Apartment or Condo", icon: "🏢" },
      { value: "HouseNoYard", label: "House without a yard", icon: "🏠" },
      { value: "HouseYard", label: "House with a fenced yard", icon: "🏡" },
      { value: "Farm", label: "Farm or acreage", icon: "🌾" },
    ],
  },
  {
    id: "activityLevel",
    question: "How active is your household?",
    options: [
      { value: "Low", label: "Relaxed & quiet (Couch potatoes)", icon: "🛋️" },
      {
        value: "Medium",
        label: "Moderate (Daily walks, playing inside)",
        icon: "🚶",
      },
      {
        value: "High",
        label: "Very Active (Hiking, running daily)",
        icon: "🏃",
      },
    ],
  },
  {
    id: "familyPets",
    question: "Who else lives with you?",
    options: [
      { value: "None", label: "Just adults", icon: "👥" },
      { value: "Kids", label: "Children under 12", icon: "👶" },
      { value: "Pets", label: "Other pets (Dogs/Cats)", icon: "🐕" },
      { value: "Both", label: "Both kids and pets", icon: "👨‍👩‍👧‍👦" },
    ],
  },
  {
    id: "experience",
    question: "What is your pet ownership experience?",
    options: [
      { value: "FirstTime", label: "First-time owner", icon: "🌱" },
      { value: "Some", label: "Had pets growing up", icon: "🐾" },
      { value: "Experienced", label: "Experienced owner/Trainer", icon: "🏆" },
    ],
  },
];

export default function AIMatchPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isScanning, setIsScanning] = useState(false);
  const [matchError, setMatchError] = useState("");
  const [results, setResults] = useState<any[] | null>(null);
  const [viewMode, setViewMode] = useState<"grid" | "swipe">("grid");
  const [filters, setFilters] = useState({ species: "All", size: "All" });

  const handleSelectOption = (stepId: string, value: string) => {
    setMatchError("");
    setAnswers((prev) => ({ ...prev, [stepId]: value }));
    if (currentStep < QUIZ_STEPS.length - 1) {
      setTimeout(() => setCurrentStep((prev) => prev + 1), 280);
    }
  };

  const handleSubmitQuiz = async () => {
    setIsScanning(true);
    setMatchError("");
    try {
      const apiBaseUrl =
        process.env.NEXT_PUBLIC_API_URL ||
        "https://pawmatchai-server.onrender.com";
      const res = await axios.post(`${apiBaseUrl}/api/ai/recommend`, {
        answers,
      });
      setResults(res.data.matches);
    } catch (error) {
      console.error("Failed to fetch AI matches", error);
      setMatchError(
        "Our AI matcher is taking a quick breather right now. Please try again in a moment."
      );
    } finally {
      setIsScanning(false);
    }
  };

  const handleFeedback = async (
    petId: string | number,
    feedbackType: "like" | "dislike"
  ) => {
    try {
      if (feedbackType === "dislike") {
        setResults((prev) =>
          prev ? prev.filter((p) => p.id !== petId) : prev
        );
      }

      const apiBaseUrl =
        process.env.NEXT_PUBLIC_API_URL ||
        "https://pawmatchai-server.onrender.com";
      const res = await axios.post(`${apiBaseUrl}/api/ai/feedback`, {
        petId,
        feedback: feedbackType,
        currentResults: results,
      });

      if (res.data && res.data.reRankedMatches) {
        setResults(res.data.reRankedMatches);
      }
    } catch (error) {
      console.error("Failed to submit feedback", error);
    }
  };

  const resetQuiz = () => {
    setCurrentStep(0);
    setAnswers({});
    setMatchError("");
    setResults(null);
    setFilters({ species: "All", size: "All" });
  };

  if (isScanning) {
    return (
      <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-linear-to-br from-teal-950 via-teal-900 to-slate-900 p-4 text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-teal-400/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-coral-400/15 blur-3xl"
        />
        <div className="relative z-10 mb-8 h-32 w-32">
          <div className="absolute inset-0 rounded-full border-4 border-teal-400/30" />
          <div className="absolute inset-0 animate-spin rounded-full border-4 border-teal-300 border-t-transparent" />
          <div className="absolute inset-0 flex items-center justify-center text-4xl">
            🤖
          </div>
        </div>
        <h2 className="font-display relative z-10 mb-2 text-3xl font-semibold">
          Paws is thinking...
        </h2>
        <p className="relative z-10 max-w-sm text-center text-teal-100/80">
          Analyzing your lifestyle against 500+ pets using our neural matching
          engine.
        </p>
      </div>
    );
  }

  if (results) {
    const filteredResults = results.filter((pet) => {
      if (filters.species !== "All" && pet.species !== filters.species)
        return false;
      if (filters.size !== "All" && pet.size !== filters.size) return false;
      return true;
    });

    return (
      <PageShell variant="editorial">
        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-teal-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-teal-800">
                <span className="h-2 w-2 animate-pulse rounded-full bg-teal-500" />
                AI Match Complete
              </div>
              <h1 className="font-display text-3xl font-semibold tracking-tight text-slate-800 sm:text-4xl">
                Your Perfect Matches
              </h1>
              <p className="mt-2 text-slate-500">
                Ranked by compatibility based on your lifestyle.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1 rounded-xl bg-slate-200 p-1">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
                    viewMode === "grid"
                      ? "bg-white text-slate-800 shadow-sm"
                      : "text-slate-600 hover:text-slate-800"
                  }`}
                >
                  📋 Grid View
                </button>
                <button
                  onClick={() => setViewMode("swipe")}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
                    viewMode === "swipe"
                      ? "btn-gradient rounded-lg shadow-sm"
                      : "text-slate-600 hover:text-slate-800"
                  }`}
                >
                  🔥 Swipe Deck
                </button>
              </div>

              <button
                onClick={resetQuiz}
                className="text-sm font-bold text-slate-500 underline transition-colors hover:text-slate-800"
              >
                Retake Quiz
              </button>
            </div>
          </div>

          {viewMode === "swipe" ? (
            <div className="py-6">
              <AISwipeDeck pets={filteredResults} />
            </div>
          ) : (
            <div className="flex flex-col gap-8 lg:flex-row">
              <div className="w-full shrink-0 lg:w-64">
                <div className="editorial-card sticky top-24 p-6">
                  <h3 className="mb-4 flex items-center gap-2 font-bold text-slate-800">
                    <svg
                      className="h-5 w-5 text-teal-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
                      />
                    </svg>
                    Refine Results
                  </h3>

                  <div className="space-y-5">
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Species
                      </label>
                      <select
                        value={filters.species}
                        onChange={(e) =>
                          setFilters((prev) => ({
                            ...prev,
                            species: e.target.value,
                          }))
                        }
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-sm outline-none focus:ring-2 focus:ring-teal-500"
                      >
                        <option value="All">All Species</option>
                        <option value="Dog">Dogs</option>
                        <option value="Cat">Cats</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Size
                      </label>
                      <select
                        value={filters.size}
                        onChange={(e) =>
                          setFilters((prev) => ({
                            ...prev,
                            size: e.target.value,
                          }))
                        }
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-sm outline-none focus:ring-2 focus:ring-teal-500"
                      >
                        <option value="All">Any Size</option>
                        <option value="Small">Small</option>
                        <option value="Medium">Medium</option>
                        <option value="Large">Large</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex-1">
                {filteredResults.length === 0 ? (
                  <div className="editorial-card border-dashed py-10 text-center">
                    <p className="text-slate-500">
                      No matches found with current filters.
                    </p>
                    <button
                      onClick={() =>
                        setFilters({ species: "All", size: "All" })
                      }
                      className="mt-4 font-bold text-teal-600 hover:underline"
                    >
                      Clear Filters
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                    {filteredResults.map((pet, index) => (
                      <motion.div
                        key={pet.id}
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: index * 0.08 }}
                        className="relative"
                      >
                        {index === 0 && (
                          <div className="absolute -top-3 -right-3 z-10 rotate-3 rounded-full bg-linear-to-r from-coral-400 to-coral-500 px-3 py-1 text-xs font-black uppercase tracking-wider text-white shadow-lg">
                            #1 Best Match
                          </div>
                        )}
                        <PetCard
                          pet={pet}
                          aiReason={pet.aiReason}
                          onLike={() => handleFeedback(pet.id, "like")}
                          onDislike={() => handleFeedback(pet.id, "dislike")}
                        />
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </main>
      </PageShell>
    );
  }

  const step = QUIZ_STEPS[currentStep];
  const progressPercent = ((currentStep + 1) / QUIZ_STEPS.length) * 100;

  return (
    <PageShell variant="hero">
      <main className="flex flex-1 flex-col items-center justify-center px-4 py-12">
        <div className="editorial-card w-full max-w-2xl overflow-hidden">
          <div className="h-2 w-full bg-slate-100">
            <motion.div
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="h-2 bg-teal-500"
            />
          </div>

          <div className="p-8 text-center sm:p-12">
            <span className="mb-4 block text-sm font-bold uppercase tracking-wider text-teal-600">
              Step {currentStep + 1} of {QUIZ_STEPS.length}
            </span>

            {matchError && (
              <div className="mb-6 rounded-2xl border border-coral-200 bg-coral-50 px-4 py-3 text-sm font-medium text-coral-600">
                {matchError}
              </div>
            )}

            <AnimatePresence mode="wait">
              <motion.div
                key={step.id}
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -18 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                <h2 className="font-display mb-10 text-3xl font-semibold text-slate-800">
                  {step.question}
                </h2>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {step.options.map((opt) => {
                    const isSelected = answers[step.id] === opt.value;
                    return (
                      <motion.button
                        key={opt.value}
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleSelectOption(step.id, opt.value)}
                        className={`group flex items-center gap-4 rounded-2xl border-2 p-6 text-left transition-all duration-200 ${
                          isSelected
                            ? "border-teal-500 bg-teal-50/50 shadow-md ring-4 ring-teal-500/10"
                            : "border-slate-100 bg-white hover:border-teal-200 hover:bg-slate-50"
                        }`}
                      >
                        <div
                          className={`text-3xl transition-transform duration-300 ${
                            isSelected
                              ? "scale-110"
                              : "group-hover:scale-110"
                          }`}
                        >
                          {opt.icon}
                        </div>
                        <span
                          className={`font-bold ${
                            isSelected ? "text-teal-800" : "text-slate-700"
                          }`}
                        >
                          {opt.label}
                        </span>
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-12 flex items-center justify-between">
              {currentStep > 0 ? (
                <button
                  onClick={() => setCurrentStep((prev) => prev - 1)}
                  className="rounded-xl px-6 py-3 font-bold text-slate-500 transition-colors hover:bg-slate-100"
                >
                  Back
                </button>
              ) : (
                <div />
              )}

              {currentStep === QUIZ_STEPS.length - 1 && answers[step.id] ? (
                <motion.button
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  onClick={handleSubmitQuiz}
                  className="btn-gradient flex items-center gap-2 px-8 py-3 font-bold shadow-lg"
                >
                  Find My Match <span>✨</span>
                </motion.button>
              ) : null}
            </div>
          </div>
        </div>
      </main>
    </PageShell>
  );
}
