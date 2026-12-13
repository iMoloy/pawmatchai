<div align="center">
  <h1>🐾 PawMatchAI</h1>
  <p>AI-powered pet adoption platform built with Next.js 16, React 19, Tailwind CSS v4, and Framer Motion</p>
  <p>
    <img src="https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs" alt="Next.js 16" />
    <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react" alt="React 19" />
    <img src="https://img.shields.io/badge/TailwindCSS-4-38B2AC?logo=tailwind-css" alt="Tailwind CSS v4" />
    <img src="https://img.shields.io/badge/Framer_Motion-Animations-0055FF?logo=framer" alt="Framer Motion" />
    <img src="https://img.shields.io/badge/TanStack_Query-5-FF4154" alt="TanStack Query 5" />
    <img src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript" alt="TypeScript 6" />
  </p>
</div>

---

## 📖 Overview

PawMatchAI is a full-stack pet adoption platform that uses artificial intelligence to match adopters with compatible companions. This repository contains the **Next.js App Router frontend** client.

The backend REST & AI server lives in a separate repository: [`pawmatchai-server`](https://github.com/iMoloy/pawmatchai-server).

---

## 🎨 Design System & Motion

- **2-Color Brand Palette:** Primary **Teal** (`#0f766e`) paired with secondary **Coral** (`#ff6a52`) on clean white and slate surfaces (`src/app/globals.css`).
- **Typography:** Editorial pairing of **Fraunces** (display headings), **Plus Jakarta Sans** (UI & body), and **Geist Mono** (tabular metrics & match scores) configured in `src/app/layout.tsx`.
- **Custom Organic Backgrounds:** Layered slow-breathing radial Teal & Coral auras, curved SVG contour ribbons, subtle paw watermarks, and wave transitions (`AmbientBackground`, `SectionWave`, `PageShell` in `src/components/ui/`).
- **Motion System:** Powered by `framer-motion` wrapped in `<MotionConfig reducedMotion="user">`, including scroll reveals (`Reveal`, `StaggerContainer`), sliding `layoutId` pills, spring modals, and horizontal drag-to-swipe physics.

---

## ✨ Pages & Features

| Feature / Page | Route | Description |
|----------------|-------|-------------|
| 🏠 **Home** | `/` | Hero with live search, How It Works, Featured Pets, Categories, Happy Tails Testimonials, and Footer |
| 🔍 **Explore Pets** | `/explore` | Search, multi-filter grid, **⚖️ Side-by-Side Pet Comparator** (up to 3 pets), and **📍 GPS Shelter Map** |
| 🐶 **Pet Details** | `/pets/[id]` | Photo gallery, health & temperament details, **📊 Monthly Pet Budget Estimator**, **📜 Adoption Readiness Check**, and Ask Paws trigger |
| 🤖 **AI Match** | `/ai-match` | 4-step lifestyle quiz with **🔥 Draggable Swipe Deck** & compatibility breakdown |
| 💬 **Paws AI Assistant** | Floating Widget | Custom SVG **Ask Paws** launcher & SSE-streamed AI adoption concierge (`AIChatWidget`) |
| 📋 **Profile Dashboard** | `/profile` | Protected user profile, avatar upload, adoption application tracker, AI matches, and Paws chat preview |
| 📷 **Add Pet with AI** | `/pets/add` | Protected listing form with **✨ AI Vision Auto-Fill** (detects breed, age, size, weight & description) |
| ⚙️ **Manage Pets** | `/pets/manage` | Protected CRUD dashboard for user pet listings with optimistic delete |
| 🤝 **Adopt** | `/adopt` | Adoption request form with **📜 Adoption Readiness Score** simulator |
| 🔐 **Unified Auth Portal** | `/login` & `/register` | Single-page split-screen auth portal (`AuthPortal`) with instant Sign In / Create Account tab switching & Google OAuth |
| ℹ️ **Info & Legal** | `/about`, `/contact`, `/faq`, `/help`, `/privacy`, `/terms` | Mission, contact form with animated FAQ accordion, and policy pages |

---

## 🚀 Key Interactive Modules

### ✨ 1. AI Vision Auto-Fill (`/pets/add`)
Paste any pet image URL and click **"✨ Auto-Fill with AI"** to populate:
- Breed & Species
- Estimated Age & Weight
- Size Category (`Small`, `Medium`, `Large`, `Extra Large`)
- Temperament & Adoption Description

### 🔥 2. Draggable AI Swipe Deck (`/ai-match`)
After completing the 4-step lifestyle quiz, switch between **Grid View** and **Swipe Deck**:
- Drag cards right (`Shortlist`) or left (`Pass`) with Framer Motion spring & tilt physics, or use action buttons.
- View **Compatibility Breakdown** bars: Household Activity Fit, Living Space Match, Kids & Family Safety, and Budget Alignment.

### ⚖️ 3. Side-by-Side Pet Comparator (`/explore`)
Click **⚖️ Compare** on up to 3 pet cards in `/explore` to open the floating comparison bar and inspect age, size, energy level, apartment suitability, kid friendliness, and adoption fee side by side.

### 📍 4. GPS Shelter Locator (`/explore`)
Uses `navigator.geolocation` and Haversine distance calculations to display nearby partner shelters in `km away` with an interactive shelter visualizer and Google Maps directions.

### 📊 5. Monthly Pet Budget Estimator & Readiness Simulator (`/pets/[id]`, `/adopt`)
- **Monthly Pet Budget Breakdown:** Calculates estimated monthly & annual costs for food, insurance, grooming, and supplies based on species, size, and care preferences.
- **Adoption Eligibility Simulator:** Evaluates home readiness and generates a pre-approval readiness score badge.

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | Next.js 16 (App Router, Turbopack, React Compiler) |
| **Language** | TypeScript 6 |
| **UI & Styling** | React 19, Tailwind CSS v4 (`@tailwindcss/postcss`) |
| **Animations** | Framer Motion (`framer-motion`) |
| **Data Fetching** | TanStack Query v5, Axios |
| **Charts & Maps** | Recharts, Browser Geolocation |
| **Auth** | JWT via `AuthContext` + Google OAuth (`@react-oauth/google`) |
| **AI Streaming** | Server-Sent Events (SSE) via native `fetch` ReadableStream |

---

## 📜 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server with Turbopack |
| `npm run build` | Build production bundle (`next build`) |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint check |
