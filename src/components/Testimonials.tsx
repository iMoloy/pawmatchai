"use client";

import React from "react";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "./ui/MotionPrimitives";

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    location: "New York, NY",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200",
    text: "PawMatch AI helped me find the perfect companion for my family. The AI matching was incredibly accurate!",
    rating: 5,
  },
  {
    id: 2,
    name: "Michael Chen",
    location: "San Francisco, CA",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
    text: "I was skeptical at first, but the AI recommendations led me to my best friend Luna. Highly recommend!",
    rating: 5,
  },
  {
    id: 3,
    name: "Emma Rodriguez",
    location: "Austin, TX",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200",
    text: "The process was seamless and the community was so supportive. Thank you for bringing Max into our lives!",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="relative border-t border-slate-100 bg-slate-50/70 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-12 text-center">
          <span className="mb-3 inline-block rounded-full border border-teal-200/80 bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-teal-800">
            Community Stories
          </span>
          <h2 className="text-fluid-heading mb-3">Happy Tails from Adopters</h2>
          <p className="mx-auto max-w-2xl text-fluid-subheading">
            Hear from families who found their perfect matches
          </p>
        </Reveal>

        <StaggerContainer className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <StaggerItem key={testimonial.id}>
              <div className="editorial-card flex h-full flex-col justify-between bg-white p-8">
                <div>
                  <div className="mb-6 flex items-center gap-4">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="h-14 w-14 shrink-0 rounded-full border-2 border-teal-200 object-cover shadow-xs"
                    />
                    <div>
                      <h4 className="font-semibold text-slate-900">
                        {testimonial.name}
                      </h4>
                      <p className="text-sm text-slate-600">
                        {testimonial.location}
                      </p>
                    </div>
                  </div>
                  <p className="mb-6 leading-relaxed text-slate-700">
                    &ldquo;{testimonial.text}&rdquo;
                  </p>
                </div>
                <div className="flex gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-xl">
                      ⭐
                    </span>
                  ))}
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
