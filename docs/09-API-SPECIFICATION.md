# 09 — API & Server Action Specification

**Status:** Contract specification (endpoints implemented in Phases 4–6)

## 1. Conventions

- **Server Actions (`src/actions/`):** Primary interface for internal authenticated UI mutations.
- **Route Handlers (`src/app/api/`):** HTTP endpoints for OAuth redirects/callbacks, health checks, and future public/external APIs.
- **Universal execution pipeline** for every protected operation:
  1. Validate input with Zod.
  2. Authenticate `flux_session` cookie (hash lookup + expiry check).
  3. Resolve internal user and assert `status === 'active'`.
  4. Authorize resource ownership (or explicit `visibility === 'public'` for reads).
  5. Execute DAL / transaction.
  6. Return minimal typed `ActionResult<T>` or JSON response.

```ts
export type ActionResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: { code: string; message: string; fieldErrors?: Record<string, string[]> } };
```

Standard error codes: `UNAUTHENTICATED`, `FORBIDDEN`, `NOT_FOUND`, `VALIDATION_ERROR`, `RATE_LIMITED`, `CONFLICT`, `INTERNAL_ERROR`. Never leak stack traces, SQL errors, or raw OpenAuth errors.

## 2. Route Handlers (`src/app/api/`)

| Method | Path | Auth | Purpose | Phase |
| --- | --- | --- | --- | --- |
| `GET` | `/api/health` | Public | Lightweight liveness check (no secrets, no verbose DB dump) | Phase 0/4 |
| `GET` | `/api/auth/login` | Public | Starts OpenAuth PKCE authorization code flow (`302` to OpenAuth) | Phase 4 |
| `GET` | `/api/auth/callback` | Public (state-checked) | Validates `state`, exchanges `code` + PKCE verifier, creates `app_sessions`, sets `flux_session`, redirects | Phase 4 |
| `POST` | `/api/auth/logout` | Session + Origin check | Deletes `app_sessions` row, clears cookie, returns `204` or redirects | Phase 4 |
| `GET` | `/api/gallery` | Public | Paginated public compositions (`visibility = 'public'`) | Phase 6 |
| `GET` | `/api/projects/[id]/export` | Session / Owner | Optional server-tracked export record/audit endpoint | Phase 5 |

## 3. Server Actions (`src/actions/`)

### Projects (`src/actions/projects.ts` — Phase 4/5)
| Action | Input (Zod) | Auth / Authz | Output |
| --- | --- | --- | --- |
| `createProject` | `{ title, description?, config: ArtworkConfig }` | Authenticated | `{ projectId, updatedAt }` |
| `updateProject` | `{ projectId: uuid, title?, description?, config?: ArtworkConfig, visibility? }` | Owner only | `{ projectId, updatedAt }` |
| `autosaveProject` | `{ projectId: uuid, config: ArtworkConfig }` | Owner only | `{ updatedAt }` |
| `deleteProject` | `{ projectId: uuid }` | Owner only | `{ deleted: true }` |
| `duplicateProject` | `{ projectId: uuid }` | Owner (or public source) | `{ projectId }` |

### Exports (`src/actions/exports.ts` — Phase 5)
| Action | Input | Auth / Authz | Output |
| --- | --- | --- | --- |
| `recordExport` | `{ projectId?: uuid, format: 'png' \| 'json', status }` | Authenticated; if `projectId` provided, owner or public | `{ exportId }` |

### Favorites (`src/actions/favorites.ts` — Phase 6 / Post-MVP)
| Action | Input | Auth / Authz | Output |
| --- | --- | --- | --- |
| `toggleFavorite` | `{ projectId: uuid }` | Authenticated; target must be `public` | `{ favorited: boolean }` |

### Account (`src/actions/account.ts` — Phase 4)
| Action | Input | Auth / Authz | Output |
| --- | --- | --- | --- |
| `updateProfile` | `{ name }` | Authenticated self | `{ name, updatedAt }` |
| `deleteAccount` | `{ confirmation: literal("DELETE") }` | Authenticated self | Revokes sessions, clears cookie |

## 4. Payload & Rate Limits

- Enforce explicit request body size limits (`config` JSON <= 128 KB).
- Rate limits (via Upstash Redis in production; graceful config validation):
  - Auth login/callback: strict per-IP limit (e.g., 20 req/min).
  - Autosave: generous debounced per-user limit (e.g., 30 req/min).
  - Exports / mutations: per-user limit (e.g., 30 req/min).
- Never accept `userId`, `isOfficial`, `status`, or `createdAt` from client payloads.
