"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import axios from "axios";
import { useAuth } from "@/context/AuthContext";
import { useChat } from "@/context/ChatContext";
import ProtectedRoute from "@/components/ProtectedRoute";
import PageShell from "@/components/ui/PageShell";
import PetCard from "@/components/PetCard";
import { Reveal } from "@/components/ui/MotionPrimitives";

const aiMatches = [
  {
    id: 1,
    name: "Luna",
    breed: "Golden Retriever",
    age: "2 years",
    size: "Large",
    sex: "Female",
    location: "Austin, TX",
    image:
      "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 2,
    name: "Oliver",
    breed: "Maine Coon",
    age: "1 year",
    size: "Medium",
    sex: "Male",
    location: "Seattle, WA",
    image:
      "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 3,
    name: "Bella",
    breed: "French Bulldog",
    age: "3 months",
    size: "Small",
    sex: "Female",
    location: "Austin, TX",
    image:
      "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&q=80&w=800",
  },
];

export default function ProfilePage() {
  const { user, logout, updateProfile } = useAuth();
  const { toggleChat } = useChat();
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    setUploadError("");
    try {
      const formData = new FormData();
      formData.append("image", file);

      const apiKey =
        process.env.NEXT_PUBLIC_IMGBB_API_KEY ||
        "3652613d968bce73fb2a2de2e9a28c21";
      const response = await fetch(
        `https://api.imgbb.com/1/upload?key=${apiKey}`,
        {
          method: "POST",
          body: formData,
        }
      );
      const data = await response.json();

      if (data.success) {
        const displayUrl = data.data.display_url;

        try {
          const apiUrl =
            process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
          await axios.patch(
            `${apiUrl}/api/users/profile`,
            { avatar: displayUrl },
            { headers: { Authorization: `Bearer ${user?.token}` } }
          );
        } catch (backendError) {
          console.error("Backend update error:", backendError);
        }

        if (updateProfile) updateProfile({ avatar: displayUrl });
      } else {
        setUploadError(
          "Could not upload your profile photo right now. Please try again."
        );
      }
    } catch (error) {
      console.error("Upload error:", error);
      setUploadError(
        "Something went wrong uploading your photo. Please try again."
      );
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <ProtectedRoute>
      <PageShell
        variant="editorial"
        mainClassName="mx-auto w-full max-w-7xl space-y-8 px-4 py-10 sm:px-6 lg:px-8"
      >
        <Reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h1 className="font-display text-3xl font-semibold tracking-tight text-slate-800 sm:text-4xl">
              Welcome back, {user?.name || "Friend"}! 👋
            </h1>
            <p className="mt-2 text-slate-500">
              Here is what is happening with your adoption journey.
            </p>
          </div>
          <Link
            href="/explore"
            className="btn-gradient inline-flex items-center justify-center px-6 py-3 font-bold shadow-sm"
          >
            Continue Exploring
          </Link>
        </Reveal>

        {uploadError && (
          <div className="rounded-2xl border border-coral-200 bg-coral-50 px-4 py-3 text-sm font-medium text-coral-600">
            {uploadError}
          </div>
        )}

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-4">
            <Reveal className="editorial-card flex items-center gap-5 p-6">
              <div className="relative">
                <img
                  src={
                    user?.avatar ||
                    "https://images.unsplash.com/photo-1543466835-00a7907e9de1?q=80&w=200&auto=format&fit=crop"
                  }
                  alt={user?.name}
                  className="h-20 w-20 rounded-full border-2 border-white object-cover shadow-sm"
                />
                <input
                  type="file"
                  accept="image/*"
                  className="hidden rounded-full"
                  ref={fileInputRef}
                  onChange={handleImageUpload}
                />
                <button
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isUploading}
                  className="absolute right-0 bottom-0 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 shadow-sm transition-colors hover:border-teal-200 hover:text-teal-600"
                  title="Change Profile Picture"
                >
                  {isUploading ? (
                    <span className="h-3 w-3 animate-spin rounded-full border-2 border-teal-500 border-t-transparent" />
                  ) : (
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
                        d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
                      />
                    </svg>
                  )}
                </button>
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-800">
                  {user?.name}
                </h2>
                <p className="text-sm text-slate-500">{user?.email}</p>
              </div>
            </Reveal>

            <Reveal delay={0.05} className="grid grid-cols-2 gap-4">
              <div className="editorial-card p-5">
                <div className="mb-2 text-coral-400">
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
                      d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                    />
                  </svg>
                </div>
                <div className="text-2xl font-black text-slate-800">12</div>
                <div className="mt-1 text-xs font-bold uppercase tracking-wider text-slate-500">
                  Saved Pets
                </div>
              </div>
              <div className="editorial-card p-5">
                <div className="mb-2 text-teal-600">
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
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                </div>
                <div className="text-2xl font-black text-slate-800">3</div>
                <div className="mt-1 text-xs font-bold uppercase tracking-wider text-slate-500">
                  AI Matches
                </div>
              </div>
              <div className="editorial-card col-span-2 flex items-center justify-between p-5">
                <div>
                  <div className="text-2xl font-black text-slate-800">5</div>
                  <div className="mt-1 text-xs font-bold uppercase tracking-wider text-slate-500">
                    Chat Sessions
                  </div>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-50 text-slate-400">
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
                      d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                    />
                  </svg>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="editorial-card p-6">
              <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-slate-800">
                Quick Actions
              </h3>
              <div className="space-y-2">
                <Link
                  href="/explore"
                  className="flex items-center gap-3 rounded-full p-3 font-medium text-slate-700 transition-colors hover:bg-slate-50"
                >
                  <div className="rounded-lg bg-slate-100 p-2 text-slate-500">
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
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                      />
                    </svg>
                  </div>
                  Explore Pets
                </Link>
                <Link
                  href="/pets/add"
                  className="flex w-full items-center gap-3 rounded-full p-3 text-left font-medium text-slate-700 transition-colors hover:bg-slate-50"
                >
                  <div className="rounded-lg bg-slate-100 p-2 text-slate-500">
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
                  </div>
                  Add a Pet
                </Link>
                <Link
                  href="/pets/manage"
                  className="flex w-full items-center gap-3 rounded-full p-3 text-left font-medium text-slate-700 transition-colors hover:bg-slate-50"
                >
                  <div className="rounded-lg bg-slate-100 p-2 text-slate-500">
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
                        d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                  </div>
                  Manage My Pets
                </Link>
                <button
                  onClick={logout}
                  className="flex w-full items-center gap-3 rounded-full p-3 text-left font-medium text-coral-600 transition-colors hover:bg-coral-50"
                >
                  <div className="rounded-lg bg-coral-100 p-2 text-coral-500">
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
                        d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                      />
                    </svg>
                  </div>
                  Logout
                </button>
              </div>
            </Reveal>
          </div>

          <div className="space-y-8 lg:col-span-8">
            <Reveal className="editorial-card space-y-4 p-8">
              <div className="flex items-center justify-between">
                <h2 className="flex items-center gap-2 text-xl font-bold text-slate-800">
                  <span className="text-xl">📋</span>
                  Adoption Application Tracker
                </h2>
                <Link
                  href="/adopt"
                  className="text-xs font-bold text-teal-600 hover:underline"
                >
                  + New Request
                </Link>
              </div>

              <div className="rounded-2xl border border-teal-100 bg-linear-to-r from-teal-50/60 to-slate-50 p-5">
                <div className="mb-4 flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
                  <div>
                    <h4 className="text-base font-bold text-slate-800">
                      Luna (Golden Retriever)
                    </h4>
                    <p className="text-xs text-slate-500">
                      Submitted on July 29, 2026 • App ID: #PM-8921
                    </p>
                  </div>
                  <span className="rounded-full bg-coral-100 px-3 py-1 text-xs font-black uppercase tracking-wider text-coral-600">
                    ⏳ Under Review
                  </span>
                </div>

                <div className="relative flex items-center justify-between px-2 pt-2">
                  <div className="absolute left-8 right-8 top-1/2 z-0 h-1 -translate-y-1/2 bg-slate-200" />
                  <div className="absolute left-8 top-1/2 z-0 h-1 w-1/2 -translate-y-1/2 bg-teal-500" />

                  <div className="relative z-10 text-center">
                    <div className="mx-auto flex h-8 w-8 items-center justify-center rounded-full bg-linear-to-r from-teal-500 to-emerald-500 text-xs font-bold text-white shadow-md">
                      ✓
                    </div>
                    <span className="mt-1 block text-[10px] font-bold text-slate-700">
                      Submitted
                    </span>
                  </div>
                  <div className="relative z-10 text-center">
                    <div className="mx-auto flex h-8 w-8 animate-pulse items-center justify-center rounded-full bg-coral-400 text-xs font-bold text-white shadow-md">
                      ⏳
                    </div>
                    <span className="mt-1 block text-[10px] font-bold text-coral-600">
                      Under Review
                    </span>
                  </div>
                  <div className="relative z-10 text-center">
                    <div className="mx-auto flex h-8 w-8 items-center justify-center rounded-full bg-slate-200 text-xs font-bold text-slate-400">
                      🏠
                    </div>
                    <span className="mt-1 block text-[10px] font-bold text-slate-400">
                      Approved
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="editorial-card p-8">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h2 className="flex items-center gap-2 text-xl font-bold text-slate-800">
                    <svg
                      className="h-6 w-6 text-teal-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 10V3L4 14h7v7l9-11h-7z"
                      />
                    </svg>
                    Your AI Matches
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Based on your lifestyle and preferences
                  </p>
                </div>
                <Link
                  href="/explore"
                  className="text-sm font-bold text-teal-600 transition-colors hover:text-teal-800"
                >
                  View All
                </Link>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
                {aiMatches.map((pet) => (
                  <PetCard key={pet.id} pet={pet as any} />
                ))}
              </div>
            </Reveal>

            <Reveal
              delay={0.12}
              className="relative overflow-hidden rounded-3xl border border-teal-800/60 bg-linear-to-br from-teal-950 via-teal-900 to-slate-900 p-8 text-white shadow-lg"
            >
              <div className="pointer-events-none absolute top-0 right-0 p-8 opacity-10">
                <svg className="h-32 w-32" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                </svg>
              </div>

              <h2 className="font-display mb-6 flex items-center gap-2 text-2xl font-semibold">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                Recent Chat with Paws
              </h2>

              <div className="mb-6 space-y-4 rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur-sm">
                <div className="flex gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-teal-600">
                    🐾
                  </div>
                  <div className="rounded-2xl rounded-tl-none bg-white/20 p-3 text-sm">
                    I noticed you saved Luna! Golden Retrievers are great for
                    active families. Are you looking for a dog that can go on
                    runs with you?
                  </div>
                </div>
                <div className="flex flex-row-reverse gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-600 text-xs font-bold">
                    {user?.name?.charAt(0).toUpperCase() || "U"}
                  </div>
                  <div className="rounded-2xl rounded-tr-none bg-teal-600 p-3 text-sm">
                    Yes! I run about 3 miles a day and want a companion.
                  </div>
                </div>
              </div>

              <button
                onClick={toggleChat}
                className="w-full rounded-full bg-white px-6 py-3 text-sm font-bold text-slate-900 shadow-sm transition-colors hover:bg-slate-100 sm:w-auto"
              >
                Continue Conversation
              </button>
            </Reveal>
          </div>
        </div>
      </PageShell>
    </ProtectedRoute>
  );
}
