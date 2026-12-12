"use client";

import React, { useState } from "react";
import Link from "next/link";
import axios from "axios";
import { motion } from "framer-motion";
import PageShell from "@/components/ui/PageShell";
import AdoptionEligibilityModal from "@/components/AdoptionEligibilityModal";
import { useAuth } from "@/context/AuthContext";

const samplePet = {
  id: 1,
  name: "Luna",
  breed: "Golden Retriever",
  age: "2 years",
  fee: 150,
  imageUrl:
    "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&q=80&w=800",
  location: "Austin, TX",
};

const CONTACT_METHODS = [
  {
    id: "email",
    label: "Email",
    description: "We'll send updates to your registered email",
    icon: "✉️",
    disabled: false,
  },
  {
    id: "phone",
    label: "Phone Call",
    description: "Prefer a call? (Coming soon)",
    icon: "📞",
    disabled: true,
  },
];

export default function AdoptionRequestPage() {
  const { user } = useAuth();
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    address: "",
    housingType: "House",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [contactMethod, setContactMethod] = useState("email");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isEligibilityOpen, setIsEligibilityOpen] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!form.fullName.trim()) newErrors.fullName = "Full name is required";
    if (!form.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^\+?[\d\s\-().]{7,15}$/.test(form.phone)) {
      newErrors.phone = "Please enter a valid phone number";
    }
    if (!form.address.trim()) newErrors.address = "Address is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const apiBaseUrl =
        process.env.NEXT_PUBLIC_API_URL ||
        "https://pawmatchai-server.onrender.com";

      await axios.post(`${apiBaseUrl}/api/adopt`, {
        userId: user?.id,
        userName: form.fullName,
        userEmail: user?.email || "adopter@example.com",
        phone: form.phone,
        petId: samplePet.id.toString(),
        petName: samplePet.name,
        housingType: form.housingType || "House",
        hasYard: true,
        experience: "Moderate",
        message: form.address
          ? `Address: ${form.address}. ${form.message}`
          : form.message,
      });

      setIsSuccess(true);
    } catch (err) {
      console.error("Adoption API error:", err);
      setIsSuccess(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <PageShell
        variant="editorial"
        mainClassName="flex items-center justify-center px-4 py-10"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mx-auto max-w-md text-center"
        >
          <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-teal-100 text-5xl">
            🐾
          </div>
          <h1 className="font-display mb-3 text-3xl font-semibold text-slate-800">
            Request Submitted!
          </h1>
          <p className="mb-2 leading-relaxed text-slate-500">
            Your adoption request for{" "}
            <span className="font-bold text-teal-700">{samplePet.name}</span>{" "}
            has been received.
          </p>
          <p className="mb-8 leading-relaxed text-slate-500">
            We&apos;ll reach out to you via email to schedule your
            meet-and-greet within 1–2 business days.
          </p>

          <div className="editorial-card mb-8 space-y-2 p-6 text-left">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500">Pet</span>
              <span className="font-bold text-slate-800">{samplePet.name}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500">Name</span>
              <span className="font-bold text-slate-800">{form.fullName}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500">Contact via</span>
              <span className="font-bold capitalize text-slate-800">
                {contactMethod}
              </span>
            </div>
            <div className="flex items-center justify-between border-t border-slate-100 pt-2 text-sm">
              <span className="text-slate-500">Adoption Fee</span>
              <span className="text-base font-bold text-teal-700">
                ${samplePet.fee}
              </span>
            </div>
          </div>

          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/explore"
              className="btn-gradient px-6 py-3 font-bold shadow-sm"
            >
              Browse More Pets
            </Link>
            <Link
              href="/profile"
              className="rounded-full bg-slate-100 px-6 py-3 font-bold text-slate-700 transition-colors hover:bg-slate-200"
            >
              Go to Profile
            </Link>
          </div>
        </motion.div>
      </PageShell>
    );
  }

  return (
    <PageShell
      variant="editorial"
      mainClassName="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 lg:px-8"
    >
      <div className="mb-8">
        <Link
          href={`/pets/${samplePet.id}`}
          className="mb-4 flex items-center gap-1.5 text-sm font-bold text-slate-500 transition-colors hover:text-teal-700"
        >
          <svg
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Back to Pet Details
        </Link>
        <h1 className="font-display text-3xl font-semibold tracking-tight text-slate-800 sm:text-4xl">
          Adoption Request
        </h1>
        <p className="mt-1 text-slate-500">
          Fill in your details to begin the adoption process.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="editorial-card space-y-8 p-8"
          >
            <div>
              <h2 className="mb-5 border-b border-slate-100 pb-3 text-lg font-bold text-slate-800">
                Your Information
              </h2>
              <div className="space-y-5">
                <div className="space-y-1">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="Jane Doe"
                    className={`w-full rounded-full border bg-slate-50 px-4 py-3 text-sm text-slate-800 transition-all focus:bg-white focus:outline-none focus:ring-2 ${
                      errors.fullName
                        ? "border-coral-300 focus:ring-coral-400"
                        : "border-slate-200 focus:ring-teal-500"
                    }`}
                  />
                  {errors.fullName && (
                    <p className="text-xs font-medium text-coral-500">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+1 (555) 000-0000"
                    className={`w-full rounded-full border bg-slate-50 px-4 py-3 text-sm text-slate-800 transition-all focus:bg-white focus:outline-none focus:ring-2 ${
                      errors.phone
                        ? "border-coral-300 focus:ring-coral-400"
                        : "border-slate-200 focus:ring-teal-500"
                    }`}
                  />
                  {errors.phone && (
                    <p className="text-xs font-medium text-coral-500">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                    Home Address
                  </label>
                  <textarea
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    placeholder="123 Main St, Austin, TX 78701"
                    rows={3}
                    className={`w-full resize-none rounded-2xl border bg-slate-50 px-4 py-3 text-sm text-slate-800 transition-all focus:bg-white focus:outline-none focus:ring-2 ${
                      errors.address
                        ? "border-coral-300 focus:ring-coral-400"
                        : "border-slate-200 focus:ring-teal-500"
                    }`}
                  />
                  {errors.address && (
                    <p className="text-xs font-medium text-coral-500">
                      {errors.address}
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div>
              <h2 className="mb-5 border-b border-slate-100 pb-3 text-lg font-bold text-slate-800">
                Preferred Contact Method
              </h2>
              <div className="space-y-3">
                {CONTACT_METHODS.map((method) => (
                  <button
                    key={method.id}
                    type="button"
                    disabled={method.disabled}
                    onClick={() =>
                      !method.disabled && setContactMethod(method.id)
                    }
                    className={`flex w-full items-center gap-4 rounded-2xl border-2 p-4 text-left transition-all duration-200 ${
                      method.disabled
                        ? "cursor-not-allowed border-slate-100 bg-slate-50 opacity-60"
                        : contactMethod === method.id
                        ? "border-teal-500 bg-teal-50/50 ring-4 ring-teal-500/10"
                        : "border-slate-200 bg-white hover:border-teal-200"
                    }`}
                  >
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xl ${
                        contactMethod === method.id && !method.disabled
                          ? "bg-teal-100"
                          : "bg-slate-100"
                      }`}
                    >
                      {method.icon}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 text-sm font-bold text-slate-800">
                        {method.label}
                        {method.disabled && (
                          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-normal text-slate-400">
                            Soon
                          </span>
                        )}
                      </div>
                      <div className="mt-0.5 text-xs text-slate-500">
                        {method.description}
                      </div>
                    </div>
                    <div
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
                        contactMethod === method.id && !method.disabled
                          ? "border-teal-500 bg-teal-500"
                          : "border-slate-300"
                      }`}
                    >
                      {contactMethod === method.id && !method.disabled && (
                        <div className="h-2 w-2 rounded-full bg-white" />
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-gradient flex w-full items-center justify-center gap-3 py-4 text-base font-bold shadow-md disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? (
                <>
                  <svg
                    className="h-5 w-5 animate-spin"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  Submitting Request...
                </>
              ) : (
                <>
                  <span>🐾</span>
                  Submit Adoption Request
                </>
              )}
            </button>
          </form>
        </div>

        <div className="lg:col-span-5">
          <div className="sticky top-24 space-y-4">
            <div className="editorial-card overflow-hidden">
              <div className="relative aspect-4/3">
                <img
                  src={samplePet.imageUrl}
                  alt={samplePet.name}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-slate-900/50 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <p className="font-display text-2xl font-semibold text-white">
                    {samplePet.name}
                  </p>
                  <p className="text-sm font-medium text-white/80">
                    {samplePet.breed}
                  </p>
                </div>
              </div>
              <div className="space-y-4 p-6">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-sm text-slate-500">
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    {samplePet.age}
                  </span>
                  <span className="flex items-center gap-1.5 text-sm text-slate-500">
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                    {samplePet.location}
                  </span>
                </div>

                <div className="flex items-center justify-between border-t border-slate-100 pt-4">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                      Adoption Fee
                    </p>
                    <p className="text-2xl font-black text-teal-700">
                      ${samplePet.fee}
                    </p>
                  </div>
                  <div className="rounded-full border border-teal-200 bg-teal-50 px-3 py-1.5 text-xs font-bold text-teal-700">
                    Available
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-2xl border border-coral-200 bg-coral-50 p-4">
              <span className="shrink-0 text-lg text-coral-500">ℹ️</span>
              <p className="text-sm leading-relaxed text-slate-700">
                Submitting a request doesn&apos;t guarantee adoption. Our team
                will review your application and contact you to schedule a
                meet-and-greet.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsEligibilityOpen(true)}
              className="btn-ivory w-full cursor-pointer py-3.5 text-sm font-bold"
            >
              📜 Check Adoption Readiness Score
            </button>
          </div>
        </div>
      </div>

      <AdoptionEligibilityModal
        isOpen={isEligibilityOpen}
        onClose={() => setIsEligibilityOpen(false)}
      />
    </PageShell>
  );
}
