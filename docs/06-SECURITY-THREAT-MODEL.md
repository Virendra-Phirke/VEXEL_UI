# 06 — Security Threat Model

**Version:** 1.0  
**Status:** Baseline security controls (enforced progressively across phases)

## 1. Trust Boundaries

1. **Browser <-> Next.js App:** Completely untrusted input (query strings, JSON bodies, Server Action args, headers, imported files, cookies).
2. **Next.js App <-> OpenAuth Server:** Network boundary protected by HTTPS, exact redirect URI allowlists, PKCE, and server-side token verification.
3. **Next.js App <-> Neon PostgreSQL:** Server-only TLS boundary; least-privilege credentials; parameterized Drizzle queries.
4. **Main Thread <-> Web Worker / Renderer:** Validated config objects only; strict numeric ceilings to prevent DoS/OOM.

## 2. Key Threats & Mitigations

| Threat | Vector | Mitigation |
| --- | --- | --- |
| **Account takeover / token theft** | XSS reading tokens from storage or URLs | Opaque `HttpOnly`, `Secure`, `SameSite=Lax` cookie; no tokens in `localStorage`/`sessionStorage`; Authorization Code + PKCE (never implicit/token flow); strict CSP. |
| **Session fixation / stale sessions** | Reusing pre-auth ID or revoked cookie | Regenerate CSPRNG session ID on login; store SHA-256 hash only; revoke rows on logout and `status !== 'active'`. |
| **IDOR / cross-user access** | Guessing another user's `projectId` or forging `userId` | Never accept `userId` from client; derive `userId` solely from verified session; scope every DAL `WHERE` clause by `and(eq(id, projectId), eq(userId, session.userId))`. |
| **OAuth CSRF / open redirect** | Attacker crafts callback or `redirect_uri` | Random CSRF `state` validated against HttpOnly cookie; exact `OPENAUTH_REDIRECT_URI` check; issuer `allow()` origin allowlist. |
| **Code injection via artwork** | Malicious JSON config, `eval`, or XSS SVG | No `eval`/`new Function`; closed allowlist of algorithm IDs; strict Zod validation on import & DB reads; sanitize SVG exports (Post-MVP). |
| **Browser DoS / GPU freeze** | Extreme particle count or 50,000×50,000 canvas | Hard Zod max limits (dimensions, particle count, palette length, JSON byte size); Worker termination on timeout/dispose. |
| **CSRF on state-changing routes** | Cross-site POST to Route Handlers | Verify `Origin` / `Host` headers on POST/PUT/PATCH/DELETE Route Handlers; `SameSite=Lax` cookie; rely on Next.js Server Action origin protection. |
| **Secret leakage** | Importing server code in Client Components | `import "server-only"` on DB/DAL/service/crypto modules; `src/lib/env.ts` splits server env from `NEXT_PUBLIC_*`; secret scanning in CI. |
| **SSRF** | User-supplied avatar or external URLs fetched server-side | Never perform arbitrary server-side `fetch()` on user-provided URLs; validate avatar URL schemes strictly (`https:`). |
| **Abuse / brute force** | Flooding auth, export, or save endpoints | Rate limiting via Upstash Redis (`UPSTASH_REDIS_REST_URL` / `TOKEN`) in production; request body size limits. |
| **DB compromise of `app_sessions`** | Leak of DB backup containing OpenAuth tokens | Encrypt `encrypted_token_data` at rest with AES-256-GCM (`APP_ENCRYPTION_KEY`); rotate key strategy documented in `11-DEPLOYMENT-OPERATIONS.md`. |

## 3. Baseline Security Headers

Applied via `next.config.ts` (and tightened with nonces when inline scripts are audited in Phase 8):

- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `X-Frame-Options: DENY` (paired with CSP `frame-ancestors 'none'`)
- `Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()`
- `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload` (production HTTPS)
- `Content-Security-Policy`: baseline restrictive policy in production (audited per phase so Next.js scripts, Canvas, Blob export URLs, and Web Workers work without `'unsafe-eval'`). Note: `unsafe-eval` must NEVER be enabled in production.

## 4. Safe Error Handling & Logging

- Return minimal, structured error responses to clients (no stack traces, SQL messages, internal IDs, or OpenAuth raw errors).
- Never log cookies, `flux_session`, authorization codes, access/refresh tokens, encryption keys, or `DATABASE_URL`.
- Log structured audit events for sign-in, sign-out, failed auth verification, ownership denials, and account deletion (correlation ID + event type only).

## 5. Security Verification Checklist (Required Before Launch)

- [ ] Cross-user read/update/delete IDOR tests pass (expect 404/403).
- [ ] Unauthenticated access to protected routes/actions/APIs fails closed.
- [ ] Session revocation immediately invalidates subsequent requests.
- [ ] Expired/tampered `state` or `code` fails callback cleanly.
- [ ] Malicious JSON imports (prototype pollution keys, huge arrays, out-of-range numbers, unknown algorithms) rejected by Zod.
- [ ] SVG export sanitization tested against `<script>`, `onload`, and `javascript:` payloads (Post-MVP).
- [ ] Rate limiting verified on auth and mutation endpoints.
- [ ] `npm audit` / dependency vulnerability check clean or documented with mitigations.
- [ ] No server env vars present in client bundle (verified via production build inspection).
