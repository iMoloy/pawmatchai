"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Reveal } from "./ui/MotionPrimitives";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <section className="relative bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="editorial-card relative overflow-hidden bg-white p-8 md:p-12 lg:p-16">
            <div className="relative z-10 mx-auto max-w-2xl text-center">
              <h2 className="text-fluid-heading mb-4">
                Stay Updated with PawMatch AI
              </h2>
              <p className="mb-8 text-lg text-slate-600">
                Get the latest pet profiles, adoption stories, and AI matching
                tips delivered to your inbox
              </p>

              {subscribed ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mx-auto inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-6 py-3.5 text-sm font-semibold text-teal-800"
                >
                  <span>🐾</span>
                  <span>You&apos;re subscribed! Thanks for joining PawMatch AI.</span>
                </motion.div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="mx-auto flex max-w-md flex-col gap-4 sm:flex-row"
                >
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="grow rounded-full border border-slate-300 bg-white px-6 py-4 text-slate-900 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500"
                    required
                  />
                  <button
                    type="submit"
                    className="btn-gradient whitespace-nowrap px-8 py-4 font-medium"
                  >
                    Subscribe
                  </button>
                </form>
              )}

              <p className="mt-4 text-sm text-slate-500">
                No spam. Unsubscribe anytime.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
