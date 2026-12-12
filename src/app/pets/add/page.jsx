"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { AnimatePresence, motion } from "framer-motion";
import ProtectedRoute from "@/components/ProtectedRoute";
import PageShell from "@/components/ui/PageShell";
import { useAuth } from "@/context/AuthContext";
import { Reveal } from "@/components/ui/MotionPrimitives";

export default function AddPetPage() {
  const router = useRouter();
  const { user } = useAuth();

  const [formData, setFormData] = useState({
    name: "",
    breed: "",
    species: "Dog",
    age: "",
    size: "Medium",
    weight: "",
    gender: "Unknown",
    location: "",
    fee: "",
    shortDescription: "",
    fullDescription: "",
    imageUrl: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  const handleAIAnalyze = async () => {
    const targetUrl =
      formData.imageUrl.trim() ||
      "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=800";

    setIsAnalyzing(true);
    try {
      const apiBaseUrl =
        process.env.NEXT_PUBLIC_API_URL ||
        "https://pawmatchai-server.onrender.com";

      const res = await axios.post(`${apiBaseUrl}/api/ai/analyze-image`, {
        imageUrl: targetUrl,
      });

      if (res.data?.success && res.data?.analysis) {
        const a = res.data.analysis;
        setFormData((prev) => ({
          ...prev,
          name: a.name || prev.name,
          species: a.species || prev.species,
          breed: a.breed || prev.breed,
          age: a.age || prev.age,
          size: a.size
            ? a.size.charAt(0).toUpperCase() + a.size.slice(1)
            : prev.size,
          weight: a.weight || prev.weight,
          gender: a.sex || prev.gender,
          shortDescription:
            a.description?.slice(0, 95) || prev.shortDescription,
          fullDescription: a.description || prev.fullDescription,
          imageUrl: prev.imageUrl || targetUrl,
        }));
        setToastMessage("✨ AI analyzed the photo & filled the fields!");
        setTimeout(() => setToastMessage(""), 3000);
      }
    } catch (err) {
      console.error("AI Analysis failed:", err);
      setErrors((prev) => ({
        ...prev,
        submit: "AI image analysis is temporarily unavailable. Please fill fields manually.",
      }));
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.breed.trim()) newErrors.breed = "Breed is required";
    if (!formData.age.trim())
      newErrors.age = "Age is required (e.g. '2 years')";
    if (!formData.weight.trim())
      newErrors.weight = "Weight is required (e.g. '45 lbs')";
    if (!formData.location.trim()) newErrors.location = "Location is required";
    if (!formData.fee.trim()) newErrors.fee = "Adoption fee is required";
    if (!formData.shortDescription.trim())
      newErrors.shortDescription = "Short description is required";
    if (formData.shortDescription.length > 100)
      newErrors.shortDescription = "Keep it under 100 characters";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const apiBaseUrl =
        process.env.NEXT_PUBLIC_API_URL ||
        "https://pawmatchai-server.onrender.com";

      const description = formData.fullDescription.trim()
        ? `${formData.shortDescription}\n\n${formData.fullDescription}`
        : formData.shortDescription;

      const payload = {
        name: formData.name,
        breed: formData.breed,
        species: formData.species,
        age: formData.age,
        location: formData.location,
        fee: Number(formData.fee),
        image:
          formData.imageUrl ||
          "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=800",
        size: formData.size.toLowerCase(),
        sex: formData.gender,
        description,
        weight: formData.weight,
      };

      await axios.post(`${apiBaseUrl}/api/pets`, payload, {
        headers: user?.token
          ? { Authorization: `Bearer ${user.token}` }
          : undefined,
      });

      setToastMessage("Pet successfully added!");

      setTimeout(() => {
        router.push("/pets/manage");
      }, 1500);
    } catch (error) {
      console.error("Failed to add pet:", error);
      const serverMessage = error.response?.data?.message;
      setErrors({
        submit: serverMessage
          ? `Could not save listing: ${serverMessage}`
          : "We couldn't save this pet listing right now. Please wait a moment and try again.",
      });
      setIsSubmitting(false);
    }
  };

  return (
    <ProtectedRoute>
      <PageShell
        variant="editorial"
        mainClassName="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 lg:px-8"
      >
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12 }}
              className="btn-gradient fixed right-4 top-24 z-50 flex items-center gap-3 rounded-xl px-6 py-4 shadow-2xl sm:right-8"
            >
              <svg
                className="h-6 w-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span className="font-bold">{toastMessage}</span>
            </motion.div>
          )}
        </AnimatePresence>

        <Reveal className="mb-8">
          <h1 className="font-display text-3xl font-semibold tracking-tight text-slate-800 sm:text-4xl">
            Add a Pet
          </h1>
          <p className="mt-2 text-slate-500">
            Create a new listing to help a furry friend find their forever home.
          </p>
        </Reveal>

        <Reveal delay={0.05} className="editorial-card overflow-hidden">
          <div className="p-6 sm:p-10">
            {errors.submit && (
              <div className="mb-8 flex items-center gap-2 rounded-xl border border-coral-200 bg-coral-50 p-4 text-sm font-medium text-coral-600">
                <svg
                  className="h-5 w-5 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                  />
                </svg>
                {errors.submit}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-8">
              <div>
                <h3 className="mb-4 border-b border-slate-100 pb-2 text-lg font-bold text-slate-800">
                  Basic Information
                </h3>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div className="space-y-1">
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                      Pet Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Luna"
                      className={`w-full rounded-full border bg-slate-50 px-4 py-3 text-sm text-slate-800 transition-all focus:bg-white focus:outline-none focus:ring-2 ${
                        errors.name
                          ? "border-coral-300 focus:ring-coral-500"
                          : "border-slate-200 focus:ring-teal-500"
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs font-medium text-coral-500">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1">
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                      Species
                    </label>
                    <select
                      name="species"
                      value={formData.species}
                      onChange={handleChange}
                      className="w-full rounded-full border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 transition-all focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500"
                    >
                      <option value="Dog">Dog</option>
                      <option value="Cat">Cat</option>
                      <option value="Bird">Bird</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                      Breed
                    </label>
                    <input
                      type="text"
                      name="breed"
                      value={formData.breed}
                      onChange={handleChange}
                      placeholder="e.g. Golden Retriever"
                      className={`w-full rounded-full border bg-slate-50 px-4 py-3 text-sm text-slate-800 transition-all focus:bg-white focus:outline-none focus:ring-2 ${
                        errors.breed
                          ? "border-coral-300 focus:ring-coral-500"
                          : "border-slate-200 focus:ring-teal-500"
                      }`}
                    />
                    {errors.breed && (
                      <p className="mt-1 text-xs font-medium text-coral-500">
                        {errors.breed}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1">
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                      Age
                    </label>
                    <input
                      type="text"
                      name="age"
                      value={formData.age}
                      onChange={handleChange}
                      placeholder="e.g. 2 years, 3 months"
                      className={`w-full rounded-full border bg-slate-50 px-4 py-3 text-sm text-slate-800 transition-all focus:bg-white focus:outline-none focus:ring-2 ${
                        errors.age
                          ? "border-coral-300 focus:ring-coral-500"
                          : "border-slate-200 focus:ring-teal-500"
                      }`}
                    />
                    {errors.age && (
                      <p className="mt-1 text-xs font-medium text-coral-500">
                        {errors.age}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1">
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                      Size
                    </label>
                    <select
                      name="size"
                      value={formData.size}
                      onChange={handleChange}
                      className="w-full rounded-full border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 transition-all focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500"
                    >
                      <option value="Small">Small (0-15 lbs)</option>
                      <option value="Medium">Medium (16-40 lbs)</option>
                      <option value="Large">Large (41-100 lbs)</option>
                      <option value="Extra Large">Extra Large (101+ lbs)</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                      Weight
                    </label>
                    <input
                      type="text"
                      name="weight"
                      value={formData.weight}
                      onChange={handleChange}
                      placeholder="e.g. 45 lbs"
                      className={`w-full rounded-full border bg-slate-50 px-4 py-3 text-sm text-slate-800 transition-all focus:bg-white focus:outline-none focus:ring-2 ${
                        errors.weight
                          ? "border-coral-300 focus:ring-coral-500"
                          : "border-slate-200 focus:ring-teal-500"
                      }`}
                    />
                    {errors.weight && (
                      <p className="mt-1 text-xs font-medium text-coral-500">
                        {errors.weight}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1">
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                      Gender
                    </label>
                    <select
                      name="gender"
                      value={formData.gender}
                      onChange={handleChange}
                      className="w-full rounded-full border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 transition-all focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500"
                    >
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Unknown">Unknown</option>
                    </select>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="mb-4 border-b border-slate-100 pb-2 text-lg font-bold text-slate-800">
                  Adoption Details
                </h3>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div className="space-y-1">
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                      Location (City, State)
                    </label>
                    <input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      placeholder="e.g. Austin, TX"
                      className={`w-full rounded-full border bg-slate-50 px-4 py-3 text-sm text-slate-800 transition-all focus:bg-white focus:outline-none focus:ring-2 ${
                        errors.location
                          ? "border-coral-300 focus:ring-coral-500"
                          : "border-slate-200 focus:ring-teal-500"
                      }`}
                    />
                    {errors.location && (
                      <p className="mt-1 text-xs font-medium text-coral-500">
                        {errors.location}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1">
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                      Adoption Fee ($)
                    </label>
                    <input
                      type="text"
                      name="fee"
                      value={formData.fee}
                      onChange={handleChange}
                      placeholder="e.g. 150"
                      className={`w-full rounded-full border bg-slate-50 px-4 py-3 text-sm text-slate-800 transition-all focus:bg-white focus:outline-none focus:ring-2 ${
                        errors.fee
                          ? "border-coral-300 focus:ring-coral-500"
                          : "border-slate-200 focus:ring-teal-500"
                      }`}
                    />
                    {errors.fee && (
                      <p className="mt-1 text-xs font-medium text-coral-500">
                        {errors.fee}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2 rounded-2xl border border-teal-100/80 bg-linear-to-r from-teal-50 to-slate-50 p-4 sm:col-span-2">
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                      <div>
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-700">
                          ✨ AI Vision Auto-Fill
                        </span>
                        <p className="mt-0.5 text-xs text-slate-600">
                          Paste an image URL below and click analyze to
                          auto-detect breed, age, size, weight &amp; traits!
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={handleAIAnalyze}
                        disabled={isAnalyzing}
                        className="btn-gradient flex shrink-0 items-center justify-center gap-2 px-4 py-2 text-xs font-bold shadow-sm disabled:opacity-50"
                      >
                        {isAnalyzing ? (
                          <>
                            <svg
                              className="h-3.5 w-3.5 animate-spin text-white"
                              viewBox="0 0 24 24"
                            >
                              <circle
                                className="opacity-25"
                                cx="12"
                                cy="12"
                                r="10"
                                stroke="currentColor"
                                strokeWidth="4"
                                fill="none"
                              />
                              <path
                                className="opacity-75"
                                fill="currentColor"
                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                              />
                            </svg>
                            Analyzing Image...
                          </>
                        ) : (
                          <span>✨ Auto-Fill with AI</span>
                        )}
                      </button>
                    </div>
                    <input
                      type="url"
                      name="imageUrl"
                      value={formData.imageUrl}
                      onChange={handleChange}
                      placeholder="https://example.com/pet-image.jpg"
                      className="w-full rounded-full border border-teal-200 bg-white px-4 py-3 text-sm text-slate-800 shadow-inner transition-all focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                    <p className="text-xs text-slate-400">
                      Leave blank to use a default pet image.
                    </p>
                  </div>

                  <div className="space-y-1 sm:col-span-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                      Short Description
                    </label>
                    <input
                      type="text"
                      name="shortDescription"
                      value={formData.shortDescription}
                      onChange={handleChange}
                      placeholder="A brief, catchy intro for this pet..."
                      className={`w-full rounded-full border bg-slate-50 px-4 py-3 text-sm text-slate-800 transition-all focus:bg-white focus:outline-none focus:ring-2 ${
                        errors.shortDescription
                          ? "border-coral-300 focus:ring-coral-500"
                          : "border-slate-200 focus:ring-teal-500"
                      }`}
                    />
                    <div className="mt-1 flex items-center justify-between">
                      {errors.shortDescription ? (
                        <p className="text-xs font-medium text-coral-500">
                          {errors.shortDescription}
                        </p>
                      ) : (
                        <div />
                      )}
                      <p
                        className={`text-xs ${
                          formData.shortDescription.length > 100
                            ? "text-coral-500"
                            : "text-slate-400"
                        }`}
                      >
                        {formData.shortDescription.length}/100
                      </p>
                    </div>
                  </div>

                  <div className="space-y-1 sm:col-span-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                      Full Description (Optional)
                    </label>
                    <textarea
                      name="fullDescription"
                      value={formData.fullDescription}
                      onChange={handleChange}
                      placeholder="Tell us everything about this pet's personality, history, and needs..."
                      rows={4}
                      className="w-full resize-none rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 transition-all focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => router.back()}
                  className="rounded-full bg-slate-100 px-6 py-3.5 font-bold text-slate-700 shadow-sm transition-colors hover:bg-slate-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-gradient flex min-w-[160px] items-center justify-center px-8 py-3.5 font-bold shadow-md disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isSubmitting ? "Saving..." : "List Pet"}
                </button>
              </div>
            </form>
          </div>
        </Reveal>
      </PageShell>
    </ProtectedRoute>
  );
}
