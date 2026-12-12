"use client";

import React, { useState, use, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import PageShell from "@/components/ui/PageShell";
import PetCard from "@/components/PetCard";
import LoadingSpinner from "@/components/LoadingSpinner";
import PetBudgetEstimator from "@/components/PetBudgetEstimator";
import AdoptionEligibilityModal from "@/components/AdoptionEligibilityModal";
import { useChat } from "@/context/ChatContext";
import { Reveal } from "@/components/ui/MotionPrimitives";

export default function PetDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = use(params);
  const petId = resolvedParams.id;
  const { startChatWithPet } = useChat();

  const {
    data: petData,
    isLoading: isPetLoading,
    isError: isPetError,
    error: petError,
    refetch,
  } = useQuery({
    queryKey: ["pet", petId],
    queryFn: async () => {
      const apiBaseUrl =
        process.env.NEXT_PUBLIC_API_URL ||
        "https://pawmatchai-server.onrender.com";
      const response = await axios.get(`${apiBaseUrl}/api/pets/${petId}`);
      return response.data.pet;
    },
  });

  const pet = petData;

  const { data: relatedData } = useQuery({
    queryKey: ["relatedPets", pet?.species, pet?.id],
    queryFn: async () => {
      if (!pet?.species) return { pets: [] };
      const apiBaseUrl =
        process.env.NEXT_PUBLIC_API_URL ||
        "https://pawmatchai-server.onrender.com";
      const response = await axios.get(`${apiBaseUrl}/api/pets`, {
        params: {
          species: pet.species,
          limit: 5,
        },
      });
      return response.data;
    },
    enabled: !!pet?.species,
  });

  const relatedPets = useMemo(() => {
    if (!relatedData?.pets || !pet) return [];
    return relatedData.pets.filter((p: any) => p.id !== pet.id).slice(0, 4);
  }, [relatedData, pet]);

  const [activeImage, setActiveImage] = useState("");
  const [isAdoptModalOpen, setIsAdoptModalOpen] = useState(false);
  const [isEligibilityOpen, setIsEligibilityOpen] = useState(false);
  const [applicantName, setApplicantName] = useState("");
  const [applicantEmail, setApplicantEmail] = useState("");
  const [applicantMessage, setApplicantMessage] = useState("");
  const [isApplicationSubmitted, setIsApplicationSubmitted] = useState(false);

  if (isPetLoading) {
    return (
      <PageShell
        variant="editorial"
        mainClassName="flex items-center justify-center"
      >
        <LoadingSpinner message="Fetching pet details..." />
      </PageShell>
    );
  }

  if (isPetError || !pet) {
    const isNotFound = (petError as any)?.response?.status === 404;
    return (
      <PageShell
        variant="editorial"
        mainClassName="flex flex-col items-center justify-center p-8"
      >
        <div className="editorial-card max-w-md p-8 text-center">
          <div className="mb-3 text-4xl">🐾</div>
          <h1 className="font-display mb-2 text-2xl font-semibold text-slate-800">
            {isNotFound ? "Pet Not Found" : "Unable to load pet profile"}
          </h1>
          <p className="mb-6 text-sm text-slate-600">
            {isNotFound
              ? "This companion has already found a home or is no longer listed."
              : "We couldn't load this profile right now. Please check your connection and try again."}
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {!isNotFound && (
              <button
                onClick={() => refetch()}
                className="btn-coral px-5 py-2.5 text-sm font-semibold"
              >
                Try Again
              </button>
            )}
            <Link
              href="/explore"
              className="btn-gradient inline-block px-6 py-2.5 text-sm font-semibold"
            >
              Back to Explore
            </Link>
          </div>
        </div>
      </PageShell>
    );
  }

  const allImages =
    pet.images && pet.images.length > 0 ? pet.images : [pet.image];

  const handleAdoptSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!applicantName || !applicantEmail) return;
    setIsApplicationSubmitted(true);
  };

  return (
    <PageShell
      variant="editorial"
      mainClassName="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8"
    >
      <div className="mb-8">
        <Link
          href="/explore"
          className="group inline-flex items-center gap-2 text-sm font-bold text-teal-700 transition-colors hover:text-teal-900"
        >
          <svg
            className="h-5 w-5 transition-transform group-hover:-translate-x-1"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10 19l-7-7m0 0l7-7m-7 7h18"
            />
          </svg>
          Back to Explore
        </Link>
      </div>

      <div className="mb-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-8">
          <Reveal className="editorial-card overflow-hidden p-4">
            <div className="relative mb-4 aspect-[16/10] overflow-hidden rounded-2xl bg-slate-100">
              <img
                src={activeImage || pet.image}
                alt={pet.name}
                className="h-full w-full object-cover"
              />
              <div className="absolute right-4 top-4 flex gap-2">
                <span className="rounded-full bg-linear-to-r from-teal-600 to-emerald-600 px-3.5 py-1 text-xs font-semibold text-white shadow-md">
                  {pet.species}
                </span>
                <span
                  className={`rounded-full bg-white/90 px-3.5 py-1 text-xs font-semibold shadow-md backdrop-blur-sm ${
                    pet.sex === "Male" ? "text-teal-700" : "text-coral-600"
                  }`}
                >
                  {pet.sex}
                </span>
              </div>
            </div>

            {allImages.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-2">
                {allImages.map((img: string, index: number) => (
                  <button
                    key={index}
                    onClick={() => setActiveImage(img)}
                    className={`relative h-16 w-24 shrink-0 overflow-hidden rounded-xl border-2 transition-all ${
                      activeImage === img || (!activeImage && index === 0)
                        ? "scale-95 border-teal-700 shadow-sm"
                        : "border-transparent opacity-75 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${pet.name} ${index + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </Reveal>

          <Reveal delay={0.05} className="editorial-card space-y-6 p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-6">
              <div>
                <div className="mb-1 flex items-center gap-2">
                  <span className="text-xs font-bold uppercase tracking-widest text-teal-600">
                    {pet.breed}
                  </span>
                </div>
                <h1 className="text-fluid-heading">{pet.name}</h1>
              </div>
              <div>
                <span className="block text-xs font-bold uppercase tracking-wider text-slate-400">
                  Adoption Fee
                </span>
                <span className="text-3xl font-black text-teal-700">
                  ${pet.fee}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4 text-center">
                <span className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-400">
                  Age
                </span>
                <span className="font-bold text-slate-800">{pet.age}</span>
              </div>
              <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4 text-center">
                <span className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-400">
                  Size
                </span>
                <span className="font-bold capitalize text-slate-800">
                  {pet.size}
                </span>
              </div>
              <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4 text-center">
                <span className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-400">
                  Weight
                </span>
                <span className="font-bold text-slate-800">{pet.weight}</span>
              </div>
              <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4 text-center">
                <span className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-400">
                  Gender
                </span>
                <span className="font-bold text-slate-800">{pet.sex}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-2 md:grid-cols-4">
              <div className="flex items-center gap-2.5 rounded-2xl border border-slate-100 bg-slate-50 p-3.5 text-sm">
                <span
                  className={`h-2.5 w-2.5 shrink-0 rounded-full ${
                    pet.vaccinated ? "bg-teal-500" : "bg-coral-400"
                  }`}
                />
                <span className="font-medium text-slate-600">
                  {pet.vaccinated ? "Vaccinated" : "Needs Vaccines"}
                </span>
              </div>
              <div className="flex items-center gap-2.5 rounded-2xl border border-slate-100 bg-slate-50 p-3.5 text-sm">
                <span
                  className={`h-2.5 w-2.5 shrink-0 rounded-full ${
                    pet.neutered ? "bg-teal-500" : "bg-coral-400"
                  }`}
                />
                <span className="font-medium text-slate-600">
                  {pet.neutered ? "Neutered" : "Not Neutered"}
                </span>
              </div>
              <div className="flex items-center gap-2.5 rounded-2xl border border-slate-100 bg-slate-50 p-3.5 text-sm">
                <span
                  className={`h-2.5 w-2.5 shrink-0 rounded-full ${
                    pet.goodWithKids ? "bg-teal-500" : "bg-coral-400"
                  }`}
                />
                <span className="font-medium text-slate-600">
                  {pet.goodWithKids ? "Good with Kids" : "No Small Kids"}
                </span>
              </div>
              <div className="flex items-center gap-2.5 rounded-2xl border border-slate-100 bg-slate-50 p-3.5 text-sm">
                <span
                  className={`h-2.5 w-2.5 shrink-0 rounded-full ${
                    pet.goodWithPets ? "bg-teal-500" : "bg-coral-400"
                  }`}
                />
                <span className="font-medium text-slate-600">
                  {pet.goodWithPets ? "Good with Pets" : "Single Pet"}
                </span>
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <h2 className="text-xl font-bold text-slate-800">
                About {pet.name}
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 md:text-base">
                {pet.description}
              </p>
            </div>

            {Array.isArray(pet.temperament) && pet.temperament.length > 0 && (
              <div className="space-y-3 pt-2">
                <h2 className="text-xl font-bold text-slate-800">
                  Temperament
                </h2>
                <div className="flex flex-wrap gap-2">
                  {pet.temperament.map((trait: string, index: number) => (
                    <span
                      key={index}
                      className="rounded-xl border border-teal-100 bg-teal-50 px-3.5 py-1.5 text-sm font-semibold text-teal-800 shadow-sm"
                    >
                      {trait}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-6 rounded-2xl border border-teal-100 bg-linear-to-br from-teal-50 to-emerald-50/50 p-5">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-600 text-white shadow-md">
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2.5}
                      d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-teal-900 md:text-base">
                    Ask Paws about {pet.name}
                  </h3>
                  <p className="text-xs font-semibold text-teal-700">
                    AI Assistant powered by PawMatchAI
                  </p>
                </div>
              </div>
              <p className="mb-4 text-sm text-teal-800">
                Have questions about {pet.name}? Ask Paws anything about their
                personality, adoption process, or how to prepare your home!
              </p>
              <button
                onClick={() => startChatWithPet(pet)}
                className="btn-gradient flex w-full items-center justify-center gap-2 py-3 font-bold shadow-sm"
              >
                <span>🐾</span> Chat with Paws about {pet.name}
              </button>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <PetBudgetEstimator
              species={pet.species}
              size={pet.size}
              weight={pet.weight}
            />
          </Reveal>
        </div>

        <div className="sticky top-24 lg:col-span-4">
          <Reveal delay={0.1} className="editorial-card space-y-6 p-6 text-center md:p-8">
            <div className="space-y-1">
              <span className="block text-xs font-bold uppercase tracking-widest text-slate-400">
                Available At
              </span>
              <span className="text-xl font-bold text-slate-800">
                {pet.location}
              </span>
            </div>

            <div className="space-y-3 border-t border-slate-100 pt-6">
              <p className="mb-3 text-sm leading-relaxed text-slate-500">
                Ready to welcome {pet.name} into your home? Start the secure
                matching and adoption inquiry process today.
              </p>

              <button
                onClick={() => setIsAdoptModalOpen(true)}
                className="btn-gradient w-full cursor-pointer py-4 text-sm font-bold uppercase tracking-wider shadow-md hover:shadow-lg"
              >
                Adopt {pet.name} Now
              </button>

              <button
                type="button"
                onClick={() => setIsEligibilityOpen(true)}
                className="btn-ivory w-full cursor-pointer py-3 text-xs font-bold uppercase tracking-wider"
              >
                📜 Check Adoption Readiness
              </button>
            </div>
          </Reveal>
        </div>
      </div>

      {relatedPets.length > 0 && (
        <section className="border-t border-slate-200/60 pt-16">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-semibold text-slate-800 md:text-3xl">
                Similar Pets Nearby
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Explore other adorable {pet.species.toLowerCase()}s looking for
                a family.
              </p>
            </div>
            <Link
              href="/explore"
              className="text-sm font-bold text-teal-700 transition-colors hover:text-teal-900"
            >
              View All Pets →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {relatedPets.map((p: any) => (
              <PetCard key={p.id || p._id} pet={p} />
            ))}
          </div>
        </section>
      )}

      {/* Adoption Inquiry Modal */}
      <AnimatePresence>
        {isAdoptModalOpen && (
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
              className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-2xl"
            >
              <div className="flex items-center justify-between bg-linear-to-r from-teal-600 to-emerald-600 px-6 py-5 text-white">
                <div>
                  <h2 className="text-xl font-bold">Adopt {pet.name}</h2>
                  <p className="text-xs text-teal-100">
                    Start your adoption application
                  </p>
                </div>
                <button
                  onClick={() => {
                    setIsAdoptModalOpen(false);
                    setIsApplicationSubmitted(false);
                  }}
                  className="text-white transition-colors hover:text-teal-100"
                >
                  <svg
                    className="h-6 w-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>

              <div className="p-6">
                {isApplicationSubmitted ? (
                  <div className="space-y-4 py-6 text-center">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-teal-50 text-teal-700 shadow-sm">
                      <svg
                        className="h-8 w-8"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                    <h3 className="text-lg font-bold text-slate-800">
                      Application Submitted!
                    </h3>
                    <p className="text-sm text-slate-600">
                      Thank you for applying to adopt {pet.name}! Our shelter
                      coordinators will review your matching criteria and
                      contact you within 24–48 hours.
                    </p>
                    <button
                      onClick={() => {
                        setIsAdoptModalOpen(false);
                        setIsApplicationSubmitted(false);
                        setApplicantName("");
                        setApplicantEmail("");
                        setApplicantMessage("");
                      }}
                      className="btn-gradient cursor-pointer px-6 py-2.5 text-sm font-semibold"
                    >
                      Close Window
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleAdoptSubmit} className="space-y-4">
                    <div className="space-y-1">
                      <label
                        htmlFor="modal-name"
                        className="text-xs font-bold uppercase tracking-wider text-slate-500"
                      >
                        Your Full Name
                      </label>
                      <input
                        id="modal-name"
                        type="text"
                        required
                        value={applicantName}
                        onChange={(e) => setApplicantName(e.target.value)}
                        placeholder="Jane Doe"
                        className="w-full rounded-full border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-800 placeholder-slate-400 transition-all focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500"
                      />
                    </div>

                    <div className="space-y-1">
                      <label
                        htmlFor="modal-email"
                        className="text-xs font-bold uppercase tracking-wider text-slate-500"
                      >
                        Email Address
                      </label>
                      <input
                        id="modal-email"
                        type="email"
                        required
                        value={applicantEmail}
                        onChange={(e) => setApplicantEmail(e.target.value)}
                        placeholder="jane@example.com"
                        className="w-full rounded-full border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-800 placeholder-slate-400 transition-all focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500"
                      />
                    </div>

                    <div className="space-y-1">
                      <label
                        htmlFor="modal-msg"
                        className="text-xs font-bold uppercase tracking-wider text-slate-500"
                      >
                        Why are you a good match?
                      </label>
                      <textarea
                        id="modal-msg"
                        rows={4}
                        value={applicantMessage}
                        onChange={(e) => setApplicantMessage(e.target.value)}
                        placeholder="Share a bit about your home environment, experience, and why you want to adopt..."
                        className="w-full resize-none rounded-3xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-800 placeholder-slate-400 transition-all focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500"
                      />
                    </div>

                    <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
                      <button
                        type="button"
                        onClick={() => setIsAdoptModalOpen(false)}
                        className="cursor-pointer px-4 py-2 font-semibold text-slate-500 transition-colors hover:text-slate-800"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="btn-gradient cursor-pointer px-6 py-2.5 text-sm font-bold shadow-md"
                      >
                        Submit Application
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AdoptionEligibilityModal
        isOpen={isEligibilityOpen}
        onClose={() => setIsEligibilityOpen(false)}
      />
    </PageShell>
  );
}
