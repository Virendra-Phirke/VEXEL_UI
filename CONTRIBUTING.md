# Contributing to Vexel UI

## Prerequisites

- Node.js 22+ (tested on Node 24)
- npm 11+ (lockfile uses npm)

## Getting Started

1. Copy `.env.example` to `.env.local` only if you plan to configure optional database/auth integrations later (never commit `.env.local`).
2. Install dependencies: `npm install`.
3. Read [AGENTS.md](AGENTS.md) before modifying contracts or architecture.
4. Run all verification checks before opening a PR:
   ```bash
   npm run typecheck
   npm run lint
   npm test
   npm run build
   ```

## Standards

- Strict TypeScript (`strict: true`, `noUncheckedIndexedAccess: true`).
- **Zero color clones:** Every component in `src/library/` must have a genuinely distinct structure, layout, or interaction. Colors, radii, speeds, and easing belong in the live configurator and Theme Studio.
- **Composite-only motion:** Animate `transform`, `opacity`, `clip-path`, and SVG `stroke-dashoffset`. Never use `transition: all` or `transition-all`.
- **Valid HTML & accessibility:** Never nest block elements (`<div>`, `<p>`, `<h*>`) inside `<button>`. Support keyboard navigation and `prefers-reduced-motion`.
- Keep `src/engine/` free of React, Next.js, and database imports.
- Update [CHANGELOG.md](CHANGELOG.md) when features, components, or contracts change.
