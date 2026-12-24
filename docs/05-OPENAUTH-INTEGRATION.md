# 05 — OpenAuth Integration Architecture

**Library:** `@openauthjs/openauth` (note: documented as **beta software** — pin exact version and audit upgrades)  
**Flow:** OAuth 2.0 Authorization Code Flow (with PKCE)  
**Official References:**
- https://openauth.js.org/docs/
- https://openauth.js.org/docs/client/
- https://openauth.js.org/docs/subject/
- https://openauth.js.org/docs/start/standalone/
- https://openauth.js.org/docs/start/sst/

## 1. Two-Component Architecture

OpenAuth is a self-hosted OAuth authorization server—it is **not** a complete user-management or application-session framework. FLUX splits authentication into two explicitly separated cooperating components:

### Component A — Standalone OpenAuth Authorization Server (`auth-server/`)
- Built with `@openauthjs/openauth` (`issuer()`).
- Runs as an independently deployed Web-standard/Hono HTTP service (e.g., Node/Bun container, Cloudflare Workers, or AWS Lambda via SST) — **never** forced into an incompatible Next.js runtime.
- Responsibilities:
  - Hosts explicitly approved authentication providers (e.g., GitHub/Google OAuth or email code provider with a real email delivery integration).
  - Runs the OAuth authorization UI and code issuance flow.
  - Defines and signs typed `FluxSubject` tokens (JWT access token + refresh token).
  - Persists its internal auth state (codes, refresh tokens, password/code hashes, OAuth state) in a **dedicated durable KV store** (e.g., DynamoDB via `DynamoStorage`, Cloudflare KV via `CloudflareStorage`, or a dedicated custom Postgres `StorageAdapter` in an isolated store/schema). **Never use `MemoryStorage` in production.**
  - Enforces an explicit production origin/redirect allowlist via the issuer `allow(input, req)` / `redirectURI` policy.
  - Never logs passwords, authorization codes, tokens, or secrets.

### Component B — FLUX Next.js Application (`src/`)
- Acts as an OAuth 2.0 client using `createClient({ clientID, issuer })` from `@openauthjs/openauth/client`.
- Responsibilities:
  - Initiates sign-in via `client.authorize(redirectUri, "code", { pkce: true })`, storing the PKCE `verifier` and CSRF `state` in a short-lived `HttpOnly`, `Secure`, `SameSite=Lax` cookie.
  - Handles the callback route (`/api/auth/callback`), validates `state` and exact `OPENAUTH_REDIRECT_URI`, and exchanges the code via `client.exchange(code, redirectUri, verifier)`.
  - Verifies the access token server-side via `client.verify(subjects, accessToken)`.
  - Resolves `(provider, providerSubject)` -> internal `users.id` via the Drizzle service layer.
  - Creates an **opaque application session** in `app_sessions` and sets the `flux_session` cookie.
  - Validates the session, checks user `status === 'active'`, and enforces ownership on every protected Server Component, Server Action, and Route Handler.

## 2. Typed Subject Specification

Defined in `auth-server/subjects.ts` and shared (copied or package-linked) with the Next.js client verification module.

```ts
// Conceptual contract — verify Standard Schema compatibility with installed
// @openauthjs/openauth and zod versions during Phase 4 before implementing.
export type FluxSubject = {
  userId: string; // Canonical UUID from public.users.id
};
```

- **Minimal claims only:** Never place email, name, avatar, roles, or sensitive profile fields in the JWT subject.
- Resolve profile data and permissions from Neon PostgreSQL on the server.
- Note on Zod compatibility: OpenAuth's `createSubjects()` adopts the **Standard Schema** specification (`~standard`), supported by Zod `>= 3.24.0`. Verify exact compatibility with Zod v4 vs v3 against the pinned `@openauthjs/openauth` version when implementing Phase 4.

## 3. End-to-End Authentication Sequence

```mermaid
sequenceDiagram
    participant B as Browser
    participant N as FLUX Next.js App
    participant O as OpenAuth Server
    participant D as Neon PostgreSQL

    B->>N: GET /api/auth/login (or Sign In action)
    N->>N: client.authorize(redirectUri, "code", { pkce: true })
    N-->>B: 302 to OpenAuth + Set short-lived HttpOnly PKCE/state cookie
    B->>O: Authenticate with approved provider
    O->>O: Validate redirect URI via allow()
    O-->>B: 302 to OPENAUTH_REDIRECT_URI?code=...&state=...
    B->>N: GET /api/auth/callback?code=...&state=...
    N->>N: Validate state & clear PKCE/state cookie
    N->>O: Backchannel client.exchange(code, redirectUri, verifier)
    O-->>N: { access, refresh } tokens
    N->>O: client.verify(subjects, access) (or JWKS verify)
    N->>D: Transaction: resolve/create user + auth_identities link
    N->>D: Insert app_sessions (SHA-256 tokenHash, AES-256-GCM encrypted tokens)
    N-->>B: 302 /studio + Set-Cookie: flux_session=<opaque>; HttpOnly; Secure; SameSite=Lax; Path=/
```

> **Never use the implicit/token flow** (`"token"` response type) that places access tokens in browser URL fragments.

## 4. Opaque Application Session & Token Handling

1. **Session ID generation:** 32 bytes from `crypto.randomBytes(32)` encoded as `base64url` (never stored plaintext).
2. **Database storage:**
   - `app_sessions.token_hash` = `SHA-256(sessionId)` (hex).
   - `app_sessions.encrypted_token_data` = AES-256-GCM encryption of `{ access, refresh, obtainedAt }` using `APP_ENCRYPTION_KEY` (32-byte key), formatted with random 12-byte IV and auth tag.
3. **Cookie attributes (`flux_session`):**
   - `HttpOnly`: `true`
   - `Secure`: `true` in production (`NODE_ENV === "production"`)
   - `SameSite`: `"lax"`
   - `Path`: `"/"`
   - `Max-Age` / `Expires`: matched to `app_sessions.expires_at` (e.g., 7–30 days configurable)
4. **Never** store access tokens, refresh tokens, or session IDs in `localStorage`, `sessionStorage`, Zustand, or JS-readable cookies.
5. **Session rotation:** Always issue a brand-new `flux_session` ID after authentication and delete any pre-existing session cookie row.
6. **Logout / Revocation:**
   - `POST /api/auth/logout` (with Origin/CSRF verification) deletes the `app_sessions` row matching the hashed cookie and clears the cookie (`Max-Age=0`).
   - Optionally clear/revoke OpenAuth refresh token if supported by the pinned OpenAuth version.
7. **Token Refresh (Verify Before Implementing):**
   - OpenAuth documentation documents passing `{ refresh: refreshToken }` to `client.verify(subjects, accessToken, { refresh })` (which auto-refreshes when expired and returns `verified.tokens`) and `client.refresh(refreshToken)`.
   - Error handling must explicitly branch on OpenAuth error types (e.g., `InvalidRefreshTokenError`, `InvalidAccessTokenError`) to revoke the `app_sessions` row and redirect to sign-in.
   - Because OpenAuth is beta, **inspect the installed `@openauthjs/openauth` package types and source** in Phase 4 before coding the refresh handler. Do not invent undocumented token behavior.

## 5. Identity Resolution & FLUX User Management

OpenAuth's `success(ctx, value)` callback must produce a canonical `FluxSubject` (`{ userId }`). Because FLUX owns `users` and `auth_identities` in Neon:

- **Option A (recommended for strict isolation):** OpenAuth calls a mutually authenticated internal FLUX endpoint (or signed service call) to find-or-create `(provider, providerSubject)` -> `{ userId }` without giving OpenAuth direct access to project tables.
- **Option B (single-team simplicity):** `auth-server/` holds a least-privilege DB role scoped strictly to `users` and `auth_identities` tables via the shared Drizzle user-resolution service.

*(Decision required prior to Phase 4 — tracked in `12-IMPLEMENTATION-ROADMAP.md`.)*

User-management operations implemented in `src/services/user-service.ts` (Phase 4):
- Find or create user inside a DB transaction.
- Enforce unique `(provider, provider_subject)` in `auth_identities`.
- Track `emailVerified` when the provider attests verification.
- Enforce `users.status === 'active'` on every session lookup.
- Support account deletion (revoke all sessions + cascade/purge user records).

## 6. Issuer Configuration Rules

- Explicitly configure `allow` to permit **only** origins listed in `OPENAUTH_ALLOWED_ORIGINS` (and exact callback paths in production); never return unconditional `true` outside isolated local dev tests.
- Configure explicit token TTLs (`ttl.access` short, e.g., 15–60 min; `ttl.refresh`, e.g., 7–30 days).
- Register exact `OPENAUTH_REDIRECT_URI` values per environment (development, preview, production).
- `OPENAUTH_CLIENT_SECRET`: only used if an additional confidential client boundary/proxy requires it; standard OpenAuth `createClient` uses public client + PKCE and does not require a client secret.
