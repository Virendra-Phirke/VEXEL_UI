# 01 — Product Requirements

**Version:** 1.0  
**Status:** Approved architecture / Phase 0 foundation

## 1. Vision

FLUX Studio is a browser-based generative art studio combining creative visual expression with production-grade frontend, rendering, and backend engineering. Users generate deterministic procedural artwork in real time, refine parameters and palettes, save and reopen projects, export high-resolution artifacts, and—in post-MVP—publish compositions to a public gallery.

## 2. Target Users

- **Generative artists & creative coders** seeking fast, deterministic procedural exploration without writing boilerplate canvas code.
- **Designers & art directors** exporting high-resolution custom-palette textures, backgrounds, and geometric compositions.
- **Curious makers** starting from curated presets and tweaking parameters in real time.

## 3. Product Principles

1. **Creative clarity over clutter** — Dark, restrained editorial UI that lets the artwork dominate the viewport.
2. **Deterministic reproducibility** — Every artwork is uniquely defined by `(version, algorithm, seed, canvas, parameters, palette)`.
3. **Real-time responsiveness** — Smooth interactive controls decoupled from React frame-by-frame re-renders.
4. **Trustworthy persistence & security** — Server-verified OpenAuth sessions, strict ownership enforcement, validated configs.
5. **Accessible craftsmanship** — Keyboard-friendly studio controls, screen-reader labels, and `prefers-reduced-motion` support.

## 4. Scope: MVP vs Post-MVP

### MVP (Must ship first)

| Capability | Summary |
| --- | --- |
| Landing page | Editorial product overview with direct entry into the Studio |
| Creative editor | Studio shell with toolbar, left/right sidebars, central live canvas, bottom transport |
| Algorithms (3) | Flow Field, Particle System, Wave Generator |
| Parameter & palette controls | Real-time validated parameter sliders, seed controls, palette editing |
| Deterministic generation | Seeded PRNG producing identical frames across sessions and exports |
| History | Client-side undo/redo stack for artwork configurations |
| Export & portability | High-res PNG export, safe JSON config export and validated JSON import |
| Authentication | OpenAuth OAuth 2.0 authorization code flow with opaque app sessions |
| User projects | Create, list, rename, update, delete private projects stored in Neon |
| Autosave | Debounced server persistence with explicit save-status indicator |
| Authorization | Strict per-user ownership checks on every private project operation |

### Post-MVP (Do not build before MVP is stable)

- Geometric Pattern Generator (`geometry` algorithm)
- SVG export (with strict sanitization)
- Public gallery, publishing toggle, and artwork detail pages
- Favorites / bookmarking
- Project sharing links
- Project version history UI (`project_versions`)
- WebGL / Three.js renderer
- Animated exports (WebP, GIF, MP4)
- Expanded preset marketplace / community library

## 5. Primary Application Screens

1. **Landing page** (`/`)
2. **Creative Studio** (`/studio`, `/studio/[projectId]`)
3. **My Projects** (`/projects`)
4. **Preset Library** (`/presets`)
5. **Public Gallery** (`/gallery`) — Post-MVP
6. **Artwork Detail** (`/gallery/[projectId]`) — Post-MVP
7. **User Settings** (`/settings`)
8. **Authentication screens** (`/sign-in`, callback handled via `/api/auth/callback`)

## 6. Non-Functional Requirements

- **Performance:** Target 60 FPS on desktop for default configurations; offload expensive work to Web Workers / `OffscreenCanvas` in Phase 7.
- **Security:** Zero client-side secrets, zero `eval`/user code execution, OWASP-baseline HTTP headers, strict Zod validation.
- **Reliability:** Graceful loading, empty, and error states on every data-fetching view; resilient handling of invalid persisted JSONB.
- **Accessibility:** WCAG 2.1 AA compliance validated with `axe-core` and keyboard traversal tests.
- **Browser support:** Evergreen Chromium, Firefox, Safari; responsive tablet/mobile layouts with touch-friendly controls.

## 7. Definition of Done (Product Level)

MVP is complete when an authenticated user can sign in via OpenAuth, create and edit deterministic generative artwork using Flow Field, Particle System, and Wave Generator, undo/redo changes, save/autosave to Neon PostgreSQL, close and reopen the composition identically, and export valid PNG and JSON files securely—with automated tests, type checks, lint, and security verification passing.
