"use client";

import React, { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { AnimatePresence, motion } from "framer-motion";
import PageShell from "@/components/ui/PageShell";
import PetCard from "@/components/PetCard";
import LoadingSpinner from "@/components/LoadingSpinner";
import ShelterMapLocator from "@/components/ShelterMapLocator";
import PetComparator, { PetForComparison } from "@/components/PetComparator";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";

function normalizeSpecies(raw: string | null): string {
  if (!raw) return "";
  const lower = raw.toLowerCase();
  if (lower.startsWith("dog")) return "dog";
  if (lower.startsWith("cat")) return "cat";
  return "";
}

function ExploreContent() {
  const searchParams = useSearchParams();
  const initialSearch = searchParams.get("search") || "";
  const initialSpecies = normalizeSpecies(searchParams.get("species"));

  const [viewMode, setViewMode] = useState<"grid" | "map">("grid");
  const [search, setSearch] = useState(initialSearch);
  const [species, setSpecies] = useState(initialSpecies);
  const [ageRange, setAgeRange] = useState("");
  const [size, setSize] = useState("");
  const [location, setLocation] = useState("");
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);
  const [comparedPets, setComparedPets] = useState<PetForComparison[]>([]);
  const [isComparatorOpen, setIsComparatorOpen] = useState(false);

  const toggleComparePet = (pet: any) => {
    const petId = pet.id || pet._id;
    setComparedPets((prev) => {
      const exists = prev.some((p) => p.id === petId);
      if (exists) return prev.filter((p) => p.id !== petId);
      if (prev.length >= 3) return [...prev.slice(1), { ...pet, id: petId }];
      return [...prev, { ...pet, id: petId }];
    });
  };

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: [
      "pets",
      { search, species, ageRange, size, location, sort, page },
    ],
    queryFn: async () => {
      const apiBaseUrl =
        process.env.NEXT_PUBLIC_API_URL ||
        "https://pawmatchai-server.onrender.com";
      const response = await axios.get(`${apiBaseUrl}/api/pets`, {
        params: {
          search,
          species,
          ageRange,
          size,
          location,
          sort,
          page,
          limit: 8,
        },
      });
      return response.data;
    },
    placeholderData: (keepPreviousData) => keepPreviousData,
  });

  const clearFilters = () => {
    setSearch("");
    setSpecies("");
    setAgeRange("");
    setSize("");
    setLocation("");
    setSort("newest");
    setPage(1);
  };

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-12 sm:px-6 lg:px-8">
      {/* Banner Section */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative mb-8 overflow-hidden rounded-3xl bg-linear-to-r from-teal-700 to-emerald-600 p-8 text-white shadow-lg md:p-12"
      >
        <div className="pointer-events-none absolute top-0 right-0 translate-x-12 -translate-y-12 opacity-10">
          <svg className="h-96 w-96" fill="currentColor" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="40" />
          </svg>
        </div>
        <div className="relative z-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="rounded-full border border-teal-400/20 bg-teal-500/30 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-teal-100">
              Find Your Friend
            </span>
            <h1 className="font-display mt-4 mb-4 text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              Explore Our Adorable Pets
            </h1>
            <p className="mt-3 text-lg font-medium text-teal-100">
              Every pet deserves a loving home. Filter by species, age, and size
              to meet your perfect match.
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 rounded-2xl border border-white/20 bg-white/20 p-1.5 backdrop-blur-md">
            <button
              onClick={() => setViewMode("grid")}
              className={`rounded-xl px-4 py-2 text-xs font-bold transition-all ${
                viewMode === "grid"
                  ? "bg-white text-teal-900 shadow-md"
                  : "text-white hover:bg-white/10"
              }`}
            >
              📋 Pet Listings Grid
            </button>
            <button
              onClick={() => setViewMode("map")}
              className={`rounded-xl px-4 py-2 text-xs font-bold transition-all ${
                viewMode === "map"
                  ? "bg-coral-400 font-black text-white shadow-md"
                  : "text-white hover:bg-white/10"
              }`}
            >
              📍 GPS Shelter Map
            </button>
          </div>
        </div>
      </motion.div>

      <AnimatePresence mode="wait">
        {viewMode === "map" && (
          <motion.div
            key="map-panel"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="mb-8"
          >
            <ShelterMapLocator />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Filters & Search */}
      <section className="editorial-card mb-10 p-6 md:p-8">
        <div className="grid grid-cols-1 gap-6">
          <div className="relative mx-auto w-full max-w-xl">
            <label htmlFor="search" className="sr-only">
              Search pets
            </label>
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5">
              <svg
                className="h-5 w-5 text-slate-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
            <input
              id="search"
              type="search"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search by name, breed, location..."
              className="w-full rounded-full border border-slate-200 bg-slate-50 py-3 pr-4 pl-10 text-slate-800 placeholder-slate-400 transition-all duration-200 focus:border-transparent focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>

          <div className="grid grid-cols-2 items-end gap-4 md:grid-cols-5">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="species"
                className="text-xs font-bold uppercase tracking-wider text-slate-500"
              >
                Species
              </label>
              <select
                id="species"
                value={species}
                onChange={(e) => {
                  setSpecies(e.target.value);
                  setPage(1);
                }}
                className="w-full rounded-full border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-700 transition-all duration-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500"
              >
                <option value="">All Species</option>
                <option value="dog">Dogs</option>
                <option value="cat">Cats</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="age"
                className="text-xs font-bold uppercase tracking-wider text-slate-500"
              >
                Age Range
              </label>
              <select
                id="age"
                value={ageRange}
                onChange={(e) => {
                  setAgeRange(e.target.value);
                  setPage(1);
                }}
                className="w-full rounded-full border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-700 transition-all duration-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500"
              >
                <option value="">All Ages</option>
                <option value="puppy">Puppy / Kitten (&lt;1 yr)</option>
                <option value="young">Young (1-3 yrs)</option>
                <option value="adult">Adult (3-7 yrs)</option>
                <option value="senior">Senior (7+ yrs)</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="size"
                className="text-xs font-bold uppercase tracking-wider text-slate-500"
              >
                Size
              </label>
              <select
                id="size"
                value={size}
                onChange={(e) => {
                  setSize(e.target.value);
                  setPage(1);
                }}
                className="w-full rounded-full border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-700 transition-all duration-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500"
              >
                <option value="">All Sizes</option>
                <option value="small">Small (under 15 lbs)</option>
                <option value="medium">Medium (15-50 lbs)</option>
                <option value="large">Large (over 50 lbs)</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="location"
                className="text-xs font-bold uppercase tracking-wider text-slate-500"
              >
                Location
              </label>
              <select
                id="location"
                value={location}
                onChange={(e) => {
                  setLocation(e.target.value);
                  setPage(1);
                }}
                className="w-full rounded-full border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-700 transition-all duration-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500"
              >
                <option value="">Anywhere</option>
                <option value="nearby">Near Me (Same State)</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="sort"
                className="text-xs font-bold uppercase tracking-wider text-slate-500"
              >
                Sort By
              </label>
              <select
                id="sort"
                value={sort}
                onChange={(e) => {
                  setSort(e.target.value);
                  setPage(1);
                }}
                className="w-full rounded-full border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-700 transition-all duration-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500"
              >
                <option value="newest">Newest Listed</option>
                <option value="closest">Closest Location</option>
                <option value="youngest">Youngest Age</option>
              </select>
            </div>
          </div>

          {(search ||
            species ||
            ageRange ||
            size ||
            location ||
            sort !== "newest") && (
            <div className="flex justify-end pt-2">
              <button
                onClick={clearFilters}
                className="flex cursor-pointer items-center gap-1.5 text-xs font-bold text-teal-600 transition-colors hover:text-teal-800"
              >
                <svg
                  className="h-3.5 w-3.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                  />
                </svg>
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {isLoading ? (
        <LoadingSpinner message="Searching for pets..." />
      ) : isError ? (
        <div className="mx-auto max-w-md rounded-3xl border border-coral-200 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-coral-50 text-3xl">
            🐾
          </div>
          <h3 className="mb-2 text-lg font-bold text-slate-800">
            Listings are taking a moment to load
          </h3>
          <p className="mb-6 text-sm leading-relaxed text-slate-500">
            We couldn&apos;t reach our shelter directory right now. Please check
            your internet connection and try again.
          </p>
          <button
            onClick={() => refetch()}
            className="btn-coral px-6 py-2.5 text-sm font-semibold"
          >
            Try Again
          </button>
        </div>
      ) : (
        <>
          <div className="mb-6 flex items-center justify-between">
            <p className="text-sm font-medium text-slate-600">
              Showing{" "}
              <span className="font-bold text-slate-800">
                {data?.pets?.length || 0}
              </span>{" "}
              of{" "}
              <span className="font-bold text-slate-800">
                {data?.totalCount || 0}
              </span>{" "}
              pets available
            </p>
          </div>

          {data?.pets?.length > 0 ? (
            <StaggerContainer className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {data.pets.map((pet: any) => {
                const petId = pet.id || pet._id;
                return (
                  <StaggerItem key={petId}>
                    <PetCard
                      pet={pet}
                      isCompared={comparedPets.some((p) => p.id === petId)}
                      onToggleCompare={toggleComparePet}
                    />
                  </StaggerItem>
                );
              })}
            </StaggerContainer>
          ) : (
            <div className="editorial-card mx-auto max-w-md p-12 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-slate-100">
                <svg
                  className="h-8 w-8 text-slate-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="mb-1 text-lg font-bold text-slate-800">
                No pets found
              </h3>
              <p className="mb-6 text-sm text-slate-500">
                We couldn&apos;t find any pets matching your criteria. Try
                adjusting or clearing your filters.
              </p>
              <button
                onClick={clearFilters}
                className="btn-gradient px-6 py-2.5 text-sm font-semibold"
              >
                Reset Filters
              </button>
            </div>
          )}

          {data?.totalPages > 1 && (
            <nav
              className="mt-12 flex items-center justify-center gap-1.5"
              aria-label="Pagination"
            >
              <button
                onClick={() => handlePageChange(Math.max(1, page - 1))}
                disabled={page === 1}
                className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Previous
              </button>

              {[...Array(data.totalPages)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => handlePageChange(i + 1)}
                  className={`flex h-10 w-10 items-center justify-center rounded-xl text-sm font-bold transition-all ${
                    page === i + 1
                      ? "btn-gradient shadow-md shadow-teal-700/20"
                      : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  {i + 1}
                </button>
              ))}

              <button
                onClick={() =>
                  handlePageChange(Math.min(data.totalPages, page + 1))
                }
                disabled={page === data.totalPages}
                className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Next
              </button>
            </nav>
          )}
        </>
      )}

      {/* Floating Compare Bar */}
      <AnimatePresence>
        {comparedPets.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            className="fixed bottom-6 left-1/2 z-40 flex -translate-x-1/2 items-center gap-3 rounded-full border border-teal-200 bg-white/95 px-5 py-2.5 shadow-2xl backdrop-blur-md"
          >
            <span className="text-xs font-bold text-slate-700 sm:text-sm">
              ⚖️ {comparedPets.length}/3 Selected
            </span>
            <button
              onClick={() => setIsComparatorOpen(true)}
              className="btn-gradient px-4 py-1.5 text-xs font-bold"
            >
              Compare Now
            </button>
            <button
              onClick={() => setComparedPets([])}
              className="text-xs font-semibold text-slate-400 transition-colors hover:text-coral-500"
            >
              Clear
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <PetComparator
        isOpen={isComparatorOpen}
        onClose={() => setIsComparatorOpen(false)}
        selectedPets={comparedPets}
        onRemovePet={(id) =>
          setComparedPets((prev) => prev.filter((p) => p.id !== id))
        }
      />
    </main>
  );
}

export default function ExplorePage() {
  return (
    <PageShell variant="editorial">
      <Suspense fallback={<LoadingSpinner message="Loading explore page..." />}>
        <ExploreContent />
      </Suspense>
    </PageShell>
  );
}
