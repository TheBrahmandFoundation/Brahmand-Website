# Brahmand — Official Showcase Website

Official Next.js `16.5.3` App Router (`output: 'standalone'`) showcase landing website for **Brahmand** (*ബ്രഹ്മാണ്ഡം* / *ब्रह्माण्ड* — *The Cosmic Sphere / The Omniverse*), Innvt's pure-Rust 1:1 true-scale real-physics AR/VR and 2D spatial omniverse engine.

## Purpose & Scope

- **Showcase-Only Web Presence:** Presents Brahmand's five-milestone cosmic progression (`10²⁶ m` Cosmic Web → `10²¹ m` Milky Way → `1:1 AU` Solar System → `±15,000 yr` Deep Time → `1 mm` Earth & XR), zero-mock NASA/JPL/ESA/IAU/USGS/NIST scientific provenance, and native cross-platform availability.
- **No Browser 3D Compromise:** Brahmand's real-physics GPU engine runs natively on Apple Silicon Metal, Vulkan, DX12, CompositorServices, and OpenXR — this site intentionally does not embed a watered-down WebGL engine or fabricate download links.
- **Design System:** Emerald / Deep Space Spatial Glassmorphism v3 (`#7FD96B` Luminous Sage Dark / `#2E6F2B` Botanical Grove Light) with WCAG AA/AAA contrast and Dark/Light toggle.

## Stack & Security Posture

- **Runtime:** Next.js `16.5.3`, React `19.2.4`, TypeScript strict mode, Tailwind CSS v4.
- **Build:** `npm run build` (`next build --webpack`, `output: 'standalone'`).
- **Health Endpoint:** `GET /api/health` → HTTP `200` JSON (`{ ok: true, service: "brahmand-website" }`, `Cache-Control: no-store`).
- **Container:** Multi-stage non-root `node:22-alpine` (`UID/GID 1001`, `HEALTHCHECK` on `/api/health`).
- **Security & Licensing:** Strict OWASP CSP headers in `next.config.ts`, Apache-2.0 (`LICENSE`), and NSA CNSA 2.0 security policy (`SECURITY.md`).
