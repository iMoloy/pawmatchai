"use client";

import React from "react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import PetCard from "./PetCard";
import LoadingSpinner from "./LoadingSpinner";
import { AmbientBackground } from "./ui/AmbientBackground";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "./ui/MotionPrimitives";

const fallbackPets = [
  {
    id: 1,
    name: "Buddy",
    breed: "Golden Retriever",
    age: "3 years",
    location: "New York, NY",
    fee: 150,
    image:
      "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&q=80&w=800",
    species: "Dog",
  },
  {
    id: 2,
    name: "Luna",
    breed: "Persian Cat",
    age: "2 years",
    location: "Los Angeles, CA",
    fee: 100,
    image:
      "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=800",
    species: "Cat",
  },
  {
    id: 3,
    name: "Max",
    breed: "Beagle",
    age: "4 years",
    location: "Chicago, IL",
    fee: 120,
    image:
      "https://images.unsplash.com/photo-1537151608804-ea2d15a4eb35?auto=format&fit=crop&q=80&w=800",
    species: "Dog",
  },
  {
    id: 4,
    name: "Bella",
    breed: "Siamese Cat",
    age: "1 year",
    location: "Miami, FL",
    fee: 90,
    image:
      "https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?auto=format&fit=crop&q=80&w=800",
    species: "Cat",
  },
];

export default function FeaturedPets() {
  const { data, isLoading } = useQuery({
    queryKey: ["featuredPets"],
    queryFn: async () => {
      const apiBaseUrl =
        process.env.NEXT_PUBLIC_API_URL ||
        "https://pawmatchai-server.onrender.com";
      const response = await axios.get(`${apiBaseUrl}/api/pets?limit=8`);
      return response.data;
    },
    retry: 1,
  });

  const pets = data?.pets || fallbackPets;

  return (
    <section className="relative overflow-hidden py-16 sm:py-20">
      <AmbientBackground variant="editorial" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-12 text-center">
          <span className="mb-3 inline-block rounded-full border border-teal-200/80 bg-white/90 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-teal-800">
            Ready for Home
          </span>
          <h2 className="text-fluid-heading mb-3">Featured Pets</h2>
          <p className="mx-auto max-w-2xl text-fluid-subheading">
            Meet some of our adorable pets waiting for their forever homes
          </p>
        </Reveal>

        {isLoading ? (
          <LoadingSpinner message="Fetching featured pets..." />
        ) : (
          <StaggerContainer className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {pets.map((pet: any) => (
              <StaggerItem key={pet.id || pet._id}>
                <PetCard pet={pet} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        )}

        <Reveal delay={0.1} className="mt-12 text-center">
          <Link
            href="/explore"
            className="btn-gradient inline-flex items-center px-8 py-3.5 text-sm font-bold shadow-sm"
          >
            View All Pets →
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
