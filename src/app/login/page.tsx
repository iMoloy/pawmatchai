import React, { Suspense } from "react";
import AuthPortal from "@/components/AuthPortal";
import PageShell from "@/components/ui/PageShell";
import LoadingSpinner from "@/components/LoadingSpinner";

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <PageShell
          variant="editorial"
          mainClassName="flex items-center justify-center"
        >
          <LoadingSpinner message="Loading sign in..." />
        </PageShell>
      }
    >
      <AuthPortal initialMode="login" />
    </Suspense>
  );
}
