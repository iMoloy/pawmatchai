"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useGoogleLogin } from "@react-oauth/google";
import { AnimatePresence, motion } from "framer-motion";
import { useAuth } from "@/context/AuthContext";
import PageShell from "@/components/ui/PageShell";

type AuthMode = "login" | "register";

interface AuthPortalProps {
  initialMode?: AuthMode;
}

export default function AuthPortal({ initialMode = "login" }: AuthPortalProps) {
  const { login, register, loginWithGoogle, user } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/";

  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (user) {
      router.push(callbackUrl);
    }
  }, [user, router, callbackUrl]);

  const switchMode = (nextMode: AuthMode) => {
    if (nextMode === mode) return;
    setMode(nextMode);
    setError("");
    setShowPassword(false);
    if (typeof window !== "undefined") {
      const query = searchParams.toString();
      const targetPath =
        nextMode === "login"
          ? `/login${query ? `?${query}` : ""}`
          : `/register${query ? `?${query}` : ""}`;
      window.history.replaceState(null, "", targetPath);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (mode === "login") {
      if (!email.trim() || !password) {
        setError("Please fill in both email and password.");
        return;
      }
      setIsLoading(true);
      const result = await login(email.trim(), password);
      setIsLoading(false);
      if (result.success) {
        router.push(callbackUrl);
      } else {
        setError(result.message ?? "Sign in failed. Please try again.");
      }
      return;
    }

    if (!name.trim() || !email.trim() || !password || !confirmPassword) {
      setError("Please fill in all fields.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    setIsLoading(true);
    const result = await register(name.trim(), email.trim(), password);
    setIsLoading(false);
    if (result.success) {
      router.push(callbackUrl);
    } else {
      setError(result.message ?? "Registration failed. Please try again.");
    }
  };

  const handleGoogleLogin = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      setIsLoading(true);
      setError("");
      const result = await loginWithGoogle(tokenResponse.access_token);
      setIsLoading(false);
      if (result.success) {
        router.push(callbackUrl);
      } else {
        setError(
          result.message ?? "Google sign-in failed. Please try again."
        );
      }
    },
    onError: () => {
      setError("Google sign-in was cancelled or failed. Please try again.");
    },
  });

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 transition-all focus:border-teal-600 focus:bg-white focus:outline-none focus:ring-4 focus:ring-teal-500/10";

  return (
    <PageShell
      variant="editorial"
      mainClassName="flex items-center justify-center px-4 py-8 sm:px-6 lg:py-12"
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="grid w-full max-w-5xl grid-cols-1 overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-2xl shadow-teal-950/10 lg:grid-cols-12"
      >
        {/* Left Editorial Brand Showcase */}
        <div className="relative flex flex-col justify-between overflow-hidden bg-linear-to-br from-teal-950 via-teal-900 to-teal-800 p-8 text-white sm:p-10 lg:col-span-5">
          {/* Organic Ambient Glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-teal-400/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 -left-16 h-60 w-60 rounded-full bg-coral-400/20 blur-3xl"
          />
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
            preserveAspectRatio="none"
            viewBox="0 0 400 600"
            fill="none"
          >
            <path
              d="M-40 420C80 350 210 470 440 370"
              stroke="#5eead4"
              strokeWidth="1.4"
            />
            <path
              d="M-30 480C110 410 250 530 430 440"
              stroke="#ff6a52"
              strokeWidth="1.1"
              strokeOpacity="0.65"
            />
          </svg>

          <div className="relative z-10 space-y-6">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <div className="relative h-9 w-9 rounded-xl bg-white/10 p-1.5 backdrop-blur-xs">
                <Image
                  src="/logo-icon.png"
                  alt="PawMatchAI"
                  fill
                  className="object-contain p-1"
                />
              </div>
              <span className="text-lg font-black tracking-tight text-white">
                PawMatch<span className="text-coral-400">AI</span>
              </span>
            </Link>

            <div className="space-y-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-teal-100">
                🐾 Intelligent Pet Adoption
              </span>
              <h2 className="font-display text-2xl font-semibold leading-snug text-white sm:text-3xl">
                {mode === "login"
                  ? "Welcome back to your companion journey."
                  : "Find a companion matched to your life."}
              </h2>
              <p className="text-sm leading-relaxed text-teal-100/80">
                Save favorite pets, track adoption applications, and unlock
                personalized AI compatibility insights.
              </p>
            </div>
          </div>

          {/* Embedded Preview Card (Desktop) */}
          <div className="relative z-10 mt-8 hidden space-y-5 lg:block">
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-white/10 p-3.5 backdrop-blur-md">
              <div className="flex items-center gap-3.5">
                <img
                  src="https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&q=80&w=300"
                  alt="Golden Retriever match preview"
                  className="h-16 w-16 shrink-0 rounded-xl object-cover"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-sm font-bold text-white">
                      Buddy • Golden Retriever
                    </span>
                    <span className="shrink-0 rounded-full bg-teal-500/30 px-2 py-0.5 font-mono text-[11px] font-bold text-teal-200">
                      98% Fit
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-snug text-teal-100/80">
                    &ldquo;Calm, apartment-friendly temperament with gentle
                    family energy.&rdquo;
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-white/15 pt-4 text-xs font-medium text-teal-100/75">
              <span>12,500+ Happy Adoptions</span>
              <span>Verified Shelter Network</span>
            </div>
          </div>
        </div>

        {/* Right Unified 1-Page Form */}
        <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-7 lg:p-12">
          {/* Segmented Mode Switcher */}
          <div className="mb-7 flex rounded-2xl border border-slate-200/80 bg-slate-100/80 p-1">
            <button
              type="button"
              onClick={() => switchMode("login")}
              className={`relative flex-1 rounded-xl py-2.5 text-sm font-bold transition-colors ${
                mode === "login"
                  ? "text-teal-800"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              {mode === "login" && (
                <motion.span
                  layoutId="auth-tab-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-xl bg-white shadow-sm"
                />
              )}
              <span className="relative z-10">Sign In</span>
            </button>
            <button
              type="button"
              onClick={() => switchMode("register")}
              className={`relative flex-1 rounded-xl py-2.5 text-sm font-bold transition-colors ${
                mode === "register"
                  ? "text-teal-800"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              {mode === "register" && (
                <motion.span
                  layoutId="auth-tab-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-xl bg-white shadow-sm"
                />
              )}
              <span className="relative z-10">Create Account</span>
            </button>
          </div>

          <div className="mb-6">
            <h1 className="font-display text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
              {mode === "login" ? "Sign in to PawMatchAI" : "Create your account"}
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              {mode === "login"
                ? "Enter your credentials to access your saved pets and matches."
                : "Join for free to save favorites, chat with Paws, and apply."}
            </p>
          </div>

          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="mb-5 flex items-center gap-2.5 rounded-xl border border-coral-200 bg-coral-50 px-4 py-3 text-sm font-medium text-coral-600"
              >
                <svg
                  className="h-4 w-4 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                  />
                </svg>
                <span>{error}</span>
              </motion.div>
            )}
          </AnimatePresence>

          <form onSubmit={handleSubmit} className="space-y-4">
            <AnimatePresence mode="wait" initial={false}>
              {mode === "register" && (
                <motion.div
                  key="register-name"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <div className="space-y-1.5 pb-1">
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className={inputClass}
                      placeholder="Jane Doe"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputClass}
                placeholder="you@example.com"
              />
            </div>

            <div
              className={`grid gap-4 ${
                mode === "register" ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1"
              }`}
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                    Password
                  </label>
                  {mode === "login" && (
                    <a
                      href="#"
                      className="text-xs font-semibold text-teal-600 transition-colors hover:text-teal-800"
                    >
                      Forgot password?
                    </a>
                  )}
                </div>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={`${inputClass} pr-11`}
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 transition-colors hover:text-slate-600"
                  >
                    {showPassword ? (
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
                          d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
                        />
                      </svg>
                    ) : (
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
                          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                        />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              {mode === "register" && (
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                    Confirm Password
                  </label>
                  <input
                    type={showPassword ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className={inputClass}
                    placeholder="••••••••"
                  />
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="btn-gradient mt-2 w-full rounded-xl py-3.5 text-sm font-bold shadow-md shadow-teal-700/15 disabled:cursor-not-allowed disabled:opacity-65"
            >
              {isLoading
                ? mode === "login"
                  ? "Signing in..."
                  : "Creating account..."
                : mode === "login"
                ? "Sign In"
                : "Create Account"}
            </button>
          </form>

          <div className="my-6 flex items-center before:flex-1 before:border-t before:border-slate-200 after:flex-1 after:border-t after:border-slate-200">
            <span className="px-4 text-[11px] font-bold uppercase tracking-wider text-slate-400">
              or continue with
            </span>
          </div>

          <button
            type="button"
            onClick={() => handleGoogleLogin()}
            disabled={isLoading}
            className="flex w-full items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-2xs transition-all hover:border-teal-300 hover:bg-slate-50 active:scale-[0.99] disabled:opacity-60"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            <span>
              {mode === "login"
                ? "Continue with Google"
                : "Sign up with Google"}
            </span>
          </button>

          <p className="mt-6 text-center text-xs text-slate-400">
            By continuing, you agree to our{" "}
            <Link href="/terms" className="text-teal-700 hover:underline">
              Terms
            </Link>{" "}
            and{" "}
            <Link href="/privacy" className="text-teal-700 hover:underline">
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </motion.div>
    </PageShell>
  );
}
