# 12 — Implementation Roadmap

**Current Position:** Phase 0 Foundation complete (pending review before starting Phase 1/2).

## Phase Overview & Dependency Graph

```text
Phase 0 (Foundation & Docs)
   ├─> Phase 1 (Design System & Shell) ──────────┐
   └─> Phase 2 (Rendering Engine — core logic) ──┼─> Phase 3 (Creative Editor)
                                                 │        │
                                                 ▼        ▼
                                       Phase 4 (Neon + Drizzle + OpenAuth + Persistence)
                                                          │
                                                          ▼
                                       Phase 5 (Export, JSON Import/Export, Presets, Autosave)
                                                          │
                                                          ▼
                                       Phase 6 (Post-MVP: Geometry, SVG, Gallery, Favorites)
                                                          │
                                                          ▼
                                       Phase 7 (Web Workers, OffscreenCanvas, WebGL, Perf)
                                                          │
                                                          ▼
                                       Phase 8 (Security Audit, E2E/A11y, Production Launch)
```

---

### Phase 0 — Foundation (Current)
- **Dependencies:** None.
- **Deliverables:** `AGENTS.md`, 12 `/docs/*.md` files, root governance docs (`README.md`, `SECURITY.md`, `CONTRIBUTING.md`, `CHANGELOG.md`), `.env.example`, Next.js App Router + TypeScript strict + Tailwind CSS v4 + ESLint + Vitest setup, Drizzle ORM + Neon schema & config (no production migrations applied), directory skeleton.
- **Acceptance Criteria:** `typecheck`, `lint`, `build`, and `drizzle-kit` checks succeed cleanly; no rendering engine or auth stubs masquerading as functional features; foundation reviewed by project owner.

### Phase 1 — Design System & Landing Shell
- **Dependencies:** Phase 0 review.
- **Deliverables:** shadcn/ui initialization, design tokens in `globals.css`, typography via `next/font/google`, core UI primitives (Button, Slider, Dialog, Tooltip, Sheet, Tabs, Toast/Status), dark editorial landing page (`/`), responsive nav shell, `<MotionConfig reducedMotion="user">`.
- **Acceptance Criteria:** Keyboard navigation & focus states verified; WCAG AA contrast verified; zero console errors; responsive at 375px, 768px, 1440px.

### Phase 2 — Generative Rendering Engine (MVP Algorithms)
- **Dependencies:** Phase 0 review (can run parallel with Phase 1).
- **Deliverables:** `src/schemas/artwork-config.ts` (versioned discriminated union + limits), seeded PRNG, `GenerativeAlgorithm` interface, registry, scheduler (delta-time clamp, pause/resume, DPR, resize, dispose), `flow-field`, `particles`, `waves` algorithms.
- **Acceptance Criteria:** Zero React imports inside `src/engine/`; unit tests verify deterministic reproduction, resize safety, disposal cleanup, and rejection of invalid configs.

### Phase 3 — Creative Studio Editor
- **Dependencies:** Phase 1 + Phase 2.
- **Deliverables:** `/studio` layout (top toolbar, left sidebar, center live canvas, right inspector, bottom transport), Zustand store with undo/redo stack, real-time parameter sliders, seed randomize/input, palette editor, canvas size/background controls, responsive drawers on tablet/mobile.
- **Acceptance Criteria:** 60 FPS target on default desktop configs without frame-by-frame React re-renders; undo/redo restores exact artwork state; keyboard shortcuts never hijack text inputs; component & E2E tests pass.

### Phase 4 — Backend, Persistence & OpenAuth Authentication
- **Dependencies:** Phase 0 + Phase 3 (plus resolved decisions below).
- **Deliverables:** Initial reviewed Neon migration on `development` branch; standalone `auth-server/` with pinned `@openauthjs/openauth`, typed `FluxSubject`, explicit provider(s), durable storage adapter, and origin allowlist; Next.js `/api/auth/login`, `/api/auth/callback`, `/api/auth/logout`; AES-256-GCM token encryption & hashed `app_sessions`; user resolution service; `/projects` CRUD + ownership authorization; `/settings` profile & account deletion.
- **Acceptance Criteria:** Full sign-in/sign-out/refresh/revocation verified end-to-end; cross-user IDOR tests fail closed; zero tokens in browser storage or client bundles; migrations applied only to dev branch until release review.

### Phase 5 — Export, Presets & Autosave
- **Dependencies:** Phase 3 + Phase 4.
- **Deliverables:** Deterministic custom-resolution PNG export pipeline, safe JSON export & validated JSON import, filename sanitization, `exports` audit logging, seeded official presets (`presets` table + `/presets` view), debounced autosave with `aria-live` status indicator and conflict/offline recovery messaging.
- **Acceptance Criteria:** Exported PNG matches preview deterministically; malformed/oversized JSON imports rejected safely; autosave persists and restores cleanly across page reloads.

### Phase 6 — Post-MVP Expansion (Only After MVP Is Stable)
- **Dependencies:** MVP Phases 0–5 verified complete.
- **Deliverables:** `geometry` algorithm, sanitized SVG export, `/gallery` public discovery + `/gallery/[projectId]` detail view, publish toggle, `favorites`, project sharing, `project_versions` history UI.
- **Acceptance Criteria:** SVG sanitizer passes XSS tests; private projects never leak into `/gallery`; favorites toggle idempotent and auth-protected.

### Phase 7 — Advanced Engineering & Performance
- **Dependencies:** Phase 5 (and optionally Phase 6).
- **Deliverables:** Web Worker + `OffscreenCanvas` renderer path with clean fallback, optional Three.js/WebGL renderer evaluation, GSAP ScrollTrigger landing polish (reduced-motion safe), optional Lenis on marketing pages only, mobile performance tuning, perf benchmarks.
- **Acceptance Criteria:** Main thread stays responsive during heavy renders/exports; memory remains stable across repeated algorithm switches and resizes.

### Phase 8 — Security Audit & Production Launch
- **Dependencies:** All target release phases complete.
- **Deliverables:** Full OWASP/security checklist (`06-SECURITY-THREAT-MODEL.md`), Upstash rate limiting, tightened CSP, dependency audit, Playwright + `axe-core` suite, Neon `production` migration runbook, OpenAuth prod deployment with durable KV, Vercel production deployment & monitoring.
- **Acceptance Criteria:** All automated CI checks green; zero high/critical unmitigated security or accessibility issues; signed-off production readiness review.

---

## Unresolved Decisions (Resolve Before Relevant Phase)

1. **OpenAuth deployment target & durable storage adapter** (before Phase 4): Cloudflare Workers + KV vs AWS Lambda/SST + DynamoDB vs Node/Bun container + dedicated Postgres/Redis store.
2. **Initial authentication providers** (before Phase 4): GitHub OAuth, Google OAuth, and/or Email code (requires selecting an email delivery provider such as Resend/Postmark/SES).
3. **Identity-resolution boundary** (before Phase 4): Internal authenticated FLUX endpoint called by OpenAuth `success()` vs scoped least-privilege DB role for `auth-server/`.
4. **Repository layout for `auth-server/`** (before Phase 4): Monorepo subdirectory vs separate deployment repository.
5. **Zod v4 vs v3 with OpenAuth Standard Schema** (before Phase 4): Verify `@openauthjs/openauth` (`0.4.x`) compatibility with installed `zod` version and `valibot` fallback if needed inside `auth-server/subjects.ts` only.
6. **Account deletion policy** (before Phase 4): Immediate hard cascade delete vs soft delete (`status = 'deleted'`) + retention purge window.
7. **`users.email_verified` column type** (before first Neon migration): Currently `timestamptz` nullable for auditability vs `boolean`.
8. **Optional `OPENAUTH_CLIENT_SECRET`** (before Phase 4): Confirm whether the deployment requires a confidential client proxy or uses standard OpenAuth public client + PKCE.
9. **Rate-limiter vendor confirmation** (before Phase 8): Confirm Upstash Redis provisioning.
