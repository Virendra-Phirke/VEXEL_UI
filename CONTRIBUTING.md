# Contributing to FLUX Studio

## Prerequisites

- Node.js 22+ (tested on Node 24)
- npm 11+ (lockfile uses npm)
- Access to a Neon PostgreSQL **development** branch when working on Phase 4+ features

## Getting Started

1. Copy `.env.example` to `.env.local` and configure local values (never commit `.env.local`).
2. Install dependencies: `npm install`.
3. Read [AGENTS.md](AGENTS.md) and the relevant document in `docs/`.
4. Run verification checks before opening a PR:
   ```bash
   npm run typecheck
   npm run lint
   npm test
   npm run build
   ```

## Standards

- Strict TypeScript (`strict: true`, `noUncheckedIndexedAccess: true`).
- Follow the approved technology stack—do not swap OpenAuth, Drizzle, Neon, Next.js, Tailwind, or Zod.
- Keep `src/engine/` free of React, Next.js, and database imports.
- Update relevant `/docs/*.md` files and `CHANGELOG.md` whenever contracts or architecture change.
- Never apply unreviewed migrations to production.
