# 10 — Testing Strategy

**Stack:** Vitest, React Testing Library, Playwright, `axe-core`  
**Status:** Vitest configured in foundation; test suites authored alongside each phase

## 1. Test Pyramid

| Layer | Tooling | Location | Scope |
| --- | --- | --- | --- |
| Unit | Vitest | `tests/unit/` (or colocated `*.test.ts`) | Env schema, PRNG determinism, algorithms, color utils, Zod `ArtworkConfig`, filename sanitizer, crypto helpers |
| Component | Vitest + React Testing Library | `tests/component/` | Parameter sliders, palette editor, undo/redo UI, error/empty/loading states |
| Integration | Vitest + Neon dev/test branch | `tests/integration/` | Drizzle CRUD, unique/FK constraints, transactions, ownership scoping, identity mapping, session lifecycle & revocation |
| E2E | Playwright | `tests/e2e/` | Auth flow, create/edit/save/reopen artwork, export PNG/JSON, publish/gallery (Post-MVP), cross-user access control |
| Accessibility | Playwright + `@axe-core/playwright` | `tests/a11y/` | Zero critical/serious WCAG 2.1 AA violations on Landing, Studio, Projects, Presets, Sign-In |
| Performance | Playwright / custom benchmarks | `tests/perf/` | Frame times / FPS under default & max configs, canvas resize stability, memory leak checks on `dispose()`, export timing |

## 2. Deterministic & Security Test Priorities

1. **Seed reproducibility:** Given identical `ArtworkConfig`, running an algorithm N steps twice yields bit-identical particle positions / canvas buffer hashes.
2. **Malicious config fuzzing:** Zod rejects unknown algorithms, negative/NaN/Infinity numbers, particle counts above ceiling, oversized palettes, prototype-pollution keys (`__proto__`), and oversized JSON files.
3. **Cross-user authorization (IDOR):** User B cannot read, update, autosave, duplicate (when private), or delete User A's project.
4. **Session lifecycle:** Revoking a session in `app_sessions` immediately causes the next request with that cookie to fail closed.
5. **Auth callback safety:** Missing, mismatched, or replayed OAuth `state` and invalid `code` fail cleanly without minting a session.
6. **No secret leakage:** Automated assertion ensuring no `DATABASE_URL` / `APP_SESSION_SECRET` / `APP_ENCRYPTION_KEY` references appear inside `.next/static`.

## 3. Quality Gates per Phase

- `npm run typecheck` — must pass with 0 errors.
- `npm run lint` — must pass with 0 errors.
- `npm test` — unit tests (and integration when DB configured) pass.
- `npm run build` — clean production build.
- Playwright + `axe-core` suite green before MVP sign-off (Phase 8).

## 4. Test Data Rules

- Never use mocks/fixtures in production code paths.
- Store deterministic test fixtures under `tests/fixtures/`.
- Integration tests must run against an isolated Neon development/test branch, never production.
