# 04 — Database Schema

**Engine:** Neon PostgreSQL  
**ORM:** Drizzle ORM + Drizzle Kit  
**Location:** `src/db/schema.ts`, migrations in `drizzle/migrations/`

> **Strict Separation:** Neon hosts FLUX application tables only. OpenAuth's internal KV storage (authorization codes, refresh token state, OAuth state, provider hashes) lives in a separate durable KV store managed by the OpenAuth server.

## 1. Conventions

- **Primary keys:** UUID (`defaultRandom()` via PostgreSQL `gen_random_uuid()`).
- **Column naming:** `snake_case` in PostgreSQL, `camelCase` in Drizzle TypeScript properties.
- **Timestamps:** `timestamp(..., { withTimezone: true }).defaultNow().notNull()`.
- **JSONB configs:** Stored as `jsonb` and always re-validated with Zod on read and write (never trust persisted JSON blindly).
- **Environment isolation:** Separate Neon branches for `development`, `preview`, and `production`.
- **Transactions:** Use `db.transaction()` for related multi-table writes (user creation + identity link, session rotation, project snapshot + update).

## 2. Enums

| Enum | Values | Purpose |
| --- | --- | --- |
| `user_status` | `active`, `suspended`, `deleted` | Account lifecycle & authorization gating |
| `project_visibility` | `private`, `public` | Explicit visibility (default `private`) |
| `export_format` | `png`, `json`, `svg`, `webp`, `gif`, `mp4` | Supported MVP and planned export formats |
| `export_status` | `pending`, `processing`, `completed`, `failed` | Export job/audit state |

## 3. Tables

### `users`
Application-owned user record. OpenAuth does not manage this table directly.

| Column | Type | Constraints | Notes |
| --- | --- | --- | --- |
| `id` | `uuid` | PK, `defaultRandom()` | Canonical `FluxSubject.userId` |
| `name` | `text` | nullable | Display name |
| `email` | `text` | nullable, UNIQUE | Lowercased normalized email; nullable so non-email providers work without collisions (Postgres permits multiple NULLs) |
| `email_verified` | `timestamptz` | nullable | Verification timestamp (`null` = unverified) |
| `image` | `text` | nullable | Avatar URL (validated HTTPS when set) |
| `status` | `user_status` | NOT NULL, default `'active'` | Reject sessions for non-`active` users |
| `created_at` | `timestamptz` | NOT NULL, default `now()` | |
| `updated_at` | `timestamptz` | NOT NULL, default `now()` | Updated on mutations |

### `auth_identities`
Maps external OpenAuth providers/subjects to internal FLUX users so email alone is never the universal identity key.

| Column | Type | Constraints | Notes |
| --- | --- | --- | --- |
| `id` | `uuid` | PK, `defaultRandom()` | |
| `user_id` | `uuid` | NOT NULL, FK -> `users.id` ON DELETE CASCADE | Indexed |
| `provider` | `text` | NOT NULL | e.g., `github`, `google`, `code` |
| `provider_subject` | `text` | NOT NULL | Provider-issued stable unique identifier |
| `created_at` | `timestamptz` | NOT NULL, default `now()` | |

- **Unique:** `(provider, provider_subject)`
- **Index:** `(user_id)`

### `app_sessions`
Opaque server-managed application sessions. Raw session IDs are **never** stored.

| Column | Type | Constraints | Notes |
| --- | --- | --- | --- |
| `id` | `uuid` | PK, `defaultRandom()` | |
| `user_id` | `uuid` | NOT NULL, FK -> `users.id` ON DELETE CASCADE | Indexed |
| `token_hash` | `text` | NOT NULL, UNIQUE | SHA-256 hex digest of CSPRNG cookie value |
| `encrypted_token_data` | `text` | NOT NULL | AES-256-GCM encrypted OpenAuth access/refresh tokens (`iv:tag:ciphertext`) |
| `expires_at` | `timestamptz` | NOT NULL | Indexed for expiry cleanup |
| `created_at` | `timestamptz` | NOT NULL, default `now()` | |

- **Unique:** `(token_hash)`
- **Indexes:** `(user_id)`, `(expires_at)`

### `projects`
Saved user generative artwork compositions.

| Column | Type | Constraints | Notes |
| --- | --- | --- | --- |
| `id` | `uuid` | PK, `defaultRandom()` | |
| `user_id` | `uuid` | NOT NULL, FK -> `users.id` ON DELETE CASCADE | Ownership key |
| `title` | `text` | NOT NULL | Max length enforced via Zod (e.g., 120 chars) |
| `description` | `text` | nullable | Max length enforced via Zod (e.g., 1000 chars) |
| `config` | `jsonb` | NOT NULL | Versioned `ArtworkConfig` (validated via Zod) |
| `visibility` | `project_visibility` | NOT NULL, default `'private'` | Explicit public/private |
| `created_at` | `timestamptz` | NOT NULL, default `now()` | |
| `updated_at` | `timestamptz` | NOT NULL, default `now()` | |

- **Indexes:** `(user_id, updated_at DESC)`, `(visibility, created_at DESC)`

### `project_versions`
Immutable configuration snapshots (Post-MVP UI; table established in schema).

| Column | Type | Constraints | Notes |
| --- | --- | --- | --- |
| `id` | `uuid` | PK, `defaultRandom()` | |
| `project_id` | `uuid` | NOT NULL, FK -> `projects.id` ON DELETE CASCADE | |
| `version` | `integer` | NOT NULL | Monotonically increasing per project |
| `config` | `jsonb` | NOT NULL | Snapshot `ArtworkConfig` |
| `created_at` | `timestamptz` | NOT NULL, default `now()` | |

- **Unique:** `(project_id, version)`
- **Index:** `(project_id)`

### `presets`
Curated official (and future community) starting configurations.

| Column | Type | Constraints | Notes |
| --- | --- | --- | --- |
| `id` | `uuid` | PK, `defaultRandom()` | |
| `name` | `text` | NOT NULL | |
| `description` | `text` | nullable | |
| `category` | `text` | NOT NULL | Indexed (e.g., `flow-field`, `particles`, `waves`) |
| `config` | `jsonb` | NOT NULL | Validated `ArtworkConfig` |
| `is_official` | `boolean` | NOT NULL, default `false` | |
| `created_at` | `timestamptz` | NOT NULL, default `now()` | |

- **Indexes:** `(category)`, `(is_official)`

### `favorites`
User bookmarks of public projects (Post-MVP UI).

| Column | Type | Constraints | Notes |
| --- | --- | --- | --- |
| `id` | `uuid` | PK, `defaultRandom()` | |
| `user_id` | `uuid` | NOT NULL, FK -> `users.id` ON DELETE CASCADE | |
| `project_id` | `uuid` | NOT NULL, FK -> `projects.id` ON DELETE CASCADE | |
| `created_at` | `timestamptz` | NOT NULL, default `now()` | |

- **Unique:** `(user_id, project_id)`
- **Index:** `(project_id)`

### `exports`
Audit/status record for user exports.

| Column | Type | Constraints | Notes |
| --- | --- | --- | --- |
| `id` | `uuid` | PK, `defaultRandom()` | |
| `user_id` | `uuid` | NOT NULL, FK -> `users.id` ON DELETE CASCADE | |
| `project_id` | `uuid` | nullable, FK -> `projects.id` ON DELETE SET NULL | Nullable so unsaved studio exports or deleted project history remain valid |
| `format` | `export_format` | NOT NULL | |
| `status` | `export_status` | NOT NULL, default `'pending'` | |
| `created_at` | `timestamptz` | NOT NULL, default `now()` | |

- **Indexes:** `(user_id, created_at DESC)`, `(project_id)`

## 4. Relationship Overview

```text
users 1---* auth_identities
users 1---* app_sessions
users 1---* projects 1---* project_versions
users 1---* favorites *---1 projects
users 1---* exports   *---0..1 projects
```

## 5. Migration Workflow

1. Edit `src/db/schema.ts`.
2. Generate SQL migration: `npm run db:generate` (writes versioned SQL + meta into `drizzle/migrations/`).
3. Review generated SQL carefully (check destructive ops, index names, defaults).
4. Apply to **development** Neon branch first: `npm run db:migrate`.
5. Run integration tests against the development branch.
6. Promote through preview branch and production only via reviewed deployment pipeline.
7. Never use `drizzle-kit push` against production.

## 6. Pending Schema Review Items

- Confirm whether `users.email_verified` should remain `timestamptz` (recommended for auditability) or change to `boolean`.
- Confirm account deletion policy: hard cascade delete vs soft delete (`status = 'deleted'`) with retention window before purge.
- Confirm whether `projects.slug` or share token column will be needed in Phase 6 (public gallery / sharing).
