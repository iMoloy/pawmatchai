import React, { Suspense } from "react";
import AuthPortal from "@/components/AuthPortal";
import PageShell from "@/components/ui/PageShell";
import LoadingSpinner from "@/components/LoadingSpinner";

export default function RegisterPage() {
  return (
    <Suspense
      fallback={
        <PageShell
          variant="editorial"
          mainClassName="flex items-center justify-center"
        >
          <LoadingSpinner message="Loading sign up..." />
        </PageShell>
      }
    >
      <AuthPortal initialMode="register" />
    </Suspense>
  );
}
