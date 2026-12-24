# 11 — Deployment & Operations

**Hosting:**
- **Next.js app:** Vercel
- **OpenAuth server:** Independently deployed service (Cloudflare Workers, AWS Lambda via SST, or Node/Bun container)
- **Database:** Neon PostgreSQL (`development`, `preview`, `production` branches)
- **OpenAuth storage:** Dedicated durable KV storage appropriate to the OpenAuth runtime (never `MemoryStorage` in production)
- **Rate limiting (optional/recommended for prod):** Upstash Redis

## 1. Environment Variables Matrix

Full names-only template lives in `.env.example`.

| Variable | Runtime | Exposure | Purpose |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_APP_URL` | Next.js | Public | Canonical app base URL (links, redirects, origin checks) |
| `DATABASE_URL` | Next.js (server) / Drizzle Kit | **Secret** | Neon PostgreSQL pooled/branch connection string |
| `OPENAUTH_ISSUER` | Next.js (server) | Server-only | Base URL of the deployed OpenAuth server |
| `OPENAUTH_CLIENT_ID` | Next.js (server) | Server-only | Registered OpenAuth client identifier |
| `OPENAUTH_CLIENT_SECRET` | Next.js (server) | **Secret** (optional) | Only if confidential client authentication is enabled |
| `OPENAUTH_REDIRECT_URI` | Next.js (server) | Server-only | Exact registered callback URL (`<APP_URL>/api/auth/callback`) |
| `APP_SESSION_SECRET` | Next.js (server) | **Secret** | Session HMAC/signing secret (min 32 bytes random) |
| `APP_ENCRYPTION_KEY` | Next.js (server) | **Secret** | 32-byte base64/hex key for AES-256-GCM encryption of `encrypted_token_data` |
| `OPENAUTH_ALLOWED_ORIGINS` | OpenAuth server | Server-only | Comma-separated exact allowed client origins |
| `UPSTASH_REDIS_REST_URL` | Next.js (server) | Server-only (optional) | Rate limiter endpoint |
| `UPSTASH_REDIS_REST_TOKEN` | Next.js (server) | **Secret** (optional) | Rate limiter credential |

Provider credentials, durable KV credentials, and email delivery credentials belong exclusively to the OpenAuth server deployment environment.

## 2. Environment Separation

- **Local Development:** Neon `development` branch, local OpenAuth dev server (`http://localhost:3001` or separate port), `http://localhost:3000/api/auth/callback`.
- **Preview (PRs):** Neon `preview` branch, staging OpenAuth issuer, exact preview redirect allowlist policy.
- **Production:** Neon `production` branch, hardened production OpenAuth issuer with durable KV, HTTPS/HSTS enforced, Upstash rate limiting enabled.

## 3. Database Migration Operations

- Generate locally: `npm run db:generate`.
- Commit SQL files in `drizzle/migrations/`.
- Apply on `development` first via `npm run db:migrate`.
- Production migrations run as a controlled pre-deploy/release step with Neon branch point-in-time snapshot/backup verified beforehand.
- Rollback strategy: prefer forward-fix migrations; use Neon branching/PITR for emergency recovery.

## 4. Key Rotation & Session Hygiene

- Rotate `APP_ENCRYPTION_KEY` using versioned ciphertext envelopes (e.g., `v1:<iv>:<tag>:<ciphertext>`) during Phase 4+ so existing sessions can decrypt with previous key briefly while re-encrypting or expiring naturally.
- Schedule periodic cleanup of expired `app_sessions` rows (`DELETE FROM app_sessions WHERE expires_at < now()`).

## 5. Observability & Incident Readiness

- Monitor Vercel runtime logs, HTTP 5xx rates, and latency.
- Monitor OpenAuth issuer uptime and failed exchange rates (scrubbing all tokens/codes from logs).
- Monitor Neon storage, connection pool utilization, and slow queries.
- Maintain a clean `/api/health` endpoint returning `{ status: "ok" }` with no sensitive metadata.
