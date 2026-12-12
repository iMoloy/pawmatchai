"use client";

import React, { useState, useEffect } from "react";

interface Shelter {
  id: string;
  name: string;
  city: string;
  lat: number;
  lng: number;
  address: string;
  phone: string;
  availablePets: number;
}

const SHELTERS: Shelter[] = [
  {
    id: "austin-rescue",
    name: "Austin Paw Alliance & Rescue",
    city: "Austin, TX",
    lat: 30.2672,
    lng: -97.7431,
    address: "701 W Riverside Dr, Austin, TX 78704",
    phone: "(512) 555-0199",
    availablePets: 14,
  },
  {
    id: "seattle-paws",
    name: "Emerald City Pet Shelter",
    city: "Seattle, WA",
    lat: 47.6062,
    lng: -122.3321,
    address: "1201 3rd Ave, Seattle, WA 98101",
    phone: "(206) 555-0142",
    availablePets: 9,
  },
  {
    id: "portland-haven",
    name: "Rose City Animal Haven",
    city: "Portland, OR",
    lat: 45.5152,
    lng: -122.6784,
    address: "1000 SW Broadway, Portland, OR 97205",
    phone: "(503) 555-0188",
    availablePets: 11,
  },
  {
    id: "nyc-friends",
    name: "Manhattan Paws & Sanctuary",
    city: "New York, NY",
    lat: 40.7128,
    lng: -74.006,
    address: "350 5th Ave, New York, NY 10118",
    phone: "(212) 555-0123",
    availablePets: 18,
  },
];

function calculateDistanceKm(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c);
}

export default function ShelterMapLocator({
  petLocation,
}: {
  petLocation?: string;
}) {
  const [userCoords, setUserCoords] = useState<{
    lat: number;
    lng: number;
  } | null>({ lat: 30.2672, lng: -97.7431 });
  const [selectedShelter, setSelectedShelter] = useState<Shelter>(() => {
    if (petLocation) {
      const match = SHELTERS.find((s) =>
        s.city.toLowerCase().includes(petLocation.toLowerCase())
      );
      if (match) return match;
    }
    return SHELTERS[0];
  });

  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setUserCoords({
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
          });
        },
        () => {
          // Keep default fallback coordinates
        }
      );
    }
  }, []);

  return (
    <div className="editorial-card space-y-6 p-6 sm:p-8">
      <div className="flex flex-col items-start justify-between gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center">
        <div>
          <span className="mb-1 inline-flex items-center gap-1.5 rounded-full bg-teal-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-teal-800">
            📍 GPS Shelter Locator
          </span>
          <h3 className="font-display text-2xl font-semibold text-slate-800">
            Nearby Partner Shelters
          </h3>
        </div>
        {userCoords && (
          <span className="flex items-center gap-1 rounded-xl border border-teal-100 bg-teal-50 px-3 py-1.5 text-xs font-bold text-teal-600">
            <span>📡</span> GPS Active
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-5">
          {SHELTERS.map((shelter) => {
            const distance = userCoords
              ? calculateDistanceKm(
                  userCoords.lat,
                  userCoords.lng,
                  shelter.lat,
                  shelter.lng
                )
              : null;

            const isSelected = selectedShelter.id === shelter.id;

            return (
              <div
                key={shelter.id}
                onClick={() => setSelectedShelter(shelter)}
                className={`cursor-pointer rounded-2xl border-2 p-4 transition-all ${
                  isSelected
                    ? "border-teal-500 bg-teal-50/60 shadow-sm"
                    : "border-slate-100 bg-white hover:border-slate-200 hover:bg-slate-50"
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="text-sm font-bold text-slate-800">
                      {shelter.name}
                    </h4>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {shelter.city}
                    </p>
                  </div>
                  {distance !== null && (
                    <span className="rounded-lg bg-teal-100/80 px-2.5 py-1 text-xs font-extrabold text-teal-700">
                      {distance} km away
                    </span>
                  )}
                </div>

                <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2 text-xs text-slate-600">
                  <span>🐾 {shelter.availablePets} pets ready</span>
                  <span className="font-bold text-teal-600">Select →</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Organic Map Visualizer Panel */}
        <div className="relative flex min-h-[300px] flex-col justify-between overflow-hidden rounded-3xl border border-teal-800/70 bg-linear-to-br from-teal-950 via-teal-900 to-slate-900 p-6 text-white lg:col-span-7">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-12 h-64 w-64 rounded-full bg-teal-400/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-16 -left-12 h-64 w-64 rounded-full bg-coral-400/15 blur-3xl"
          />
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
            viewBox="0 0 600 400"
            fill="none"
          >
            <circle
              cx="300"
              cy="200"
              r="75"
              stroke="#5eead4"
              strokeWidth="1"
              strokeDasharray="4 6"
            />
            <circle
              cx="300"
              cy="200"
              r="135"
              stroke="#5eead4"
              strokeWidth="1"
              strokeOpacity="0.6"
            />
            <circle
              cx="300"
              cy="200"
              r="195"
              stroke="#5eead4"
              strokeWidth="1"
              strokeOpacity="0.3"
            />
          </svg>

          <div className="relative z-10 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-400">
              <span className="h-2 w-2 animate-ping rounded-full bg-teal-400" />
              Selected Shelter Location
            </div>
            <h4 className="font-display text-2xl font-semibold">
              {selectedShelter.name}
            </h4>
            <p className="text-sm text-slate-300">{selectedShelter.address}</p>
          </div>

          <div className="relative z-10 my-8 flex items-center justify-center">
            <div className="relative">
              <div className="absolute -inset-2 h-20 w-20 animate-ping rounded-full bg-teal-500/20" />
              <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-white bg-linear-to-tr from-teal-500 to-emerald-400 text-3xl shadow-xl">
                🏠
              </div>
            </div>
          </div>

          <div className="relative z-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-4 sm:flex-row">
            <div className="text-xs text-slate-300">
              📞{" "}
              <span className="font-bold text-white">
                {selectedShelter.phone}
              </span>
            </div>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                selectedShelter.address
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full rounded-full bg-teal-500 px-5 py-2.5 text-center text-xs font-bold text-slate-950 shadow-md transition-all hover:bg-teal-400 sm:w-auto"
            >
              Open Directions in Google Maps 🗺️
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
