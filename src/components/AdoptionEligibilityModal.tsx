"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface AssessmentQuestions {
  homeOwnership: string;
  dailyAloneHours: string;
  annualBudget: string;
  previousExperience: string;
  veterinarianContact: string;
}

export default function AdoptionEligibilityModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [step, setStep] = useState<"quiz" | "result">("quiz");
  const [answers, setAnswers] = useState<AssessmentQuestions>({
    homeOwnership: "Own",
    dailyAloneHours: "2-4",
    annualBudget: "1000-2000",
    previousExperience: "Yes",
    veterinarianContact: "Yes",
  });
  const [score, setScore] = useState<number>(0);

  const calculateScore = () => {
    let pts = 50;
    if (answers.homeOwnership === "Own") pts += 15;
    if (answers.dailyAloneHours === "0-2" || answers.dailyAloneHours === "2-4")
      pts += 15;
    if (answers.annualBudget === "1000-2000" || answers.annualBudget === "2000+")
      pts += 10;
    if (answers.previousExperience === "Yes") pts += 5;
    if (answers.veterinarianContact === "Yes") pts += 5;

    setScore(pts);
    setStep("result");
  };

  const resetForm = () => {
    setStep("quiz");
    setScore(0);
  };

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
            className="flex w-full max-w-xl flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between bg-linear-to-r from-emerald-600 to-teal-600 p-6 text-white">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl">📜</span>
                  <h2 className="text-xl font-bold">
                    Adoption Eligibility Simulator
                  </h2>
                </div>
                <p className="mt-1 text-xs text-teal-100">
                  Check your readiness &amp; get an instant readiness badge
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
            <div className="p-6">
              {step === "quiz" ? (
                <div className="space-y-4">
                  <div>
                    <label className="mb-1 block text-sm font-semibold text-slate-700">
                      1. Do you own or rent your living space?
                    </label>
                    <select
                      value={answers.homeOwnership}
                      onChange={(e) =>
                        setAnswers({
                          ...answers,
                          homeOwnership: e.target.value,
                        })
                      }
                      className="w-full rounded-xl border border-slate-300 p-3 text-sm outline-none focus:ring-2 focus:ring-teal-500"
                    >
                      <option value="Own">
                        Own Home / Apartment (Pet Friendly)
                      </option>
                      <option value="RentPermitted">
                        Rent (Landlord Approved)
                      </option>
                      <option value="RentPending">
                        Rent (Approval Pending)
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-1 block text-sm font-semibold text-slate-700">
                      2. Average hours pet will spend alone daily:
                    </label>
                    <select
                      value={answers.dailyAloneHours}
                      onChange={(e) =>
                        setAnswers({
                          ...answers,
                          dailyAloneHours: e.target.value,
                        })
                      }
                      className="w-full rounded-xl border border-slate-300 p-3 text-sm outline-none focus:ring-2 focus:ring-teal-500"
                    >
                      <option value="0-2">
                        0 - 2 hours (Work from home / Always someone home)
                      </option>
                      <option value="2-4">2 - 4 hours</option>
                      <option value="4-8">4 - 8 hours</option>
                      <option value="8+">8+ hours</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-1 block text-sm font-semibold text-slate-700">
                      3. Estimated annual pet budget (Food, vet, toys):
                    </label>
                    <select
                      value={answers.annualBudget}
                      onChange={(e) =>
                        setAnswers({
                          ...answers,
                          annualBudget: e.target.value,
                        })
                      }
                      className="w-full rounded-xl border border-slate-300 p-3 text-sm outline-none focus:ring-2 focus:ring-teal-500"
                    >
                      <option value="1000-2000">$1,000 - $2,000 / year</option>
                      <option value="2000+">$2,000+ / year</option>
                      <option value="500-1000">Under $1,000 / year</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-1 block text-sm font-semibold text-slate-700">
                      4. Have you previously owned a pet?
                    </label>
                    <select
                      value={answers.previousExperience}
                      onChange={(e) =>
                        setAnswers({
                          ...answers,
                          previousExperience: e.target.value,
                        })
                      }
                      className="w-full rounded-xl border border-slate-300 p-3 text-sm outline-none focus:ring-2 focus:ring-teal-500"
                    >
                      <option value="Yes">Yes, experienced pet owner</option>
                      <option value="No">No, first-time pet parent</option>
                    </select>
                  </div>

                  <div className="pt-2">
                    <button
                      onClick={calculateScore}
                      className="btn-gradient w-full py-3.5 font-bold shadow-md hover:shadow-lg"
                    >
                      Calculate Adoption Readiness Score 🚀
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4 py-4 text-center">
                  <div className="inline-flex h-24 w-24 items-center justify-center rounded-full border-4 border-teal-300 bg-teal-50 text-3xl font-extrabold text-teal-700 shadow-inner">
                    {score}%
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-slate-900">
                      {score >= 80
                        ? "🎉 High Adoption Readiness!"
                        : "👍 Moderate Readiness"}
                    </h3>
                    <p className="mx-auto mt-1 max-w-sm text-xs text-slate-500">
                      Your home profile matches top pet shelter requirements.
                      Your profile badge is active for online applications!
                    </p>
                  </div>

                  <div className="rounded-2xl border border-coral-200 bg-linear-to-br from-coral-50 to-white p-5 text-left shadow-sm">
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="text-xs font-bold uppercase tracking-widest text-coral-600">
                          Verified Badge
                        </span>
                        <h4 className="mt-0.5 text-base font-bold text-slate-800">
                          PawMatch Pre-Approved Adopter
                        </h4>
                      </div>
                      <span className="text-2xl">🏅</span>
                    </div>
                    <div className="mt-3 space-y-1 text-xs text-slate-600">
                      <p>
                        • Readiness Score:{" "}
                        <strong className="text-teal-700">{score}%</strong>
                      </p>
                      <p>
                        • Home Status:{" "}
                        <strong className="text-slate-800">
                          {answers.homeOwnership}
                        </strong>
                      </p>
                      <p>
                        • Daily Care Availability:{" "}
                        <strong className="text-slate-800">
                          {answers.dailyAloneHours} hrs alone
                        </strong>
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3 pt-2">
                    <button
                      onClick={resetForm}
                      className="flex-1 rounded-full bg-slate-100 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-200"
                    >
                      Re-Calculate
                    </button>
                    <button
                      onClick={onClose}
                      className="btn-gradient flex-1 py-3 text-sm font-bold"
                    >
                      Done
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
