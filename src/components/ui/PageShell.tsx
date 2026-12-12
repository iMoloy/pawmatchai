import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { AmbientBackground, BackgroundVariant } from "./AmbientBackground";

interface PageShellProps {
  children: React.ReactNode;
  variant?: BackgroundVariant;
  mainClassName?: string;
}

export default function PageShell({
  children,
  variant = "editorial",
  mainClassName = "",
}: PageShellProps) {
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip bg-slate-50">
      <AmbientBackground variant={variant} />
      <Navbar />
      <main className={`relative z-10 flex-1 ${mainClassName}`}>{children}</main>
      <Footer />
    </div>
  );
}
