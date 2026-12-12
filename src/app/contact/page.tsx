"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import PageShell from "@/components/ui/PageShell";
import { Reveal } from "@/components/ui/MotionPrimitives";

interface ContactMethod {
  icon: string;
  label: string;
  value: string;
  href: string | null;
}

interface Faq {
  q: string;
  a: string;
}

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

const CONTACT_METHODS: ContactMethod[] = [
  {
    icon: "📧",
    label: "Email Us",
    value: "hello@pawmatch.ai",
    href: "mailto:hello@pawmatch.ai",
  },
  {
    icon: "📍",
    label: "Location",
    value: "Austin, TX 78701",
    href: "https://maps.google.com",
  },
  {
    icon: "🕐",
    label: "Support Hours",
    value: "Mon–Fri, 9am – 6pm CST",
    href: null,
  },
];

const FAQS: Faq[] = [
  {
    q: "How does AI matching work?",
    a: "Our quiz asks about your lifestyle — living space, activity level, experience, and more. The AI cross-references your answers with every available pet and ranks them by compatibility.",
  },
  {
    q: "Is PawMatch AI free to use?",
    a: "Yes! Browsing pets, using the AI matching quiz, and chatting with Paws are all completely free for adopters.",
  },
  {
    q: "How do I list a pet for adoption?",
    a: "Create a free account, go to Add Pet from your dashboard, and fill in the details. Your listing will be reviewed and published within 24 hours.",
  },
  {
    q: "What happens after I submit an adoption request?",
    a: "Our team reviews your application and reaches out within 1–2 business days to schedule a meet-and-greet with the pet and its current owner/shelter.",
  },
];

export default function ContactPage() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = "Enter a valid email";
    if (!form.subject.trim()) newErrors.subject = "Subject is required";
    if (!form.message.trim()) newErrors.message = "Message is required";
    else if (form.message.trim().length < 20)
      newErrors.message = "Message must be at least 20 characters";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 900));
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  const inputClass = (field: keyof FormState) =>
    `w-full px-4 py-3 bg-slate-50 border ${
      errors[field]
        ? "border-coral-300 focus:ring-coral-400"
        : "border-slate-200 focus:ring-teal-500"
    } rounded-full text-slate-800 text-sm focus:outline-none focus:ring-2 focus:bg-white transition-all`;

  return (
    <PageShell variant="editorial">
      <section className="px-4 py-12 text-center">
        <Reveal className="mx-auto max-w-3xl">
          <div className="mb-4 text-5xl">💬</div>
          <h1 className="font-display mb-4 text-4xl font-semibold text-slate-900 sm:text-5xl">
            Get in Touch
          </h1>
          <p className="text-lg leading-relaxed text-slate-600">
            Have a question, a partnership proposal, or just want to say hi?
            We&apos;d love to hear from you.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-4">
            <Reveal className="editorial-card space-y-5 p-7">
              <h2 className="font-display text-2xl font-semibold text-slate-800">
                Contact Info
              </h2>
              {CONTACT_METHODS.map((c) => (
                <div key={c.label} className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-xl">
                    {c.icon}
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      {c.label}
                    </div>
                    {c.href ? (
                      <a
                        href={c.href}
                        className="text-sm font-semibold text-teal-700 hover:underline"
                      >
                        {c.value}
                      </a>
                    ) : (
                      <div className="text-sm font-semibold text-slate-700">
                        {c.value}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </Reveal>

            <Reveal delay={0.08} className="editorial-card p-7">
              <h2 className="font-display mb-5 text-2xl font-semibold text-slate-800">
                FAQs
              </h2>
              <div className="space-y-3">
                {FAQS.map((faq, i) => (
                  <div
                    key={i}
                    className="overflow-hidden rounded-2xl border border-slate-100"
                  >
                    <button
                      onClick={() => setOpenFaq(openFaq === i ? null : i)}
                      className="flex w-full items-center justify-between px-5 py-4 text-left transition-colors hover:bg-slate-50"
                    >
                      <span className="pr-2 text-sm font-semibold text-slate-800">
                        {faq.q}
                      </span>
                      <svg
                        className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
                          openFaq === i ? "rotate-180" : ""
                        }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </button>
                    <AnimatePresence initial={false}>
                      {openFaq === i && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22 }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-slate-100 px-5 py-3.5 text-sm leading-relaxed text-slate-500">
                            {faq.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <Reveal delay={0.1} className="editorial-card p-8 md:p-10">
              {isSuccess ? (
                <div className="py-12 text-center">
                  <div className="mb-4 text-6xl">🎉</div>
                  <h3 className="font-display mb-2 text-2xl font-semibold text-slate-800">
                    Message Sent!
                  </h3>
                  <p className="text-slate-500">
                    Thanks for reaching out! We&apos;ll get back to you within
                    1–2 business days.
                  </p>
                  <button
                    onClick={() => {
                      setIsSuccess(false);
                      setForm({ name: "", email: "", subject: "", message: "" });
                    }}
                    className="btn-gradient mt-6 rounded-xl px-6 py-3 font-bold"
                  >
                    Send Another
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="font-display mb-7 text-2xl font-semibold text-slate-800">
                    Send us a message
                  </h2>
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div className="space-y-1">
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                          Full Name
                        </label>
                        <input
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          placeholder="Jane Doe"
                          className={inputClass("name")}
                        />
                        {errors.name && (
                          <p className="text-xs font-medium text-coral-500">
                            {errors.name}
                          </p>
                        )}
                      </div>
                      <div className="space-y-1">
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                          Email Address
                        </label>
                        <input
                          name="email"
                          type="email"
                          value={form.email}
                          onChange={handleChange}
                          placeholder="jane@example.com"
                          className={inputClass("email")}
                        />
                        {errors.email && (
                          <p className="text-xs font-medium text-coral-500">
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                        Subject
                      </label>
                      <input
                        name="subject"
                        value={form.subject}
                        onChange={handleChange}
                        placeholder="How does AI matching work?"
                        className={inputClass("subject")}
                      />
                      {errors.subject && (
                        <p className="text-xs font-medium text-coral-500">
                          {errors.subject}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1">
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                        Message
                      </label>
                      <textarea
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        rows={6}
                        placeholder="Tell us how we can help..."
                        className={`${inputClass("message").replace(
                          "rounded-full",
                          "rounded-3xl"
                        )} resize-none`}
                      />
                      <div className="flex justify-between">
                        {errors.message ? (
                          <p className="text-xs font-medium text-coral-500">
                            {errors.message}
                          </p>
                        ) : (
                          <span />
                        )}
                        <span className="text-xs text-slate-400">
                          {form.message.length}/500
                        </span>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-gradient flex w-full items-center justify-center gap-2 py-4 font-bold shadow-md disabled:opacity-70"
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
                              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                            />
                          </svg>
                          Sending...
                        </>
                      ) : (
                        "Send Message →"
                      )}
                    </button>
                  </form>
                </>
              )}
            </Reveal>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
