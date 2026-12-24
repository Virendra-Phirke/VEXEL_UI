# auth-server (OpenAuth Authorization Server Boundary)

This directory is reserved for the standalone **OpenAuth by SST** (`@openauthjs/openauth`) OAuth 2.0 authorization server.

**Status:** Intentionally unimplemented in Phase 0 pending foundation review and resolution of the Phase 4 decisions recorded in [`../docs/12-IMPLEMENTATION-ROADMAP.md`](../docs/12-IMPLEMENTATION-ROADMAP.md).

## Architectural Contract

- Deployed independently from the Next.js application (may be moved into a dedicated repository if runtime/deployment tooling requires it).
- Excluded from the root Next.js `tsconfig.json` so its runtime dependencies and types never leak into the Next.js app bundle.
- Uses **separate durable KV storage** (never `MemoryStorage` in production, and never mixed with FLUX application tables).
- Emits minimal typed `FluxSubject` tokens (`{ userId: string }`) only.
- Enforces an explicit production origin/redirect allowlist (`OPENAUTH_ALLOWED_ORIGINS`).

See [`../docs/05-OPENAUTH-INTEGRATION.md`](../docs/05-OPENAUTH-INTEGRATION.md) for the complete architecture.
