"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { AnimatePresence, motion } from "framer-motion";
import ProtectedRoute from "@/components/ProtectedRoute";
import PageShell from "@/components/ui/PageShell";
import LoadingSpinner from "@/components/LoadingSpinner";
import { Reveal } from "@/components/ui/MotionPrimitives";

export default function ManagePetsPage() {
  const queryClient = useQueryClient();
  const [petToDelete, setPetToDelete] = useState(null);

  const {
    data: pets = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["myPets"],
    queryFn: async () => {
      try {
        const apiBaseUrl =
          process.env.NEXT_PUBLIC_API_URL ||
          "https://pawmatchai-server.onrender.com";
        const response = await axios.get(`${apiBaseUrl}/api/pets/mine`, {
          headers: { Authorization: `Bearer mock-token` },
        });
        return response.data.pets || [];
      } catch (err) {
        console.warn(
          "Could not load user pets, showing empty state for UI."
        );
        return [];
      }
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      const apiBaseUrl =
        process.env.NEXT_PUBLIC_API_URL ||
        "https://pawmatchai-server.onrender.com";
      await axios.delete(`${apiBaseUrl}/api/pets/${id}`);
    },
    onMutate: async (deletedId) => {
      await queryClient.cancelQueries({ queryKey: ["myPets"] });
      const previousPets = queryClient.getQueryData(["myPets"]);
      queryClient.setQueryData(["myPets"], (old) =>
        old ? old.filter((pet) => pet.id !== deletedId) : []
      );
      return { previousPets };
    },
    onError: (err, deletedId, context) => {
      console.error("Delete failed, rolling back.");
      queryClient.setQueryData(["myPets"], context.previousPets);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["myPets"] });
      setPetToDelete(null);
    },
  });

  const handleDeleteConfirm = () => {
    if (petToDelete) {
      deleteMutation.mutate(petToDelete.id);
    }
  };

  const getStatusStyle = (status) => {
    switch (status?.toLowerCase()) {
      case "available":
        return "bg-teal-50 text-teal-700 border-teal-200";
      case "pending":
        return "bg-coral-50 text-coral-600 border-coral-200";
      case "adopted":
        return "bg-teal-100 text-teal-800 border-teal-200";
      default:
        return "bg-slate-100 text-slate-700 border-slate-200";
    }
  };

  return (
    <ProtectedRoute>
      <PageShell
        variant="editorial"
        mainClassName="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8"
      >
        <AnimatePresence>
          {petToDelete && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.94, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="editorial-card w-full max-w-sm p-8 shadow-2xl"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-coral-100 text-coral-600">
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
                      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-slate-800">
                  Delete Listing?
                </h3>
                <p className="mt-2 text-sm text-slate-500">
                  Are you sure you want to delete{" "}
                  <span className="font-bold text-slate-700">
                    {petToDelete.name}
                  </span>
                  ? This action cannot be undone.
                </p>
                <div className="mt-8 flex gap-3">
                  <button
                    onClick={() => setPetToDelete(null)}
                    className="flex-1 rounded-full bg-slate-100 py-3 font-bold text-slate-700 transition-colors hover:bg-slate-200"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleDeleteConfirm}
                    className="btn-coral flex-1 py-3 font-bold shadow-sm"
                  >
                    Delete
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <Reveal className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h1 className="font-display text-3xl font-semibold tracking-tight text-slate-800 sm:text-4xl">
              Manage My Pets
            </h1>
            <p className="mt-2 text-slate-500">
              View, edit, and manage your current adoption listings.
            </p>
          </div>
          <Link
            href="/pets/add"
            className="btn-gradient inline-flex shrink-0 items-center justify-center gap-2 px-6 py-3 font-bold shadow-sm"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 6v6m0 0v6m0-6h6m-6 0H6"
              />
            </svg>
            Add New Pet
          </Link>
        </Reveal>

        <Reveal delay={0.05} className="editorial-card overflow-hidden">
          {isLoading ? (
            <LoadingSpinner message="Loading your pets..." />
          ) : isError || pets.length === 0 ? (
            <div className="flex flex-col items-center justify-center p-16 text-center">
              <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-slate-50">
                <svg
                  className="h-12 w-12 text-slate-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5"
                  />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-bold text-slate-800">
                No pets listed yet
              </h3>
              <p className="mb-8 max-w-sm text-slate-500">
                You haven&apos;t added any pets for adoption yet. Start by
                creating your first listing!
              </p>
              <Link
                href="/pets/add"
                className="btn-gradient px-8 py-3.5 font-bold shadow-sm"
              >
                Add Your First Pet
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="hidden w-full border-collapse text-left md:table">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50">
                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">
                      Pet
                    </th>
                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">
                      Status
                    </th>
                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">
                      Date Added
                    </th>
                    <th className="px-6 py-4 text-right text-xs font-bold uppercase tracking-wider text-slate-500">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {pets.map((pet) => (
                    <tr
                      key={pet.id}
                      className="group transition-colors hover:bg-slate-50/50"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-4">
                          <img
                            src={
                              pet.imageUrl ||
                              pet.image ||
                              "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=200"
                            }
                            alt={pet.name}
                            className="h-12 w-12 rounded-xl border border-slate-200 object-cover"
                          />
                          <div>
                            <div className="font-bold text-slate-800">
                              {pet.name}
                            </div>
                            <div className="mt-0.5 text-xs text-slate-500">
                              {pet.species} • {pet.breed || "Mixed"}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`rounded-md border px-2.5 py-1 text-xs font-bold ${getStatusStyle(
                            pet.status || "Available"
                          )}`}
                        >
                          {pet.status || "Available"}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm font-medium text-slate-500">
                        {pet.createdAt
                          ? new Date(pet.createdAt).toLocaleDateString(
                              "en-US",
                              {
                                month: "short",
                                day: "numeric",
                                year: "numeric",
                              }
                            )
                          : "Recently added"}
                      </td>
                      <td className="space-x-3 px-6 py-4 text-right">
                        <Link
                          href={`/pets/${pet.id}`}
                          className="text-sm font-bold text-teal-600 transition-colors hover:text-teal-800"
                        >
                          View
                        </Link>
                        <button
                          onClick={() => setPetToDelete(pet)}
                          className="text-sm font-bold text-coral-500 transition-colors hover:text-coral-600"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="grid grid-cols-1 gap-4 p-4 md:hidden">
                {pets.map((pet) => (
                  <div
                    key={pet.id}
                    className="flex flex-col gap-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm"
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={
                          pet.imageUrl ||
                          pet.image ||
                          "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=200"
                        }
                        alt={pet.name}
                        className="h-16 w-16 rounded-xl border border-slate-200 object-cover"
                      />
                      <div className="flex-1">
                        <div className="flex items-start justify-between">
                          <div className="text-lg font-bold text-slate-800">
                            {pet.name}
                          </div>
                          <span
                            className={`rounded-md border px-2 py-0.5 text-[10px] font-bold ${getStatusStyle(
                              pet.status || "Available"
                            )}`}
                          >
                            {pet.status || "Available"}
                          </span>
                        </div>
                        <div className="mt-0.5 text-sm text-slate-500">
                          {pet.species} • {pet.breed || "Mixed"}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 border-t border-slate-100 pt-3">
                      <Link
                        href={`/pets/${pet.id}`}
                        className="flex-1 rounded-full bg-slate-50 py-2 text-center text-sm font-bold text-slate-700 hover:bg-slate-100"
                      >
                        View Details
                      </Link>
                      <button
                        onClick={() => setPetToDelete(pet)}
                        className="rounded-full bg-coral-50 px-4 py-2 text-sm font-bold text-coral-600 hover:bg-coral-100"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </Reveal>
      </PageShell>
    </ProtectedRoute>
  );
}
