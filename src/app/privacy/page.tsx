import React from "react";
import PageShell from "@/components/ui/PageShell";

export default function PrivacyPage() {
  return (
    <PageShell variant="subtle" mainClassName="py-14 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="editorial-card p-8 sm:p-12">
          <h1 className="font-display mb-2 text-3xl font-semibold text-slate-900">
            Privacy Policy
          </h1>
          <p className="mb-8 text-xs text-slate-500">
            Last updated: {new Date().toLocaleDateString()}
          </p>

          <div className="space-y-6 text-sm leading-relaxed text-slate-700">
            <div>
              <h2 className="mb-2 text-xl font-semibold text-slate-900">
                1. Information We Collect
              </h2>
              <p>
                At PawMatch AI, we collect information you provide directly to
                us when you create an account, update your profile, or
                communicate with our AI assistant. This may include your name,
                email address, and preferences regarding pet adoption.
              </p>
            </div>

            <div>
              <h2 className="mb-2 text-xl font-semibold text-slate-900">
                2. How We Use Your Information
              </h2>
              <p>
                We use the information we collect to provide, maintain, and
                improve our services. Specifically, your preferences help our AI
                match you with the perfect pet. We do not sell your personal
                information to third parties.
              </p>
            </div>

            <div>
              <h2 className="mb-2 text-xl font-semibold text-slate-900">
                3. Data Security
              </h2>
              <p>
                We implement reasonable security measures to protect your
                personal information from unauthorized access, disclosure, or
                destruction.
              </p>
            </div>

            <div>
              <h2 className="mb-2 text-xl font-semibold text-slate-900">
                4. Contact Us
              </h2>
              <p>
                If you have any questions about this Privacy Policy, please
                contact us at privacy@pawmatch.ai.
              </p>
            </div>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
