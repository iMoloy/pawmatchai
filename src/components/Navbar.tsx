"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useAuth } from "@/context/AuthContext";

const getNavLinks = (user: any) => {
  const baseLinks = [
    { href: "/", label: "Home" },
    { href: "/explore", label: "Explore Pets" },
    { href: "/ai-match", label: "AI Matcher" },
  ];
  if (user) {
    baseLinks.push({ href: "/pets/add", label: "Add Pet" });
    baseLinks.push({ href: "/pets/manage", label: "Manage Pets" });
  }
  baseLinks.push({ href: "/about", label: "About" });
  baseLinks.push({ href: "/contact", label: "Contact" });
  return baseLinks;
};

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, logout } = useAuth();
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const handleLogout = () => {
    logout();
    setMobileOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 shadow-2xs backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="group flex shrink-0 items-center gap-2.5 text-xl font-black tracking-tight text-teal-700"
          >
            <div className="relative h-9 w-9 transition-transform duration-300 group-hover:scale-105">
              <Image
                src="/logo-icon.png"
                alt="PawMatchAI Logo"
                fill
                className="object-contain"
                priority
              />
            </div>
            <span>
              PawMatch<span className="text-[#ff6a52]">AI</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden items-center gap-1 md:flex">
            {getNavLinks(user).map(({ href, label }) => {
              const active = isActive(href);
              return (
                <Link
                  key={href}
                  href={href}
                  className={`relative flex items-center gap-1.5 rounded-full px-3.5 py-2 transition-colors ${
                    active
                      ? "text-[15px] font-extrabold text-teal-700"
                      : "text-sm font-medium text-slate-600 hover:text-teal-600"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="navbar-active-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-0 -z-10 rounded-full border border-teal-200/70 bg-teal-50/90 shadow-2xs"
                    />
                  )}
                  {active && <span>🐾</span>}
                  <span>{label}</span>
                </Link>
              );
            })}
          </div>

          {/* Desktop Auth */}
          <div className="hidden items-center gap-3 md:flex">
            {user ? (
              <>
                <Link
                  href="/profile"
                  className="hidden items-center gap-2 text-sm font-medium text-slate-500 transition-opacity hover:opacity-80 lg:flex"
                >
                  <img
                    src={
                      user.avatar ||
                      "https://images.unsplash.com/photo-1543466835-00a7907e9de1?q=80&w=200&auto=format&fit=crop"
                    }
                    alt={user.name}
                    className="h-8 w-8 rounded-full border border-slate-200 object-cover"
                  />
                  <span>
                    Hi,{" "}
                    <span className="font-bold text-slate-800 transition-colors hover:text-teal-700">
                      {user.name?.split(" ")[0]}
                    </span>
                  </span>
                </Link>
                <button
                  onClick={handleLogout}
                  className="btn-gradient px-4 py-2 text-sm font-medium"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="btn-coral px-4 py-2 text-sm font-medium"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  className="btn-gradient px-4 py-2 text-sm font-semibold"
                >
                  Register
                </Link>
              </>
            )}
          </div>

          {/* Mobile Hamburger */}
          <button
            className="p-2 text-slate-700 transition-colors hover:text-teal-700 md:hidden"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle mobile menu"
          >
            {mobileOpen ? (
              <span className="text-xl">✖️</span>
            ) : (
              <span className="text-2xl">☰</span>
            )}
          </button>
        </div>
      </div>

      {/* Animated Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-slate-100 bg-white md:hidden"
          >
            <div className="space-y-1 px-4 py-4">
              {getNavLinks(user).map(({ href, label }) => {
                const active = isActive(href);
                return (
                  <Link
                    key={href}
                    href={href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-2 rounded-xl px-3 py-2.5 transition-colors ${
                      active
                        ? "bg-teal-50 text-base font-extrabold text-teal-600"
                        : "text-sm font-medium text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    {active && <span>🐾</span>}
                    {label}
                  </Link>
                );
              })}

              {user ? (
                <>
                  <div className="mt-2 mb-1 border-t border-slate-100 px-3 pt-3">
                    <Link
                      href="/profile"
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-slate-50"
                    >
                      <img
                        src={
                          user.avatar ||
                          "https://images.unsplash.com/photo-1543466835-00a7907e9de1?q=80&w=200&auto=format&fit=crop"
                        }
                        alt={user.name}
                        className="h-10 w-10 rounded-full border border-slate-200 object-cover shadow-xs"
                      />
                      <div>
                        <p className="text-sm font-bold text-slate-800">
                          {user.name}
                        </p>
                        <p className="text-xs font-medium text-teal-600">
                          View Profile
                        </p>
                      </div>
                    </Link>
                  </div>
                  <div className="mt-2 border-t border-slate-100 pt-2">
                    <button
                      onClick={handleLogout}
                      className="btn-gradient block w-full px-3 py-2.5 text-center text-sm font-medium"
                    >
                      Logout
                    </button>
                  </div>
                </>
              ) : (
                <div className="mt-2 flex gap-2 border-t border-slate-100 pt-3">
                  <Link
                    href="/login"
                    onClick={() => setMobileOpen(false)}
                    className="btn-coral flex-1 py-2.5 text-center text-sm font-medium"
                  >
                    Login
                  </Link>
                  <Link
                    href="/register"
                    onClick={() => setMobileOpen(false)}
                    className="btn-gradient flex-1 py-2.5 text-center text-sm font-semibold"
                  >
                    Register
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
