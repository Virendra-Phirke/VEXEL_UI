# 03 — System Architecture

**Version:** 1.0  
**Status:** Approved architecture

## 1. High-Level Topology

FLUX Studio uses a clear separation of concerns across three runtime boundaries:

```text
+--------------------------------------------------------------------+
| Browser (Client)                                                   |
|  - Next.js Client Components (Studio shell, forms, controls)       |
|  - Zustand UI state (panels, undo/redo, active draft config)       |
|  - Canvas 2D Engine (+ Web Worker / OffscreenCanvas in Phase 7)    |
|  - HttpOnly Secure cookie: flux_session (opaque ID only)           |
+-----------------------------+--------------------------------------+
                              | HTTPS (Server Actions / Route Handlers / RSC)
                              v
+--------------------------------------------------------------------+
| FLUX Next.js Application (Vercel)                                  |
|  - Server Components (SSR data loading, auth gating)               |
|  - Server Actions (authenticated internal mutations)               |
|  - Route Handlers (auth callback, public APIs, health, exports)    |
|  - Services (sessions, token crypto, users, projects, exports)     |
|  - DAL (Drizzle ORM parameterized queries + ownership checks)      |
|  - OpenAuth Client (@openauthjs/openauth/client)                   |
+-------------+------------------------------------+-----------------+
              | OAuth 2.0 Code Flow (+ PKCE)       | TLS / WebSocket
              | Backchannel exchange / refresh     | (server-only)
              v                                    v
+------------------------------+    +--------------------------------+
| OpenAuth Authorization Server|    | Neon PostgreSQL                |
|  (@openauthjs/openauth)      |    |  (FLUX Application DB)         |
|  - Deployed independently    |    |  - users, auth_identities      |
|  - Providers & OAuth UI      |    |  - app_sessions (hashed IDs,   |
|  - Issues signed JWT + RT    |    |    encrypted token payloads)   |
|  - Typed FluxSubject         |    |  - projects, project_versions  |
|  - Separate durable KV store |    |  - presets, favorites, exports |
+------------------------------+    +--------------------------------+
```

## 2. Layered Module Architecture (Inside `src/`)

```text
Request -> App Router / Server Action / Route Handler
        -> Schema Validation (src/schemas/)
        -> Session Auth & User Resolution (src/services/auth/)
        -> Authorization & Business Logic (src/services/)
        -> Data Access Layer (src/dal/)
        -> Drizzle ORM (src/db/)
        -> Neon PostgreSQL
```

| Directory | Responsibility | Import Rules |
| --- | --- | --- |
| `src/app/` | Routes, layouts, Server Components, Route Handlers (`src/app/api/`) | Thin orchestration; no raw SQL |
| `src/actions/` | `'use server'` mutations for internal UI | Must validate with Zod and verify session + ownership |
| `src/components/` | Reusable UI (`ui/` shadcn primitives, layout chrome) | Pure UI; no DB or secret imports |
| `src/features/` | Vertical feature modules (`studio`, `projects`, `presets`, `gallery`, `auth`) | Composes components, hooks, and actions |
| `src/engine/` | Framework-independent generative art engine | **Zero React / Next.js / DB imports** |
| `src/stores/` | Zustand client state stores | UI/editor state only; **never store tokens** |
| `src/schemas/` | Zod contracts (env, DTOs, `ArtworkConfig`) | Pure TypeScript + Zod; safe across client/server |
| `src/services/` | Server-side domain workflows & crypto | Server-only |
| `src/dal/` | Typed Drizzle query modules with explicit user/visibility scoping | Server-only |
| `src/db/` | Drizzle instance (`index.ts`) and schema (`schema.ts`) | Server-only (`import "server-only"` when wired) |
| `src/lib/` | Shared helpers (`env.ts`, `utils.ts`, formatters) | Keep server env strictly separate from public env |

## 3. Server Components vs Client Components

- **Server Components (default):** Load user profile, project lists, presets, and initial project configuration; enforce route protection; emit minimal props to Client Components.
- **Client Components (`"use client"`):** Interactive canvas host, parameter sliders, palette editor, undo/redo history, autosave debounce trigger, Motion/GSAP animations.
- **Never** pass raw tokens, encrypted session data, `DATABASE_URL`, or internal server objects to Client Components.

## 4. Data Flow Principles

1. **Rendering loop is isolated:** Parameter changes update the Zustand store and push validated configs to the engine instance directly via refs/imperative API—no React re-render per animation frame.
2. **Every boundary validates:** Client imports, Server Action inputs, Route Handler requests, environment variables, and database JSONB reads are parsed through Zod schemas.
3. **Server Actions vs Route Handlers:**
   - Use **Server Actions** for authenticated internal app mutations (create/update/delete project, toggle favorite, save settings).
   - Use **Route Handlers** for OAuth callbacks (`/api/auth/callback`), sign-in/out HTTP redirects if needed, health checks (`/api/health`), and public/external HTTP endpoints.
4. **Transactions for multi-table writes:** Account creation (inserting `users` + `auth_identities`), session rotation, and project version snapshots execute inside PostgreSQL transactions via `drizzle-orm/neon-serverless` `Pool`.

## 5. Key Architectural Decisions

| Decision | Rationale |
| --- | --- |
| Separate `auth-server/` from Next.js | OpenAuth runs as a standalone Hono/Web-standard OAuth server with its own durable KV store; separating avoids incompatible serverless runtimes and keeps blast radius isolated. |
| Opaque sessions in PostgreSQL | Enables instant revocation, server-side token refresh/encryption, zero token exposure to JavaScript, and avoids leaking claims in browser storage. |
| `drizzle-orm/neon-serverless` (`Pool`) over `neon-http` | Supports full interactive PostgreSQL transactions required by the spec (`db.transaction()`), while remaining serverless-compatible on Node.js/Vercel. |
| Canvas 2D first, Web Workers & WebGL later | Delivers deterministic MVP rapidly with lower complexity while keeping the renderer interface swappable. |
| `import "server-only"` on DB/DAL/services | Guarantees Next.js fails the build immediately if a server secret or Drizzle module is accidentally imported into a Client Component. |
