<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Project UI & Architecture Conventions

- **Color Palette:** Maintain the 2-color **Teal** (`#0f766e` / `teal-600`) and **Coral** (`#ff6a52` / `coral-400`) palette on clean white (`#ffffff`) and `slate` surfaces (`src/app/globals.css`).
- **Typography:** Display headings use `Fraunces` (`.font-display` / `.text-fluid-heading`), body/UI uses `Plus Jakarta Sans`, and numeric badges/stats use `Geist Mono` (`src/app/layout.tsx`).
- **Page Shell & Backgrounds:** Wrap inner routes in `src/components/ui/PageShell.tsx` and use `src/components/ui/AmbientBackground.tsx` (organic radial auras + curved SVG contours, no grid/mesh patterns).
- **Motion Primitives:** Use `Reveal`, `StaggerContainer`, `StaggerItem`, and `AnimatedCounter` from `src/components/ui/MotionPrimitives.tsx`. `MotionConfig reducedMotion="user"` is configured in `src/app/providers.tsx`.
- **Unified Auth:** `/login` and `/register` both render `src/components/AuthPortal.tsx` for seamless single-page Sign In / Create Account switching while preserving `callbackUrl` redirects.
- **Error Messaging:** Keep connection/API errors user-friendly without exposing backend/Express/server implementation details.
