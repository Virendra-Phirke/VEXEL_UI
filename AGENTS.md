# AGENTS.md — Vexel UI Development Rules

This file is mandatory reading for every AI agent and engineer working in this repository.

## Project Summary

**Vexel UI** is a darkroom animated UI component library and generative Canvas 2D studio built with Next.js App Router, React, TypeScript (strict mode), Tailwind CSS v4, Zustand, Zod, Drizzle ORM, and Neon PostgreSQL.

- **1,590 structurally distinct UI components, full-bleed shaders, product suites, pro & enterprise app systems, everyday app flows, portfolio blocks & large SVG doodles** across **74 categories** (`src/library/`, including 56 lazy-loaded packs).
- **Animate-UI-style Docs Workbench** (`/components` and `/components/[slug]`) + paginated Grid View (`/components?view=grid`).
- **Global Theme Studio** (`src/stores/theme-store.ts`, `src/components/theme-customizer.tsx`).
- **Canvas 2D Background Studio** (`/studio` & `/presets`, framework-independent `src/engine/`).
- **Legal & Documentation Pages** (`/docs`, `/about`, `/changelog`, `/privacy`, `/terms`, `/cookies`, `/license`, `/security`).

## Mandatory Rules

1. **Read before modifying.** Read this file and inspect affected modules before editing.
2. **Zero color clones.** Do not inflate component counts with color-swapped duplicates; parameterize color, speed, duration, easing, and radius inside the Configurator and Theme Studio.
3. **Minimal dependencies.** Do not install unnecessary packages or duplicate libraries.
4. **No fake functionality.** No placeholder buttons, dead controls, or mock production data.
5. **No dynamic code execution.** Never use `eval`, `new Function`, or `dangerouslySetInnerHTML` with untrusted markup.
6. **Server-only secrets.** Never expose `DATABASE_URL`, `APP_SESSION_SECRET`, `APP_ENCRYPTION_KEY`, `OPENAUTH_CLIENT_SECRET`, or provider credentials to Client Components or `NEXT_PUBLIC_*`.
7. **Accessibility & composite motion.** Respect `prefers-reduced-motion`, keyboard navigation, focus states, valid HTML5 nesting (no `<div>`/`<p>` inside `<button>`), and composite-only transitions (never `transition: all` / `transition-all`).
8. **Strict TypeScript.** Maintain `strict: true`, `noUncheckedIndexedAccess: true`, and Zod validation at external boundaries.
9. **Keep `src/engine/` pure.** Zero React, Next.js, or database imports inside `src/engine/`.
10. **Verify every change.** Run `npm run typecheck`, `npm run lint`, `npm test`, and `npm run build` before claiming completion.
11. **Preserve stable storage keys.** Keep existing `localStorage` keys (`flux-ui:theme:v1`, `flux-studio:local-drafts:v1`) intact unless a migration path is provided.
12. **Do not apply production database migrations** from unreviewed code.

## Architecture Map

- `src/app/` — Next.js App Router pages, legal/docs routes, `sitemap.ts`, `robots.ts`, `not-found.tsx`, `error.tsx`, `loading.tsx`, and `/api/health`.
- `src/library/` — 1,590 unique components across 74 categories (`packs/` core 18 + `packs-ext/` 12 lazy + `packs-doodles/` 8 lazy SVG doodles + `packs-next/` 8 lazy + `packs-extra/` 4 lazy + `packs-portfolio/` 3 lazy social/hero/portfolio packs + `packs-suite/` 6 lazy case-study/workflow/SaaS/studio/scene/mobile packs + `packs-pro/` 5 lazy collab/data-ops/spatial-3d/media-lab/maps-geo packs + `packs-ux/` 5 lazy auth-security/fintech/observability/a11y/docs-ops packs + `packs-craft/` 5 lazy chat/calendar/storefront/analytics/system-states packs), server-safe metadata, `component-profiles.ts`, `codegen.ts`, and `runtime.css`.
- `src/engine/` — Framework-independent Canvas 2D rendering engine (`flow-field`, `particles`, `waves`), PRNG, scheduler, PNG/JSON export, and standalone codegen.
- `src/features/` — Feature modules (`library/`, `studio/`, `presets/`).
- `src/components/` — Shared layout chrome (`site-header`, `site-footer`, `legal-page-shell`, `theme-customizer`, `viewport-stage`, `scroll-progress-rail`, `scroll-reveal`, `canvas-preview`).
- `src/stores/` — Zustand stores (`studio-store.ts`, `theme-store.ts`).
- `src/db/` & `drizzle/` — Drizzle ORM schema and local SQL migration (Neon PostgreSQL ready).
- `src/schemas/` & `src/lib/` — Zod validation schemas, env helpers, local draft persistence, utilities.
- `tests/unit/` — Vitest unit suites (library uniqueness/AST/codegen, engine boundary, background codegen, env, schema, theme).

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
