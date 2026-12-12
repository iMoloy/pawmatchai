"use client";

import React, { useState } from "react";

interface PetBudgetEstimatorProps {
  species?: string;
  size?: string;
  weight?: string;
}

export default function PetBudgetEstimator({
  species = "Dog",
  size = "medium",
}: PetBudgetEstimatorProps) {
  const [foodQuality, setFoodQuality] = useState<
    "standard" | "premium" | "organic"
  >("premium");
  const [includeInsurance, setIncludeInsurance] = useState<boolean>(true);
  const [groomingFrequency, setGroomingFrequency] = useState<
    "occasional" | "monthly"
  >("monthly");

  const isDog = species.toLowerCase().includes("dog");
  const isCat = species.toLowerCase().includes("cat");

  const sizeMultiplier =
    size.toLowerCase() === "large"
      ? 1.5
      : size.toLowerCase() === "small"
      ? 0.7
      : 1.0;

  const foodBase = (isDog ? 45 : isCat ? 35 : 20) * sizeMultiplier;
  const foodCost = Math.round(
    foodQuality === "organic"
      ? foodBase * 1.6
      : foodQuality === "premium"
      ? foodBase * 1.25
      : foodBase
  );

  const insuranceCost = includeInsurance ? (isDog ? 38 : isCat ? 25 : 15) : 0;
  const groomingCost =
    (groomingFrequency === "monthly" ? (isDog ? 40 : 25) : 15) * sizeMultiplier;
  const toysAndMisc = Math.round(25 * sizeMultiplier);

  const totalMonthlyCost =
    foodCost + insuranceCost + Math.round(groomingCost) + toysAndMisc;
  const yearlyCost = totalMonthlyCost * 12;

  return (
    <div className="relative space-y-6 overflow-hidden rounded-3xl border border-teal-800/70 bg-linear-to-br from-teal-950 via-teal-900 to-slate-900 p-6 text-white shadow-xl sm:p-8">
      <div className="flex flex-col items-start justify-between gap-3 border-b border-white/10 pb-4 sm:flex-row sm:items-center">
        <div>
          <span className="mb-1 inline-flex items-center gap-1.5 rounded-full border border-teal-500/30 bg-teal-500/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-teal-200">
            📊 AI Financial Estimator
          </span>
          <h3 className="font-display text-2xl font-semibold">
            Monthly Pet Budget Breakdown
          </h3>
        </div>
        <div className="text-right">
          <span className="font-mono text-2xl font-bold text-teal-300 sm:text-3xl">
            ${totalMonthlyCost}
          </span>
          <span className="block text-xs font-medium text-teal-100/70">
            / month est.
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 text-xs sm:grid-cols-3">
        <div>
          <label className="mb-1.5 block font-bold uppercase tracking-wider text-slate-300">
            Diet / Food Quality
          </label>
          <select
            value={foodQuality}
            onChange={(e) => setFoodQuality(e.target.value as any)}
            className="w-full rounded-xl border border-slate-700 bg-slate-800 p-2 text-white outline-none focus:ring-2 focus:ring-teal-400"
          >
            <option value="standard">Standard Dry Food</option>
            <option value="premium">Premium Grain-Free</option>
            <option value="organic">Fresh Organic / Raw</option>
          </select>
        </div>

        <div>
          <label className="mb-1.5 block font-bold uppercase tracking-wider text-slate-300">
            Pet Health Insurance
          </label>
          <select
            value={includeInsurance ? "yes" : "no"}
            onChange={(e) => setIncludeInsurance(e.target.value === "yes")}
            className="w-full rounded-xl border border-slate-700 bg-slate-800 p-2 text-white outline-none focus:ring-2 focus:ring-teal-400"
          >
            <option value="yes">Included (~${insuranceCost}/mo)</option>
            <option value="no">Not Included ($0)</option>
          </select>
        </div>

        <div>
          <label className="mb-1.5 block font-bold uppercase tracking-wider text-slate-300">
            Grooming Care
          </label>
          <select
            value={groomingFrequency}
            onChange={(e) => setGroomingFrequency(e.target.value as any)}
            className="w-full rounded-xl border border-slate-700 bg-slate-800 p-2 text-white outline-none focus:ring-2 focus:ring-teal-400"
          >
            <option value="monthly">Monthly Professional</option>
            <option value="occasional">At Home / Basic</option>
          </select>
        </div>
      </div>

      <div className="space-y-3 pt-2 text-xs font-medium">
        <div>
          <div className="mb-1 flex justify-between text-slate-300">
            <span>🍲 Food, Treats &amp; Nutrition</span>
            <span className="font-bold text-white">${foodCost}/mo</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-2 rounded-full bg-coral-400 transition-all duration-300"
              style={{
                width: `${Math.min(100, (foodCost / totalMonthlyCost) * 100)}%`,
              }}
            />
          </div>
        </div>

        <div>
          <div className="mb-1 flex justify-between text-slate-300">
            <span>🏥 Routine Vet &amp; Insurance</span>
            <span className="font-bold text-white">${insuranceCost}/mo</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-2 rounded-full bg-teal-400 transition-all duration-300"
              style={{
                width: `${Math.min(
                  100,
                  (insuranceCost / totalMonthlyCost) * 100
                )}%`,
              }}
            />
          </div>
        </div>

        <div>
          <div className="mb-1 flex justify-between text-slate-300">
            <span>✂️ Grooming &amp; Bath Care</span>
            <span className="font-bold text-white">
              ${Math.round(groomingCost)}/mo
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-2 rounded-full bg-teal-500 transition-all duration-300"
              style={{
                width: `${Math.min(
                  100,
                  (groomingCost / totalMonthlyCost) * 100
                )}%`,
              }}
            />
          </div>
        </div>

        <div>
          <div className="mb-1 flex justify-between text-slate-300">
            <span>🧸 Toys, Leashes &amp; Emergency Fund</span>
            <span className="font-bold text-white">${toysAndMisc}/mo</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-2 rounded-full bg-emerald-400 transition-all duration-300"
              style={{
                width: `${Math.min(
                  100,
                  (toysAndMisc / totalMonthlyCost) * 100
                )}%`,
              }}
            />
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-white/10 pt-3 text-xs text-slate-400">
        <span>Estimated Annual Care Cost:</span>
        <span className="text-sm font-bold text-teal-300">
          ${yearlyCost.toLocaleString()} / year
        </span>
      </div>
    </div>
  );
}
