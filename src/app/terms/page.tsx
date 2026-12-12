import React from "react";
import PageShell from "@/components/ui/PageShell";

export default function TermsPage() {
  return (
    <PageShell variant="subtle" mainClassName="py-14 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="editorial-card p-8 sm:p-12">
          <h1 className="font-display mb-2 text-3xl font-semibold text-slate-900">
            Terms of Service
          </h1>
          <p className="mb-8 text-xs text-slate-500">
            Last updated: {new Date().toLocaleDateString()}
          </p>

          <div className="space-y-6 text-sm leading-relaxed text-slate-700">
            <div>
              <h2 className="mb-2 text-xl font-semibold text-slate-900">
                1. Acceptance of Terms
              </h2>
              <p>
                By accessing and using PawMatch AI, you agree to be bound by
                these Terms of Service and all applicable laws and regulations.
              </p>
            </div>

            <div>
              <h2 className="mb-2 text-xl font-semibold text-slate-900">
                2. Use of AI Services
              </h2>
              <p>
                Our AI matching system provides recommendations based on your
                input. While we strive for accuracy, adoption decisions should
                be made carefully and in consultation with our partner shelters.
              </p>
            </div>

            <div>
              <h2 className="mb-2 text-xl font-semibold text-slate-900">
                3. User Responsibilities
              </h2>
              <p>
                You are responsible for maintaining the confidentiality of your
                account and for all activities that occur under your account.
                You agree to provide accurate information during the adoption
                process.
              </p>
            </div>

            <div>
              <h2 className="mb-2 text-xl font-semibold text-slate-900">
                4. Pet Availability
              </h2>
              <p>
                Pet listings are subject to change. A high AI match score does
                not guarantee adoption approval or pet availability.
              </p>
            </div>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
