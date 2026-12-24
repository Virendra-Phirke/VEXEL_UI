# AGENTS.md — FLUX Studio Development Rules

This file is mandatory reading for every AI agent and engineer working in this repository.

## Project Summary

FLUX Studio is a browser-based generative art platform built with Next.js App Router, React, TypeScript (strict mode), Tailwind CSS, shadcn/ui, Motion, GSAP, Canvas 2D (+ Web Workers / OffscreenCanvas), Zustand, Zod, Neon PostgreSQL, Drizzle ORM, and OpenAuth by SST.

**Current Phase:** Phase 0 — Foundation & Documentation (rendering engine and authentication are intentionally NOT implemented yet).

## Mandatory Rules

1. **Read before modifying.** Read this file and the relevant documents in `/docs` before changing any feature or contract.
2. **Preserve the approved stack.** Never replace OpenAuth (no Better Auth, Auth.js, Clerk, etc.), Drizzle ORM, Neon PostgreSQL, Next.js App Router, Tailwind CSS, or Zod without explicit written approval.
3. **Minimal dependencies.** Do not install unnecessary packages or multiple libraries for identical purposes.
4. **No fake functionality.** Do not create placeholder buttons, stubs, or interactions that appear functional but do nothing.
5. **No mock data in production paths.** Use real validated server queries; keep test fixtures strictly inside `tests/`.
6. **No dynamic code execution.** Never use `eval`, `new Function`, or execute user-provided JavaScript or untrusted SVG markup.
7. **Server-only secrets.** Never expose `DATABASE_URL`, `APP_SESSION_SECRET`, `APP_ENCRYPTION_KEY`, `OPENAUTH_CLIENT_SECRET`, or provider credentials to Client Components or `NEXT_PUBLIC_*` variables.
8. **Never bypass auth or ownership checks.** Every protected operation follows: Validate Input -> Authenticate Session -> Resolve Internal User -> Authorize Resource -> Execute -> Return Minimal Typed Result.
9. **Accessibility over decoration.** Respect `prefers-reduced-motion`, keyboard navigation, focus states, ARIA semantics, and WCAG AA contrast.
10. **Intentional creative design.** Build a minimal, dark editorial creative-tool aesthetic—never generic AI dashboard templates.
11. **Strict TypeScript.** Maintain `strict: true`, `noUncheckedIndexedAccess: true`, explicit error handling, and Zod validation at every external boundary (API inputs, Server Action inputs, env vars, imported JSON, persisted JSONB configs).
12. **Test major features.** Add Vitest unit/integration tests and Playwright + axe-core E2E tests as features land.
13. **Keep docs synchronized.** Update the corresponding `/docs/*.md` file and `CHANGELOG.md` whenever architecture, schema, API, or rendering contracts change.
14. **Never silently alter contracts.** Do not modify database schemas, OpenAuth subject/session contracts, or `ArtworkConfig` contracts without documenting the migration path and updating callers.
15. **Do not apply production migrations from unreviewed code.** Keep Neon branches separated (`development`, `preview`, `production`).

## Architecture Boundaries

- **`auth-server/`** — Independent OpenAuth OAuth 2.0 authorization server (`@openauthjs/openauth`). Must NOT be bundled into Next.js if its runtime/storage requirements diverge. Uses separate durable KV storage (never `MemoryStorage` in production).
- **`src/app/`** — Next.js App Router pages, layouts, metadata, and Route Handlers (`src/app/api/`). Thin entry points only.
- **`src/actions/`** — Server Actions for internal authenticated mutations. No business logic inside React components.
- **`src/dal/`** — Server-only Data Access Layer using Drizzle ORM. All queries must enforce ownership/visibility scoping.
- **`src/services/`** — Server-side domain logic (user resolution, session management, encryption, project lifecycle, export orchestration).
- **`src/schemas/`** — Zod schemas for environment variables, API/action payloads, and versioned artwork configurations.
- **`src/db/`** — Drizzle client (`index.ts`) and schema (`schema.ts`). Never import in Client Components.
- **`src/engine/`** — Framework-independent generative rendering engine (zero React imports).
- **`src/features/`** — Feature modules (`studio/`, `projects/`, `presets/`, `gallery/`, `auth/`).
- **`src/components/`** — Shared UI primitives (`ui/` for shadcn/ui) and layout components.
- **`src/stores/`** — Zustand client UI state (never store auth tokens in client state or browser storage).
- **`src/lib/`** — Shared utilities and server-only helpers (`env.ts`, `utils.ts`).

## Required Workflow for Every Task

1. Read `AGENTS.md`.
2. Read the relevant `/docs/*.md` files.
3. Inspect the existing implementation and affected modules.
4. State a concise implementation plan before coding.
5. Implement the smallest complete change that satisfies the task.
6. Run verification checks:
   - `npm run typecheck`
   - `npm run lint`
   - `npm test` (once tests exist)
   - `npm run build`
7. Fix any regressions introduced.
8. Update docs when decisions or contracts change.
9. Report modified files, commands run, verification results, and unresolved issues.

Never claim a feature or check passed unless you actually ran and verified it.

## Priority Rule

Prioritize the working generative rendering engine and creative editor (Phases 2–3) over decorative landing-page animations.

## Documentation Map

| File | Purpose |
| --- | --- |
| `docs/01-PRODUCT-REQUIREMENTS.md` | Product scope, MVP vs Post-MVP, personas, success metrics |
| `docs/02-UI-UX-DESIGN-SYSTEM.md` | Visual identity, tokens, screens, Studio layout, accessibility |
| `docs/03-SYSTEM-ARCHITECTURE.md` | High-level system architecture, module boundaries, data flow |
| `docs/04-DATABASE-SCHEMA.md` | Neon PostgreSQL + Drizzle schema, constraints, indexes, migrations |
| `docs/05-OPENAUTH-INTEGRATION.md` | Two-component OpenAuth server + Next.js client & opaque session design |
| `docs/06-SECURITY-THREAT-MODEL.md` | Threats, trust boundaries, controls, CSP/headers, security test plan |
| `docs/07-RENDERING-ENGINE.md` | Framework-agnostic rendering pipeline, algorithms, `ArtworkConfig` |
| `docs/08-ANIMATION-SPECIFICATION.md` | Motion vs GSAP vs Lenis rules, reduced motion, cleanup |
| `docs/09-API-SPECIFICATION.md` | Server Actions, Route Handlers, request/response & error contracts |
| `docs/10-TESTING-STRATEGY.md` | Unit, integration, E2E, accessibility, performance, security tests |
| `docs/11-DEPLOYMENT-OPERATIONS.md` | Vercel, OpenAuth server, Neon branches, env vars, observability |
| `docs/12-IMPLEMENTATION-ROADMAP.md` | Phased plan (0–8), dependencies, acceptance criteria |

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
