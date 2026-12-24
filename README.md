# FLUX Studio

FLUX Studio is a browser-based generative art platform built with Next.js App Router, React, TypeScript (strict mode), Tailwind CSS, Canvas 2D (+ planned Web Workers / OffscreenCanvas / optional WebGL), Zustand, Zod, Neon PostgreSQL, Drizzle ORM, and OpenAuth by SST.

> **Project Status:** **Phase 0 — Foundation & Documentation.**  
> The rendering engine (`src/engine/`) and OpenAuth integration (`auth-server/`, `src/app/api/auth/`) are intentionally not implemented yet pending review of this foundation.

## Documentation

Start with [AGENTS.md](AGENTS.md), then review the architecture specs in [`docs/`](docs/):

1. [Product Requirements](docs/01-PRODUCT-REQUIREMENTS.md)
2. [UI/UX Design System](docs/02-UI-UX-DESIGN-SYSTEM.md)
3. [System Architecture](docs/03-SYSTEM-ARCHITECTURE.md)
4. [Database Schema](docs/04-DATABASE-SCHEMA.md)
5. [OpenAuth Integration](docs/05-OPENAUTH-INTEGRATION.md)
6. [Security Threat Model](docs/06-SECURITY-THREAT-MODEL.md)
7. [Rendering Engine](docs/07-RENDERING-ENGINE.md)
8. [Animation Specification](docs/08-ANIMATION-SPECIFICATION.md)
9. [API Specification](docs/09-API-SPECIFICATION.md)
10. [Testing Strategy](docs/10-TESTING-STRATEGY.md)
11. [Deployment & Operations](docs/11-DEPLOYMENT-OPERATIONS.md)
12. [Implementation Roadmap](docs/12-IMPLEMENTATION-ROADMAP.md)

## Quick Commands

```bash
npm install
npm run dev          # Local development server
npm run typecheck    # TypeScript strict check
npm run lint         # ESLint
npm test             # Vitest unit tests
npm run build        # Production build
npm run db:generate  # Generate Drizzle SQL migrations (local)
```

> Do not run database migrations against production until reviewed. See [docs/04-DATABASE-SCHEMA.md](docs/04-DATABASE-SCHEMA.md).

## License

TBD (proprietary or open-source license to be confirmed by project owner).
