import React from "react";

interface LoadingSpinnerProps {
  message?: string;
}

export default function LoadingSpinner({
  message = "Loading data...",
}: LoadingSpinnerProps) {
  return (
    <div className="flex min-h-[280px] flex-col items-center justify-center px-4 py-12">
      <div className="relative">
        <div className="h-16 w-16 rounded-full border-4 border-slate-200" />
        <div className="absolute top-0 left-0 h-16 w-16 animate-spin rounded-full border-4 border-teal-600 border-t-transparent" />
      </div>
      <p className="mt-5 animate-pulse text-sm font-medium tracking-wide text-slate-500">
        {message}
      </p>
    </div>
  );
}
